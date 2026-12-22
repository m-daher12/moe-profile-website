# MD. — Mohammad Daher

A personal portfolio for Mohammad Daher, Networking & Security Engineer. React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide power a static application with original SVG network illustrations. No database, paid API, authentication, or backend is needed.

Website: [m-daher12.github.io/moe-profile-website](https://m-daher12.github.io/moe-profile-website/). Source: [m-daher12/moe-profile-website](https://github.com/m-daher12/moe-profile-website).

## Local development

Use Node.js 22.22.2 or later in the Node 22 line, or Node 24.15 or later. A `.nvmrc` selects Node 22. The test environment requires these versions even though Vite itself supports some earlier releases.

```sh
nvm use
npm ci
npm run dev
```

Vite prints the local preview URL. For a production build:

```sh
npm test
npm run build
node scripts/check-build.mjs
npm run preview
```

`dist/` is the complete deployable website. Section navigation uses URL fragments, so refreshes do not need server rewrite rules. Local component tests use jsdom; they do not substitute for a visual review in real browsers.

## Edit content

| Content                                        | Source                       |
| ---------------------------------------------- | ---------------------------- |
| Name, email, introduction, languages           | `src/data/profile.ts`        |
| Public social profiles                         | `src/data/socials.ts`        |
| Practical and foundational skills              | `src/data/skills.ts`         |
| Employment history                             | `src/data/experience.ts`     |
| Project summaries, technologies, contributions | `src/data/projects.ts`       |
| University education                           | `src/data/education.ts`      |
| Certifications and training                    | `src/data/certifications.ts` |
| Website settings and public asset names        | `src/config/site.ts`         |
| Visual design and breakpoints                  | `src/styles/index.css`       |
| Interactive network diagrams                   | `src/visualizations/`        |

Add a project to the typed `projects` array and select an existing visual type, or add a new diagram component. Optional `githubUrl` values should point to actual project repositories. Certificate URLs, images, and credential IDs remain empty until real evidence is supplied; the UI only renders populated fields.

The supplied CV is the factual source. No private phone number is included in the site or public PDF. The ambiguous “OML Lab” label in the CV was not reinterpreted as a claimed Cisco Modeling Labs qualification. Cisco Packet Tracer is supported by the CV’s network lab entry. Engineering takeaways are presented as principles illustrated by the work, not invented achievements.

## CV and brand assets

`public/documents/Mohammad_Daher_CV.pdf` preserves the supplied one-page CV's typography, spacing, and layout. The phone number and its adjacent separator are removed using PDF text redaction, and metadata is stripped. The private original stays outside this repository. `Mohammad_Daher_CV-preview.png` is rendered from the sanitized PDF so the preview works without a browser PDF viewer. Direct PDF and download links remain available.

To regenerate the social sharing image from the original SVG artwork:

```sh
npm run assets
```

This only overwrites `public/social-card.png`. To regenerate the sanitized CV and its preview, install PyMuPDF in a separate Python environment and run `python scripts/redact-cv.py /path/to/private-original.pdf`. The script checks the expected one-page source and refuses unexpected text changes. Review both output files before publishing a replacement. Never add the original private PDF to Git. The favicon and page monogram are original SVGs. Fonts are self-hosted; no Google Fonts request is made.

## Public URL and SEO

Copy `.env.example` to `.env.local` for local configuration, or set build environment variables in your hosting service:

```dotenv
VITE_SITE_URL=https://YOUR-CONFIRMED-HOST/
VITE_BASE_PATH=/
```

Replace the example host with the confirmed URL. A repository site needs its repository segment in **both** values. No unconfirmed custom domain is embedded in the application. The configuration also accepts `site.url` as a central source default, while the environment variable takes precedence.

When a public URL is configured, the build emits an absolute canonical URL, Open Graph image URL, Person URL, sitemap, and robots sitemap reference. Without a public URL, it omits URL-dependent metadata instead of publishing an invented domain. Rebuild after changing the URL.

## GitHub Pages

1. Create an empty repository under `m-daher12`. Use `m-daher12.github.io` for an account-root site, or a name of your choice for a repository site.
2. Upload the source, including `package-lock.json`, `public/`, and `.github/`. Exclude `node_modules/`, `dist/`, private files, and `.env.local`.
3. Set **Settings → Pages → Source → GitHub Actions**.
4. Push the source to `main`, or manually run **Build and deploy portfolio** in Actions.

The included workflow tests and builds before deploying. It derives the full URL and Vite base path from the Pages configuration, with an optional repository variable named `SITE_URL` as an override. This handles root sites and repository paths. The setup follows [Vite’s static deployment guide](https://vite.dev/guide/static-deploy).

For an empty local Git repository, after creating the remote repository:

```sh
git init -b main
git add .
git commit -m "Build MD personal portfolio"
git remote add origin https://github.com/m-daher12/YOUR-REPOSITORY.git
git push -u origin main
```

The repository is configured as `m-daher12/moe-profile-website`, with GitHub Actions as the Pages source and HTTPS enforced. Future pushes to `main` run the tests, build, and deployment automatically. The setup commands above are only needed when creating another repository; preserve the existing remote and branch when updating this one.

## Purchased domain and HTTPS

After choosing and purchasing a domain:

1. Verify domain ownership in GitHub, then save it under the repository’s **Settings → Pages → Custom domain** before changing DNS.
2. For `www`, create a `CNAME` pointing to `m-daher12.github.io`, without a repository path. For an apex domain, use the provider’s ALIAS/ANAME support or GitHub’s A records below.
3. Set `SITE_URL` to the full HTTPS domain URL and rerun the deployment workflow. Its base path becomes `/`.
4. Once DNS and the certificate are ready, enable **Enforce HTTPS** in Pages settings.

| Record | Host | Value               |
| ------ | ---- | ------------------- |
| A      | @    | 185.199.108.153     |
| A      | @    | 185.199.109.153     |
| A      | @    | 185.199.110.153     |
| A      | @    | 185.199.111.153     |
| CNAME  | www  | m-daher12.github.io |

Check [GitHub’s current custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) before editing DNS. GitHub Actions publishing does not require a `CNAME` file. Existing email-related DNS records should be preserved.

## Other static hosts

| Host             | Build           | Output | Configuration           |
| ---------------- | --------------- | ------ | ----------------------- |
| Vercel           | `npm run build` | `dist` | Included `vercel.json`  |
| Netlify          | `npm run build` | `dist` | Included `netlify.toml` |
| Cloudflare Pages | `npm run build` | `dist` | Node 22, Vite preset    |

Use `VITE_BASE_PATH=/` and set `VITE_SITE_URL` to the assigned HTTPS URL or confirmed custom domain. No backend routing is required. Builds include `_headers` for Netlify and Cloudflare Pages. Vercel has its own header configuration. GitHub Pages cannot apply custom response headers; the HTML includes the compatible CSP directives there.

## Privacy, performance, and behavior

- Public GitHub data is requested only when the repository section approaches the viewport. No token is used. A ten-minute session cache reduces repeat requests; loading, empty, failure, timeout, and retry states are explicit.
- Network diagrams are illustrative. They disclose no client addresses, credentials, or operational assessment instructions. Selecting components explains their role.
- The phone number stays private. Contact uses a real `mailto:` link and clipboard action, with a copy failure message. There is no fake form.
- Native dialogs manage modal behavior and Escape; focus returns to the initiating control. Tabs support arrow, Home, and End keys. Mobile navigation traps keyboard focus while open.
- System reduced-motion preferences are respected. A persistent user setting can further reduce animation. Offscreen and background-tab CSS animations pause. SVG diagrams are separate lazy-loaded chunks.
- CSP restricts scripts, fonts, images, frames, and API connections. External links use `noopener noreferrer`. No analytics or tracking scripts are included.

## Verification and updates

Run `npm test`, `npm run build`, and `node scripts/check-build.mjs` after changes. Review desktop, tablet, and mobile sizes in a real browser, including keyboard-only operation and PDF preview, before publishing. Automated tests cannot establish visual polish or real-device behavior.

The component suite covers navigation, skill tabs, project filters, selected diagram nodes, dialogs, downloads, contact actions, motion settings, and GitHub API/cache/error behavior. Build verification checks metadata, CSP hashes, public assets, and domain-dependent output. Browser inspection and Lighthouse scores remain unverified in the development session because the browser tool rejected access to the local preview.

Future updates are ordinary source edits followed by a push to `main`; the configured workflow rebuilds and redeploys them. Update the public CV deliberately when content changes.
