import { appendFileSync } from 'node:fs'

const url = new URL(process.env.PUBLIC_SITE_URL)
if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
  throw new Error(
    'The public site URL must be a plain HTTPS URL without credentials, query, or fragment.',
  )
}
url.pathname = url.pathname.replace(/\/?$/, '/')
if (!process.env.GITHUB_ENV) throw new Error('This helper is intended for GitHub Actions.')
appendFileSync(
  process.env.GITHUB_ENV,
  `VITE_SITE_URL=${url.href}\nVITE_BASE_PATH=${url.pathname}\n`,
)
console.log(`Configured portfolio for ${url.href}`)
