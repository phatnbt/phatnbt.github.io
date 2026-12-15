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
  return view!
}

test('the home page shows the benchmark and research separately from external references', async () => {
  const view = await renderApp()
  const work = within(screen.getByRole('region', { name: 'Projects & research' }))
  assert.deepEqual(
    work.getAllByRole('heading', { level: 3 }).map(({ textContent }) => textContent),
    ['C++ Sorting Benchmark', 'Explainable AI in health informatics'],
  )
  assert.deepEqual(
    work.getAllByRole('link', { name: 'Source code' }).map((link) => link.getAttribute('href')),
    ['https://github.com/phatnbt/sorting-algorithm-benchmark'],
  )
  assert.match(
    screen.getByRole('link', { name: 'View certificate (PDF)' }).getAttribute('href') ?? '',
    /healthinfo-iv-presentation\.pdf$/,
  )
  assert.equal(view.container.querySelector('canvas'), null)
  const resources = within(screen.getByRole('region', { name: 'Open-source references' }))
  assert.equal(resources.getAllByRole('link').length, 4)
  assert.equal(
    resources.getByRole('link', { name: /Tiny Tapeout/ }).getAttribute('href'),
    'https://github.com/TinyTapeout/ttsky-verilog-template',
  )
  assert.equal(screen.queryByRole('link', { name: /Download CV/ }), null)
})

test('theme and language preferences survive a fresh application mount', async () => {
  const user = userEvent.setup()
  const view = await renderApp()
  await user.click(screen.getByRole('button', { name: 'Switch to Vietnamese' }))
  await user.click(screen.getByRole('button', { name: 'Chuyển giao diện sáng' }))
  assert.equal(document.documentElement.lang, 'vi')
  assert.equal(document.documentElement.dataset.theme, 'light')
  view.unmount()
  await renderApp()
  assert.ok(screen.getByRole('heading', { name: 'Dự án và nghiên cứu' }))
  assert.ok(screen.getByRole('button', { name: 'Chuyển giao diện tối' }))
})

test('the benchmark detail route retains the measurements and report', async () => {
  const user = userEvent.setup()
  await renderApp()
  await user.click(screen.getByRole('link', { name: 'Results & report' }))
  await screen.findByRole('heading', { level: 1, name: 'C++ Sorting Benchmark' })
  assert.ok(screen.getByRole('heading', { name: 'Evidence & scope' }))
  assert.ok(
    screen
      .getByRole('link', { name: 'Recorded measurements' })
      .getAttribute('href')
      ?.endsWith('/results.csv'),
  )
  assert.ok(screen.getByRole('link', { name: 'PDF report' }).getAttribute('href')?.endsWith('.pdf'))
  await user.click(screen.getByRole('link', { name: 'Back to all work' }))
  await screen.findByRole('heading', { name: 'Projects & research' })
})

test('the existing lab link leads to the full adder and each input combination updates its output', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#lab')
  await renderApp()
  const lab = within(screen.getByRole('region', { name: '1-bit full adder' }))
  const outputs = () => lab.getAllByRole('status').map(({ textContent }) => textContent?.trim())
  assert.deepEqual(outputs(), ['S 0', 'Cout 0'])
  // This sequence visits every possible input state by changing one bit per step.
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

test('unknown project routes and missing paths have working recovery states', async () => {
  window.history.replaceState(null, '', '/#/project/missing')
  const missingProject = await renderApp()
  assert.ok(screen.getByRole('heading', { level: 1, name: '404.' }))
  missingProject.unmount()
  window.history.replaceState(null, '', '/a/missing/path')
  await renderApp()
  assert.equal(screen.getByRole('link', { name: 'Back to home' }).getAttribute('href'), '/')
})
