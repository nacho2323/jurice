import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', (route) => {
    const request = route.request()
    if (request.method() === 'GET' && new URL(request.url()).origin === baseURL) return route.continue()
    return route.abort()
  })
})

test('la navegación lleva al equipo y el carrusel responde al teclado', async ({ page, isMobile }) => {
  await page.goto('/')
  const header = page.getByRole('banner')
  const menu = header.getByRole('button', { name: /menú/i })
  if (isMobile) {
    await menu.tap()
    await expect(header.getByRole('navigation')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.tap()
  }
  await header.locator('a[href="#equipo"]').click()
  await expect(page).toHaveURL(/#equipo$/)
  await expect(page.locator('#team-heading')).toBeInViewport()
  if (isMobile) await expect(menu).toHaveAttribute('aria-expanded', 'false')

  const team = page.locator('#equipo')
  const next = team.getByRole('button', { name: /siguiente/i })
  const announcement = team.locator('[aria-live]')
  await expect(team.getByRole('figure')).toHaveCount(6)
  await next.press('ArrowRight')
  await expect(announcement).toContainText('Fiamma Bauco')
  await next.press('ArrowLeft')
  await expect(announcement).toContainText('Ariel Marini')
})

test('un enlace directo abre el equipo y permite deslizar sus retratos', async ({
  page,
  isMobile,
  browserName,
}) => {
  await page.goto('/#equipo')
  await expect(page.locator('#team-heading')).toBeInViewport({ ratio: 1 })
  if (!isMobile || browserName !== 'chromium') return

  // CDP permite sintetizar el gesto de arrastre en Chromium, además de los toques.
  const client = await page.context().newCDPSession(page)
  const box = await page.locator('#team-portraits').boundingBox()
  if (!box) throw new Error('El carrusel no está visible')
  const touch = (fraction: number) => [{ x: box.x + box.width * fraction, y: box.y + box.height / 2 }]
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: touch(0.85) })
  await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: touch(0.2) })
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect(page.locator('#equipo [aria-live]')).toContainText('Fiamma Bauco')
})

test('Contacto queda marcado y la orientación sin área abre la consulta general', async ({ page }) => {
  await page.goto('/')
  const contact = page.locator('.contact-link')
  await contact.click()
  await expect(contact).toHaveAttribute('aria-current', 'location')
  await page.locator('#areas .section-head button').click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Consulta general')
})

test('la consulta conserva el área, se edita y copia, y queda vacía al volver a abrirla', async ({
  page,
}) => {
  await page.goto('/')
  const submissions: string[] = []
  page.on('request', (request) => {
    if (
      request.method() !== 'GET' ||
      ['fetch', 'xhr', 'document', 'ping'].includes(request.resourceType())
    ) {
      submissions.push(request.resourceType())
    }
  })
  // Aislar la prueba del portapapeles real de la persona que la ejecuta.
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text
        },
      },
    }),
  )
  const areas = page.locator('#areas')
  await areas.getByRole('tab', { name: 'Derecho civil' }).click()
  const open = areas.getByRole('tabpanel').getByRole('button')
  await open.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toHaveAccessibleName(/Derecho civil/)
  const situation = dialog.locator('[name=situacion]')
  const question = dialog.locator('[name=pregunta]')
  await situation.fill('Contrato de prueba')
  await question.fill('¿Qué llevo?')
  const review = dialog.getByRole('button', { name: /ver resumen/i })
  await review.click()
  await dialog.getByRole('button', { name: /editar/i }).click()
  await expect(situation).toHaveValue('Contrato de prueba')
  await question.fill('¿Qué documentación llevo?')
  await review.click()
  const summary = dialog.locator('[name=resumen]')
  await expect(summary).toHaveValue(/Derecho civil.*Contrato de prueba.*¿Qué documentación llevo\?/s)
  await expect(dialog.getByRole('link')).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\//)
  await dialog.getByRole('button', { name: /copiar/i }).click()
  await expect(page.locator('body')).toHaveAttribute('data-copied', await summary.inputValue())
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
  await open.click()
  await expect(situation).toHaveValue('')
  await expect(question).toHaveValue('')
  expect(submissions).toEqual([])
})

