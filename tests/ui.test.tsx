import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { act, render, screen, cleanup, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'

beforeEach(() => {
  window.history.replaceState(null, '', '/#home')
  localStorage.clear()
  document.documentElement.dataset.theme = 'dark'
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

test('the new hero has a static fallback and the featured work has verified destinations', async () => {
  const view = await renderApp()
  assert.ok(screen.getByRole('heading', { level: 1, name: 'Nguyễn Bảo Tiến Phát' }))
  assert.ok(screen.getByRole('img', { name: /robotic arm on a circuit board/ }))
  assert.equal(view.container.querySelector('canvas'), null)
  assert.deepEqual(
    [...document.querySelectorAll('#work h3')].map(({ textContent }) => textContent),
    ['VoxBridge', 'Explainable AI in health informatics', 'Sơn Tiến Bảo'],
  )
  assert.match(
    screen.getByRole('link', { name: 'Presentation certificate (PDF)' }).getAttribute('href') ?? '',
    /healthinfo-iv-presentation\.pdf$/,
  )
  assert.equal(screen.queryByRole('heading', { name: /open-source references/i }), null)
  assert.equal(screen.getAllByRole('link', { name: 'Download CV' }).length, 2)
  assert.ok(
    screen
      .getAllByRole('link', { name: 'Download CV' })
      .every(
        (link) =>
          link.getAttribute('href') === './nguyen-bao-tien-phat-cv.pdf' &&
          link.hasAttribute('download'),
      ),
  )
})

test('language and theme preferences survive a fresh application mount', async () => {
  const user = userEvent.setup()
  const view = await renderApp()
  await user.click(screen.getByRole('button', { name: 'Switch to Vietnamese' }))
  await user.click(screen.getByRole('button', { name: 'Chuyển giao diện sáng' }))
  assert.equal(document.documentElement.lang, 'vi')
  assert.equal(document.documentElement.dataset.theme, 'light')
  view.unmount()
  await renderApp()
  assert.ok(screen.getByRole('heading', { name: 'Nghiên cứu và dự án' }))
  assert.ok(screen.getByRole('button', { name: 'Chuyển giao diện tối' }))
})

test('the existing benchmark report link stays accessible from its direct route', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#/project/sorting-algorithm-benchmark')
  await renderApp()
  assert.ok(screen.getByRole('heading', { level: 1, name: 'C++ Sorting Benchmark' }))
  assert.ok(
    screen
      .getByRole('link', { name: 'Recorded measurements' })
      .getAttribute('href')
      ?.endsWith('/results.csv'),
  )
  assert.ok(screen.getByRole('link', { name: 'PDF report' }).getAttribute('href')?.endsWith('.pdf'))
  await user.click(screen.getByRole('link', { name: 'Back to all work' }))
  await screen.findByRole('heading', { name: 'Research & projects' })
})

test('VoxBridge and research controls explain the selected stage and research layer', async () => {
  const user = userEvent.setup()
  await renderApp()
  const stages = within(screen.getByRole('group', { name: 'VoxBridge pipeline stages' }))
  await user.click(stages.getByRole('button', { name: /translation/i }))
  assert.equal(
    stages.getByRole('button', { name: /translation/i }).getAttribute('aria-pressed'),
    'true',
  )
  assert.ok(screen.getByText('Translate the transcript into the selected target language.'))
  const focus = within(screen.getByRole('group', { name: 'Research interests' }))
  await user.click(focus.getByRole('button', { name: 'Edge AI & TinyML' }))
  assert.equal(
    document.querySelector('.system-node[data-current=true]')?.textContent,
    'Intelligence',
  )
})

test('the SPI receiver samples the published byte on rising clock edges', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#lab')
  await renderApp()
  const board = within(screen.getByRole('article', { name: 'Follow a byte across the PCB' }))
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

test('each full adder input combination updates its output', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#logic')
  await renderApp()
  const lab = within(screen.getByRole('region', { name: '1-bit full adder' }))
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
