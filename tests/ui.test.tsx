import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { act, render, screen, cleanup, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'

beforeEach(() => {
  window.history.replaceState(null, '', '/#home')
  localStorage.clear()
})
afterEach(cleanup)

async function renderApp() {
  let view: ReturnType<typeof render>
  await act(async () => {
    view = render(<App />)
  })
  assert.ok(view)
  return view
}

test('the portfolio shows selected work, evidence and the CV without a 3D scene or lab on the home page', async () => {
  const view = await renderApp()
  assert.ok(
    screen.getByRole('heading', { level: 1, name: 'Computer engineering from circuits to AI.' }),
  )
  assert.deepEqual(
    [...document.querySelectorAll('#work h3')].map(({ textContent }) => textContent),
    ['HEALTHINFO IV', 'C++ Sorting Benchmark', 'Sơn Tiến Bảo'],
  )
  assert.equal(view.container.querySelector('canvas'), null)
  assert.equal(view.container.querySelector('#lab'), null)
  assert.equal(view.container.querySelector('#skills'), null)
  assert.match(
    screen.getByRole('link', { name: 'Certificate (PDF)' }).getAttribute('href') ?? '',
    /healthinfo-iv-presentation\.pdf$/,
  )
  const cv = screen.getByRole('link', { name: 'Download CV' })
  assert.equal(cv.getAttribute('href'), './nguyen-bao-tien-phat-cv.pdf')
  assert.ok(cv.hasAttribute('download'))
  assert.equal(
    screen.getByRole('link', { name: 'nguyenbaotienphat2@gmail.com' }).getAttribute('href'),
    'mailto:nguyenbaotienphat2@gmail.com',
  )
  assert.equal(
    screen.getByRole('link', { name: 'Facebook' }).getAttribute('href'),
    'https://www.facebook.com/tienphat.nguyenbao.52',
  )
})

test('the language preference survives a fresh application mount', async () => {
  const user = userEvent.setup()
  const view = await renderApp()
  await user.click(screen.getByRole('button', { name: 'Switch to Vietnamese' }))
  assert.equal(document.documentElement.lang, 'vi')
  view.unmount()
  await renderApp()
  assert.ok(screen.getByRole('heading', { name: 'Dự án chọn lọc' }))
  assert.ok(screen.getByRole('button', { name: 'Chuyển sang tiếng Anh' }))
})

test('the benchmark report remains available from the home page and its direct route', async () => {
  const user = userEvent.setup()
  await renderApp()
  await user.click(screen.getByRole('link', { name: 'Results', exact: true }))
  await screen.findByRole('heading', { level: 1, name: 'C++ Sorting Benchmark' })
  assert.ok(
    screen
      .getByRole('link', { name: 'Recorded measurements' })
      .getAttribute('href')
      ?.endsWith('/results.csv'),
  )
  assert.ok(screen.getByRole('link', { name: 'PDF report' }).getAttribute('href')?.endsWith('.pdf'))
  await user.click(screen.getByRole('link', { name: 'Back to all work' }))
  await screen.findByRole('heading', { name: 'Selected work' })
})

test('the old lab link still opens the SPI simulator', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#lab')
  await renderApp()
  const board = within(await screen.findByRole('article', { name: 'Follow a byte across the PCB' }))
  const step = board.getByRole('button', { name: 'Step clock' })
  await user.click(step)
  assert.match(board.getByRole('status').textContent ?? '', /0x01.*1\/8/)
  await user.click(step)
  assert.match(board.getByRole('status').textContent ?? '', /0x01.*1\/8/)
  for (let edge = 0; edge < 14; edge++) await user.click(step)
  assert.match(board.getByRole('status').textContent ?? '', /0xA5.*8\/8/)
  assert.ok((step as HTMLButtonElement).disabled)
  await user.click(board.getByRole('button', { name: 'Reset' }))
  assert.match(board.getByRole('status').textContent ?? '', /0x00.*0\/8/)
})

test('the old full adder link still supports each input combination', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#logic')
  await renderApp()
  const lab = within(await screen.findByRole('region', { name: '1-bit full adder' }))
  const outputs = () => lab.getAllByRole('status').map(({ textContent }) => textContent?.trim())
  assert.deepEqual(outputs(), ['S 0', 'Cout 0'])
  for (const [input, sum, carry] of [
    ['Cin', 1, 0],
    ['B', 0, 1],
    ['Cin', 1, 0],
    ['A', 0, 1],
    ['Cin', 1, 1],
    ['B', 0, 1],
    ['Cin', 1, 0],
  ] as const) {
    await user.click(lab.getByRole('button', { name: input, exact: true }))
    assert.deepEqual(outputs(), [`S ${sum}`, `Cout ${carry}`])
  }
  assert.equal(lab.getAllByRole('row').length, 9)
})

test('unknown paths have working recovery states', async () => {
  window.history.replaceState(null, '', '/#/project/missing')
  const missingProject = await renderApp()
  assert.ok(screen.getByRole('heading', { level: 1, name: '404' }))
  missingProject.unmount()
  window.history.replaceState(null, '', '/a/missing/path')
  await renderApp()
  assert.equal(screen.getByRole('link', { name: 'Back to home' }).getAttribute('href'), '/')
})
