// Read-only audit. This script intentionally queries public user endpoints only.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdir, writeFile } from 'node:fs/promises'
const exec = promisify(execFile)
async function api(path) {
  try {
    return JSON.parse((await exec('gh', ['api', path], { maxBuffer: 8e6 })).stdout)
  } catch {
    return null
  }
}
await mkdir('.research', { recursive: true })
const repos = await api('users/phatnbt/repos?per_page=100&type=owner&sort=updated')
if (!Array.isArray(repos)) throw new Error('Could not fetch public repositories')
const audits = []
for (const repo of repos.filter((r) => !r.private)) {
  const base = `repos/phatnbt/${repo.name}`
  const [tree, readme, languages, commits] = await Promise.all([
    api(`${base}/git/trees/${repo.default_branch}?recursive=1`),
    api(`${base}/readme`),
    api(`${base}/languages`),
    api(`${base}/commits?per_page=3`),
  ])
  const audit = {
    name: repo.name,
    repo,
    tree: tree?.tree,
    languages,
    readme: readme?.content ? Buffer.from(readme.content, 'base64').toString('utf8') : null,
    commits: commits?.map?.((c) => ({
      sha: c.sha,
      message: c.commit.message,
      date: c.commit.author.date,
    })),
  }
  audits.push(audit)
  console.log(
    JSON.stringify({
      name: repo.name,
      fork: repo.fork,
      languages,
      files: tree?.tree
        ?.filter((f) => f.type === 'blob')
        .map((f) => f.path)
        .slice(0, 55),
      readme: audit.readme?.slice(0, 12000),
    }),
  )
}
await writeFile('.research/github-audit.json', JSON.stringify(audits, null, 2))
