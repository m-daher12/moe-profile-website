import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createHash } from 'node:crypto'
import { site } from './src/config/site'
import { profile } from './src/data/profile'
import { socials } from './src/data/socials'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const configuredUrl = env.VITE_SITE_URL || site.url
  const publicUrl = configuredUrl ? new URL(configuredUrl) : null
  if (
    publicUrl &&
    (publicUrl.protocol !== 'https:' ||
      publicUrl.username ||
      publicUrl.password ||
      publicUrl.search ||
      publicUrl.hash)
  )
    throw new Error(
      'VITE_SITE_URL must be a plain HTTPS URL without credentials, query, or fragment.',
    )
  if (publicUrl) publicUrl.pathname = publicUrl.pathname.replace(/\/?$/, '/')
  const url = publicUrl?.href || ''
  const base = env.VITE_BASE_PATH || publicUrl?.pathname || '/'
  if (!base.startsWith('/') || !base.endsWith('/'))
    throw new Error('VITE_BASE_PATH must start and end with /.')
  const escape = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    description: site.description,
    ...(url ? { url } : {}),
    sameAs: Object.values(socials),
    knowsLanguage: ['Arabic', 'English'],
  }).replace(/</g, '\\u003c')
  const hash = createHash('sha256').update(jsonLd).digest('base64')
  const csp = `default-src 'self'; script-src 'self' 'sha256-${hash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.github.com; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`
  const metadata: Plugin = {
    name: 'portfolio-metadata',
    transformIndexHtml: {
      order: 'post',
      handler: (html, context) => ({
        html: html
          .replace(/<title>.*?<\/title>/, `<title>${escape(site.title)}</title>`)
          .replace(
            /<meta\s+(?:name|property)="(?:description|og:description|twitter:description|og:title|twitter:title)"[^>]*>/g,
            '',
          ),
        tags: [
          {
            tag: 'meta',
            attrs: { name: 'description', content: site.description },
            injectTo: 'head',
          },
          { tag: 'meta', attrs: { property: 'og:title', content: site.title }, injectTo: 'head' },
          {
            tag: 'meta',
            attrs: { property: 'og:description', content: site.description },
            injectTo: 'head',
          },
          { tag: 'meta', attrs: { name: 'twitter:title', content: site.title }, injectTo: 'head' },
          {
            tag: 'meta',
            attrs: { name: 'twitter:description', content: site.description },
            injectTo: 'head',
          },
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: jsonLd,
            injectTo: 'head',
          },
          ...(url
            ? [
                { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' as const },
                {
                  tag: 'meta',
                  attrs: { property: 'og:url', content: url },
                  injectTo: 'head' as const,
                },
                {
                  tag: 'meta',
                  attrs: { property: 'og:image', content: new URL(site.socialImagePath, url).href },
                  injectTo: 'head' as const,
                },
                {
                  tag: 'meta',
                  attrs: {
                    name: 'twitter:image',
                    content: new URL(site.socialImagePath, url).href,
                  },
                  injectTo: 'head' as const,
                },
              ]
            : []),
          ...(!context.server
            ? [
                {
                  tag: 'meta',
                  attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
                  injectTo: 'head' as const,
                },
              ]
            : []),
        ],
      }),
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}sitemap.xml\n` : ''}`,
      })
      if (url)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</loc></url></urlset>`,
        })
      this.emitFile({
        type: 'asset',
        fileName: '_headers',
        source: `/*\n  Content-Security-Policy: ${csp}; frame-ancestors 'self'\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Strict-Transport-Security: max-age=31536000\n`,
      })
    },
  }
  return {
    base,
    plugins: [react(), tailwindcss(), metadata],
    build: {
      target: 'es2022',
      rollupOptions: { output: { manualChunks: { motion: ['motion/react'] } } },
    },
  }
})
