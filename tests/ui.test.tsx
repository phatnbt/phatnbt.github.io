import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { act, render, screen, cleanup, waitFor, within } from '@testing-library/react'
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

test('the home page features exactly the two engineering projects and the research certificate', async () => {
  const view = await renderApp()
  const work = within(screen.getByRole('region', { name: 'Selected projects' }))
  assert.deepEqual(
    work.getAllByRole('heading', { level: 3 }).map(({ textContent }) => textContent),
    ['C++ Sorting Benchmark', 'Portfolio 3D'],
  )
  assert.deepEqual(
    work.getAllByRole('link', { name: 'Source code' }).map((link) => link.getAttribute('href')),
    [
      'https://github.com/phatnbt/sorting-algorithm-benchmark',
      'https://github.com/phatnbt/phatnbt.github.io',
    ],
  )
  assert.match(
    screen.getByRole('link', { name: 'View certificate (PDF)' }).getAttribute('href') ?? '',
    /healthinfo-iv-presentation\.pdf$/,
  )
  assert.equal(view.container.querySelector('canvas'), null)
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
  assert.ok(screen.getByRole('heading', { name: 'Dự án chọn lọc' }))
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
  await screen.findByRole('heading', { name: 'Selected projects' })
})

test('the existing lab link works and the CPU model can be opened and closed on demand', async () => {
  const user = userEvent.setup()
  window.history.replaceState(null, '', '/#lab')
  const view = await renderApp()
  assert.ok(screen.getByRole('heading', { level: 1, name: '3D Portfolio' }))
  assert.equal(view.container.querySelector('.engineering-visual'), null)
  await user.click(screen.getByRole('button', { name: 'Open 3D CPU model' }))
  await screen.findByRole('button', { name: 'Exploded view' })
  await user.click(screen.getByRole('button', { name: 'Exploded view' }))
  assert.ok(screen.getByRole('button', { name: 'Assemble', pressed: true }))
  await user.click(screen.getByRole('button', { name: 'Hide CPU model' }))
  await waitFor(() => assert.equal(view.container.querySelector('.engineering-visual'), null))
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
