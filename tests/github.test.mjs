import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import {
  CACHE_KEY,
  CACHE_TTL,
  fetchPublicRepos,
  languageBreakdown,
  loadRepositories,
  normalizeRepo,
  readCachedRepos,
} from '../src/lib/github.ts'
import { parseContributions } from '../scripts/refresh-github.mjs'

const snapshot = JSON.parse(
  await readFile(new URL('../src/data/github-snapshot.json', import.meta.url)),
)
const apiRepo = (name = 'example', extra = {}) => ({
  name,
  owner: { login: 'phatnbt' },
  private: false,
  fork: false,
  stargazers_count: 2,
  forks_count: 1,
  updated_at: '2026-12-01T00:00:00Z',
  pushed_at: '2026-12-01T00:00:00Z',
  ...extra,
})
function storage(initial = {}) {
  const values = new Map(Object.entries(initial))
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }
}
test('public repository normalization rejects private and other-owner data', () => {
  assert.equal(normalizeRepo(apiRepo('secret', { private: true })), null)
  assert.equal(normalizeRepo(apiRepo('upstream', { owner: { login: 'someone-else' } })), null)
  assert.equal(normalizeRepo(apiRepo('../invalid')), null)
  const repo = normalizeRepo(
    apiRepo('real', { html_url: 'javascript:alert(1)', homepage: 'javascript:alert(1)' }),
  )
  assert.equal(repo.html_url, 'https://github.com/phatnbt/real')
  assert.equal(repo.homepage, null)
})
test('repository fetching follows pagination and excludes private repositories', async () => {
  const urls = []
  const result = await fetchPublicRepos(async (url) => {
    urls.push(url)
    return Response.json(
      urls.length === 1
        ? Array.from({ length: 100 }, (_, i) => apiRepo(`r${i}`))
        : [apiRepo('last'), apiRepo('private', { private: true })],
    )
  })
  assert.equal(result.length, 101)
  assert.match(urls[1], /page=2$/)
})
test('403 / 429 / network failures retain the verified fallback', async () => {
  for (const status of [403, 429, 500]) {
    const result = await loadRepositories(
      snapshot,
      storage(),
      async () => new Response('', { status }),
    )
    assert.equal(result.source, 'snapshot')
    assert.deepEqual(result.repos, snapshot.repos)
  }
  const result = await loadRepositories(snapshot, storage(), async () => {
    throw new TypeError('offline')
  })
  assert.equal(result.source, 'snapshot')
})
test('fresh cache avoids network requests; expiration and corruption are rejected', async () => {
  const cached = { repos: snapshot.repos, fetchedAt: new Date().toISOString() }
  const saved = storage({ [CACHE_KEY]: JSON.stringify(cached) })
  const result = await loadRepositories(snapshot, saved, async () => {
    throw new Error('must not fetch')
  })
  assert.equal(result.source, 'cache')
  assert.equal(readCachedRepos(saved, Date.parse(cached.fetchedAt) + CACHE_TTL), null)
  assert.equal(readCachedRepos(storage({ [CACHE_KEY]: '{broken' })), null)
  assert.equal(
    readCachedRepos(
      storage({
        [CACHE_KEY]: JSON.stringify({
          ...cached,
          repos: [{ name: 'bad', html_url: 'https://github.com/phatnbt/bad' }],
        }),
      }),
    ),
    null,
  )
})
test('successful network data is usable when browser storage throws', async () => {
  const result = await loadRepositories(
    snapshot,
    {
      getItem() {
        throw new Error('blocked')
      },
      setItem() {
        throw new Error('blocked')
      },
    },
    async () => Response.json([apiRepo()]),
  )
  assert.equal(result.source, 'live')
  assert.equal(result.repos.length, 1)
})
test('language statistics exclude all fork code', () => {
  const result = languageBreakdown({
    ...snapshot,
    repos: [normalizeRepo(apiRepo('own')), normalizeRepo(apiRepo('fork', { fork: true }))],
    languagesByRepo: { own: { 'C++': 300, Python: 100 }, fork: { TypeScript: 1000000 } },
  })
  assert.deepEqual(
    result.map((x) => [x.name, x.percent]),
    [
      ['C++', 75],
      ['Python', 25],
    ],
  )
})
test('contribution parsing fails safely when GitHub changes its HTML', () => {
  assert.throws(() => parseContributions('<html>No calendar</html>'), /retaining/)
  const html = Array.from(
    { length: 365 },
    (_, i) =>
      `<td data-date="2026-${String(Math.floor(i / 31) + 1).padStart(2, '0')}-${String((i % 31) + 1).padStart(2, '0')}" data-level="${i % 5}"></td>`,
  ).join('')
  assert.equal(parseContributions(html).length, 365)
})
