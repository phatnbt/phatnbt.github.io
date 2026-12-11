import { readFile, writeFile } from 'node:fs/promises'
// GitHub Pages serves this entry for unknown paths; the app renders its own 404.
const html = await readFile('dist/index.html', 'utf8')
await writeFile('dist/404.html', html.replace(/(["'])\.\//g, '$1/'))
console.log('Created the GitHub Pages 404 entry.')
