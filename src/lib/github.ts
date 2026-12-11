export interface Repository {
  name: string
  description: string | null
  html_url: string
  language: string | null
  fork: boolean
  stargazers_count: number
  forks_count: number
  updated_at: string
  pushed_at: string
  homepage: string | null
  archived: boolean
  size: number
  default_branch: string
}
export interface GithubSnapshot {
  username: string
  fetchedAt: string
  profile: { public_repos: number; followers: number; created_at: string }
  repos: Repository[]
  languagesByRepo: Record<string, Record<string, number>>
  contributions: { date: string; level: number }[]
  contributionsUpdatedAt: string | null
  events: { type: string; repo: string; created_at: string; id: string }[]
}
export const CACHE_KEY = 'phatnbt:github:v2'
export const CACHE_TTL = 60 * 60 * 1000
const number = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : 0)

export function normalizeRepo(raw: Record<string, unknown>): Repository | null {
  if (raw.private !== false || typeof raw.name !== 'string' || !/^[\w.-]+$/.test(raw.name))
    return null
  const owner = raw.owner as { login?: string } | undefined
  if (owner?.login !== 'phatnbt') return null
  return {
    name: raw.name,
    description: typeof raw.description === 'string' ? raw.description : null,
    html_url: `https://github.com/phatnbt/${raw.name}`,
    language: typeof raw.language === 'string' ? raw.language : null,
    fork: raw.fork === true,
    stargazers_count: number(raw.stargazers_count),
    forks_count: number(raw.forks_count),
    updated_at: String(raw.updated_at ?? ''),
    pushed_at: String(raw.pushed_at ?? ''),
    homepage:
      typeof raw.homepage === 'string' && /^https:\/\//.test(raw.homepage) ? raw.homepage : null,
    archived: raw.archived === true,
    size: number(raw.size),
    default_branch: String(raw.default_branch ?? 'main'),
  }
}

export async function fetchPublicRepos(fetcher: typeof fetch = fetch): Promise<Repository[]> {
  const repos: Repository[] = []
  for (let page = 1; page <= 20; page++) {
    const response = await fetcher(
      `https://api.github.com/users/phatnbt/repos?type=owner&sort=updated&per_page=100&page=${page}`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: AbortSignal.timeout(10000),
      },
    )
    if (!response.ok) throw new Error(`GitHub ${response.status}`)
    const raw: unknown = await response.json()
    if (!Array.isArray(raw)) throw new Error('Invalid GitHub response')
    repos.push(...raw.map(normalizeRepo).filter((r): r is Repository => r !== null))
    if (raw.length < 100) return repos
  }
  throw new Error('Repository pagination limit reached')
}

export function languageBreakdown(snapshot: GithubSnapshot) {
  const totals: Record<string, number> = {}
  // Forks are deliberately excluded so upstream code does not imply personal expertise.
  for (const repo of snapshot.repos.filter((r) => !r.fork)) {
    for (const [name, bytes] of Object.entries(snapshot.languagesByRepo[repo.name] ?? {})) {
      totals[name] = (totals[name] ?? 0) + number(bytes)
    }
  }
  const total = Object.values(totals).reduce((a, b) => a + b, 0)
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({ name, bytes, percent: total ? (bytes / total) * 100 : 0 }))
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>
export function readCachedRepos(
  storage: StorageLike | undefined,
  now = Date.now(),
): { repos: Repository[]; fetchedAt: string } | null {
  try {
    const value = JSON.parse(storage?.getItem(CACHE_KEY) ?? 'null')
    const age = now - Date.parse(value?.fetchedAt)
    if (
      !value ||
      !Array.isArray(value.repos) ||
      !Number.isFinite(age) ||
      age < 0 ||
      age >= CACHE_TTL
    )
      return null
    if (
      !value.repos.every(
        (r: Repository) =>
          r &&
          typeof r.name === 'string' &&
          /^[\w.-]+$/.test(r.name) &&
          r.html_url === `https://github.com/phatnbt/${r.name}` &&
          typeof r.fork === 'boolean' &&
          typeof r.pushed_at === 'string' &&
          Number.isFinite(Date.parse(r.pushed_at)) &&
          Number.isFinite(Date.parse(r.updated_at)) &&
          typeof r.stargazers_count === 'number' &&
          Number.isInteger(r.stargazers_count) &&
          r.stargazers_count >= 0 &&
          typeof r.forks_count === 'number' &&
          Number.isInteger(r.forks_count) &&
          r.forks_count >= 0,
      )
    )
      return null
    return value
  } catch {
    return null
  }
}

export async function loadRepositories(
  snapshot: GithubSnapshot,
  storage?: StorageLike,
  fetcher: typeof fetch = fetch,
) {
  const cached = readCachedRepos(storage)
  if (cached) return { ...cached, source: 'cache' as const }
  try {
    const repos = await fetchPublicRepos(fetcher)
    const value = { repos, fetchedAt: new Date().toISOString() }
    try {
      storage?.setItem(CACHE_KEY, JSON.stringify(value))
    } catch {
      /* Storage can be unavailable. */
    }
    return { ...value, source: 'live' as const }
  } catch {
    return { repos: snapshot.repos, fetchedAt: snapshot.fetchedAt, source: 'snapshot' as const }
  }
}
