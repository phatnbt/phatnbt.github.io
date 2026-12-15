import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { act, render, screen, cleanup, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'
import snapshot from '../src/data/github-snapshot.json'

beforeEach(() => {
  window.history.replaceState(null, '', '/#home')
  localStorage.clear()
  document.documentElement.dataset.theme = 'dark'
  globalThis.fetch = async () =>
    Response.json(
      [...snapshot.repos, { ...snapshot.repos[0], name: 'web-ck' }].map((repo) => ({
        ...repo,
        private: false,
        owner: { login: 'phatnbt' },
      })),
    )
})
afterEach(cleanup)

async function renderApp() {
  let view: ReturnType<typeof render>
  await act(async () => {
    view = render(<App />)
  })
  return view!
}

test('visitors can filter or search selected projects and recover from no results', async () => {
  const user = userEvent.setup()
  await renderApp()
  assert.equal(screen.getAllByRole('link', { name: /^View project/ }).length, 2)
  await user.click(screen.getByRole('button', { name: 'Algorithms', exact: true }))
  assert.equal(screen.getAllByRole('link', { name: /^View project/ }).length, 1)
  await user.selectOptions(
    screen.getByRole('combobox', { name: 'Filter by technology' }),
    'TypeScript',
  )
  assert.ok(screen.getByRole('heading', { name: 'No projects found' }))
  await user.click(screen.getByRole('button', { name: 'Reset filters' }))
  assert.equal(screen.getAllByRole('link', { name: /^View project/ }).length, 2)
  await user.type(screen.getByRole('searchbox'), 'engineering universe')
  assert.equal(screen.getAllByRole('link', { name: /^View project/ }).length, 1)
  assert.equal(screen.queryByRole('link', { name: /web-ck/i }), null)
  assert.match(
    screen.getByRole('link', { name: 'View certificate (PDF)' }).getAttribute('href') ?? '',
    /healthinfo-iv-presentation\.pdf$/,
  )
  assert.equal(screen.queryByRole('link', { name: /Download CV/ }), null)
})

test('theme and language preferences survive a fresh application mount', async () => {
  const user = userEvent.setup()
  const view = await renderApp()
  await user.click(screen.getByRole('button', { name: /Switch to Vietnamese/ }))
  await user.click(screen.getByRole('button', { name: 'Chuyển giao diện sáng' }))
  assert.equal(document.documentElement.lang, 'vi')
  assert.equal(document.documentElement.dataset.theme, 'light')
  view.unmount()
  await renderApp()
  assert.ok(screen.getByRole('heading', { name: 'Dự án chọn lọc.' }))
  assert.ok(screen.getByRole('button', { name: 'Chuyển giao diện tối' }))
})

test('keyboard command search opens a project detail route with evidence and source links', async () => {
  const user = userEvent.setup()
  await renderApp()
  await user.keyboard('{Control>}k{/Control}')
  assert.ok(screen.getByRole('dialog'))
  await user.type(screen.getByRole('textbox', { name: 'Search commands and projects' }), 'Sorting')
  await user.keyboard('{ArrowDown}{Enter}')
  await waitFor(() =>
    assert.ok(screen.getByRole('heading', { level: 1, name: 'Sorting, measured.' })),
  )
  assert.ok(screen.getByRole('heading', { name: 'Evidence & scope' }))
  assert.ok(
    screen
      .getByRole('link', { name: 'Recorded measurements' })
      .getAttribute('href')
      ?.endsWith('/results.csv'),
  )
  assert.equal(screen.queryByRole('dialog'), null)
  await user.click(screen.getByRole('link', { name: 'Back to all work' }))
  await waitFor(() => assert.ok(screen.getByRole('heading', { name: 'Selected work.' })))
})

test('the search shortcut, unknown project routes, and missing paths have working recovery states', async () => {
  const user = userEvent.setup()
  const view = await renderApp()
  await user.keyboard('/')
  assert.equal(document.activeElement, screen.getByRole('searchbox'))
  view.unmount()
  window.history.replaceState(null, '', '/#/project/missing')
  const missingProject = await renderApp()
  assert.ok(screen.getByRole('heading', { level: 1, name: '404.' }))
  missingProject.unmount()
  window.history.replaceState(null, '', '/a/missing/path')
  await renderApp()
  assert.ok(screen.getByRole('link', { name: 'Back to home' }))
})