test('el formulario rechaza consultas vacías y protege un borrador al intentar cerrar', async ({
  page,
}) => {
  await page.goto('/')
  await page.locator('#campus').getByRole('button').click()
  const dialog = page.getByRole('dialog')
  const field = dialog.locator('[name=situacion]')
  await field.fill('    ')
  await dialog.getByRole('button', { name: /ver resumen/i }).click()
  await expect(dialog.getByRole('alert')).toBeVisible()
  await expect(field).toBeFocused()

  await field.fill('Formación de prueba')
  await expect(dialog.getByRole('alert')).toHaveCount(0)
  await page.keyboard.press('Escape')
  const discard = dialog.getByRole('button', { name: /descartar/i })
  await expect(discard).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(field).toHaveValue('Formación de prueba')
  await dialog.getByRole('button', { name: /cerrar/i }).click()
  await discard.click()
  await expect(dialog).toHaveCount(0)
})

test('si falla el portapapeles, el resumen se puede copiar manualmente', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.locator('#inicio').getByRole('button').click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Derecho laboral' }).click()
  await dialog.locator('[name=pregunta]').fill('Pregunta de prueba')
  await dialog.getByRole('button', { name: /ver resumen/i }).click()
  await dialog.getByRole('button', { name: /copiar/i }).click()
  await expect(dialog.getByRole('status')).toBeVisible()
  const field = dialog.getByRole('textbox')
  await expect(field).toBeFocused()
  await expect(field).toHaveJSProperty('selectionStart', 0)
  await expect(field).toHaveJSProperty('selectionEnd', (await field.inputValue()).length)
})

test('el proceso acompaña el desplazamiento y las preguntas se pueden desplegar', async ({ page }) => {
  await page.goto('/')
  const steps = page.locator('#tecnologia').getByRole('listitem')
  await expect(steps).toHaveCount(3)
  for (const index of [0, 1, 2, 1]) {
    const step = steps.nth(index)
    await step.evaluate((item) => item.scrollIntoView({ block: 'start' }))
    await expect(step).toHaveAttribute('aria-current', 'step')
  }
  const question = page.locator('#contenidos').getByRole('button').nth(1)
  await question.click()
  await expect(question).toHaveAttribute('aria-expanded', 'true')
  await question.press('Enter')
  await expect(question).toHaveAttribute('aria-expanded', 'false')
})

test('el foco de las preguntas y de la consulta queda visible con poca altura', async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize(isMobile ? { width: 640, height: 400 } : { width: 320, height: 200 })
  await page.goto('/#contenidos')
  const questions = page.locator('#contenidos').getByRole('button')
  await questions.first().press('ArrowDown')
  await expect(questions.nth(1)).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(questions.nth(1)).toHaveAttribute('aria-expanded', 'true')
  await expect(questions.nth(1)).toBeInViewport({ ratio: 0.99 })

  await page.locator('#campus').getByRole('button').click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('[name=pregunta]').fill('Pregunta de prueba')
  await dialog.getByRole('button', { name: /ver resumen/i }).click()
  await dialog.getByRole('link').press('Tab')
  const close = dialog.getByRole('button', { name: /cerrar/i })
  await expect(close).toBeFocused()
  await expect(close).toBeInViewport({ ratio: 1 })
})

async function checkAccessibility(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map((rule) => ({ id: rule.id, targets: rule.nodes.map((node) => node.target) })),
  ).toEqual([])
}

test('la página y la consulta del campus superan los controles automáticos de axe', async ({ page }) => {
  await page.goto('/')
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
  await checkAccessibility(page)
  await page.locator('#campus').getByRole('button').click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName(/campus/i)
  await checkAccessibility(page)
})
