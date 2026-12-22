/**
 * Capture real local-mode views for the portfolio. No production calls, login
 * session, provider API or existing browser profile are used.
 * Run a local Vite server with VITE_SUPABASE_ENABLED=false first.
 */
import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const args = process.argv.slice(2)
const output = path.resolve(args[0] || '../docs/portfolio')
const port = args[1] || '4173'
if (!/^[0-9]{1,5}$/.test(port) || Number(port) < 1024 || Number(port) > 65535) throw new Error('Invalid loopback port')
const origin = 'http://127.0.0.1:' + port
await mkdir(output, { recursive: false })
let browser
try {
  // Standard Playwright Chromium; optional installed Chrome for a local environment
  // with no downloaded Playwright browser. Both use a fresh temporary profile.
  browser = await chromium.launch({ headless: true, ...(process.env.PFC_CHROME_EXECUTABLE ? {
    executablePath: process.env.PFC_CHROME_EXECUTABLE
  } : {}) })
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1.2,
    locale: 'es-ES', reducedMotion: 'reduce', colorScheme: 'dark', serviceWorkers: 'block',
  })
  let localRequests = 0
  let blockedRequests = 0
  await context.route('**/*', route => {
    const req = route.request()
    const url = new URL(req.url())
    if (url.origin !== origin || url.pathname.startsWith('/api/') || req.method() !== 'GET') {
      blockedRequests++
      return route.abort()
    }
    localRequests++
    return route.continue()
  })
  const page = await context.newPage()
  const main = page.locator('#main-content')
  const visit = async route => {
    await page.goto(origin + route)
    await page.getByText('Modo local · Cloud desactivado').waitFor({ state: 'visible', timeout: 20000 })
    await main.waitFor({ state: 'visible' })
  }
  await visit('/app')
  await page.getByRole('heading', { name: 'Panel de control' }).waitFor()
  await main.screenshot({ path: path.join(output, 'dashboard-local.png'), animations: 'disabled' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await visit('/app/kpi')
  await page.getByRole('button', { name: 'Cargar ejemplo' }).click()
  await page.locator('input[placeholder^="Proyectos PFC"]').fill('DEMO FICTICIA')
  await page.getByRole('button', { name: /Calcular KPIs/ }).click()
  const grid = page.locator('[class*="kpiGrid"]').first()
  await grid.waitFor({ state: 'visible', timeout: 15000 })
  if ((await grid.locator('[class*="kpiCard__value"]').count()) !== 6) throw new Error('Expected six KPI results')
  // Let the actual transient toast finish before the KPI screenshot.
  await page.getByText('Datos de ejemplo cargados', { exact: true }).waitFor({ state: 'hidden', timeout: 6000 })
  await grid.screenshot({ path: path.join(output, 'kpi-resultado-local.png'), animations: 'disabled' })
  await visit('/app/almacen')
  await page.locator('#sim-nombre').fill('OPERARIO DEMO')
  await page.getByRole('button', { name: /Iniciar simulación/ }).click()
  await page.getByRole('button', { name: /Entrenamiento/ }).waitFor({ state: 'visible', timeout: 15000 })
  await main.screenshot({ path: path.join(output, 'simulador-local.png'), animations: 'disabled' })
  await context.close()
  console.log(JSON.stringify({ localMode: true, synthetic: true, screenshots: 3, localRequests, blockedRequests }))
} finally {
  if (browser) await browser.close()
}
