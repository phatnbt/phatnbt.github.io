import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { portfolioRepoNames } from '../src/data/profile.ts'

const root = new URL('../', import.meta.url)
const target = new URL('src/data/github-snapshot.json', root)
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'phatnbt-portfolio' }
// Build-time only. No token is written to the snapshot or exposed to Vite.
if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`
async function api(path) {
  const response = await fetch(`https://api.github.com/${path}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`GitHub API: ${response.status}`)
  return response.json()
}
function repoFields(r) {
  return {
    name: r.name,
    description: r.description,
    html_url: r.html_url,
    language: r.language,
    fork: r.fork,
    stargazers_count: r.stargazers_count,
    forks_count: r.forks_count,
    updated_at: r.updated_at,
    pushed_at: r.pushed_at,
    homepage: r.homepage,
    archived: r.archived,
    size: r.size,
    default_branch: r.default_branch,
  }
}
export function parseContributions(html) {
  const days = [
    ...html.matchAll(/<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"[^>]*>/g),
  ]
    .map((m) => ({ date: m[1], level: Number(m[2]) }))
    .sort((a, b) => a.date.localeCompare(b.date))
  if (days.length < 300)
    throw new Error('Contribution markup changed; retaining the previous calendar')
  return days
}
async function main() {
  let previous
  try {
    previous = JSON.parse(await readFile(target, 'utf8'))
  } catch {
    /* First refresh */
  }
  try {
    const [profile, events] = await Promise.all([
      api('users/phatnbt'),
      api('users/phatnbt/events/public?per_page=12').catch(() => null),
    ])
    const all = []
    for (let page = 1; ; page++) {
      const batch = await api(
        `users/phatnbt/repos?type=owner&per_page=100&sort=updated&page=${page}`,
      )
      all.push(
        ...batch.filter(
          (r) => !r.private && r.owner.login === 'phatnbt' && portfolioRepoNames.has(r.name),
        ),
      )
      if (batch.length < 100) break
    }
    const languagesByRepo = {}
    for (const repo of all) {
      languagesByRepo[repo.name] = await api(`repos/phatnbt/${repo.name}/languages`)
    }
    let contributions = previous?.contributions ?? []
    let contributionsUpdatedAt = previous?.contributionsUpdatedAt ?? null
    try {
      const response = await fetch('https://github.com/users/phatnbt/contributions', {
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error(`Calendar HTTP ${response.status}`)
      contributions = parseContributions(await response.text())
      contributionsUpdatedAt = new Date().toISOString()
    } catch (error) {
      console.warn(error.message)
    }
    const snapshot = {
      username: 'phatnbt',
      fetchedAt: new Date().toISOString(),
      profile: {
        public_repos: profile.public_repos,
        followers: profile.followers,
        created_at: profile.created_at,
      },
      repos: all.map(repoFields),
      languagesByRepo,
      contributions,
      contributionsUpdatedAt,
      events: events
        ? events
            .filter((e) => e.public && portfolioRepoNames.has(e.repo.name.split('/')[1]))
            .map((e) => ({ type: e.type, repo: e.repo.name, created_at: e.created_at, id: e.id }))
        : (previous?.events ?? []).filter((e) => portfolioRepoNames.has(e.repo.split('/')[1])),
    }
    await mkdir(new URL('src/data/', root), { recursive: true })
    await writeFile(target, `${JSON.stringify(snapshot, null, 2)}\n`)
    console.log(
      `Updated ${snapshot.repos.length} public repositories and ${contributions.length} calendar days.`,
    )
  } catch (error) {
    if (!previous) throw error
    console.warn(`${error.message}. Using the verified snapshot from ${previous.fetchedAt}.`)
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
