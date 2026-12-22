import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { createHash } from 'node:crypto'

const root = process.argv[2] || 'dist'
const html = await readFile(join(root, 'index.html'), 'utf8')
assert.match(
  html,
  /Mohammad Daher \| Networking &amp; Security Engineer|Mohammad Daher \| Networking & Security Engineer/,
)
assert.match(html, /Content-Security-Policy/)
assert.match(html, /name="description"/)
assert.match(html, /name="viewport"/)
assert.match(html, /property="og:title"/)
assert.match(html, /application\/ld\+json/)
assert.equal([...html.matchAll(/name="description"/g)].length, 1)
assert.equal([...html.matchAll(/property="og:title"/g)].length, 1)
const structured = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1]
assert.ok(structured)
const person = JSON.parse(structured)
assert.equal(person['@type'], 'Person')
assert.equal(person.name, 'Mohammad Daher')
assert.ok(!('telephone' in person))
assert.ok(html.includes(createHash('sha256').update(structured).digest('base64')))

for (const path of [
  'documents/Mohammad_Daher_CV.pdf',
  'documents/Mohammad_Daher_CV-preview.png',
  'favicon.svg',
  'social-card.png',
  'robots.txt',
  '_headers',
]) {
  assert.ok((await stat(join(root, path))).isFile(), `Missing public asset: ${path}`)
}
const pdf = await readFile(join(root, 'documents/Mohammad_Daher_CV.pdf'))
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-')
const preview = await readFile(join(root, 'documents/Mohammad_Daher_CV-preview.png'))
assert.equal(preview.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
assert.ok(preview.readUInt32BE(16) >= 1200, 'CV preview must be legible at desktop sizes')
assert.ok(preview.readUInt32BE(20) > preview.readUInt32BE(16), 'Expected a portrait CV')
const png = await readFile(join(root, 'social-card.png'))
assert.equal(png.readUInt32BE(16), 1200)
assert.equal(png.readUInt32BE(20), 630)
const files = await readdir(join(root, 'assets'))
for (const match of html.matchAll(/(?:src|href)="([^"#]+\/assets\/[^"#]+|\/assets\/[^"#]+)"/g)) {
  const name = match[1].split('/').at(-1)
  assert.ok(files.includes(name), `Broken build reference: ${name}`)
}
if (person.url) {
  const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8')
  assert.ok(sitemap.includes(person.url.replace(/&/g, '&amp;')))
  assert.ok(html.includes(`href="${person.url}"`))
  assert.ok(html.includes(new URL('social-card.png', person.url).href))
  assert.ok((await readFile(join(root, 'robots.txt'), 'utf8')).includes(`${person.url}sitemap.xml`))
}
console.log(
  `Production checks passed: metadata, CSP hash, asset references, PDF, social image${person.url ? ', canonical URL and sitemap' : ' (public URL not configured)'}.`,
)
