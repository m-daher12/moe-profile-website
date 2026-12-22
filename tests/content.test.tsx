import { render, screen, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from '../src/App'
import { PreferencesProvider } from '../src/hooks/usePreferences'
import { navItems } from '../src/components/Navigation'

it('renders all requested sections with valid internal links, unique IDs, and safe external links', async () => {
  sessionStorage.setItem('md-intro-seen', 'true')
  const { container } = render(
    <PreferencesProvider>
      <App />
    </PreferencesProvider>,
  )
  await waitFor(
    () =>
      expect(
        screen.getByRole('group', { name: /Interactive illustrative network/ }),
      ).toBeInTheDocument(),
    { timeout: 5000 },
  )
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(screen.getByRole('main')).toBeInTheDocument()
  expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  for (const name of navItems)
    expect(document.getElementById(name.toLowerCase())).toBeInTheDocument()
  for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    expect(
      document.getElementById(link.hash.slice(1)),
      `Broken internal link: ${link.hash}`,
    ).toBeInTheDocument()
  }
  for (const link of container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')) {
    const url = new URL(link.href)
    expect(url.origin === window.location.origin || url.protocol === 'https:').toBe(true)
    expect(link.rel).toContain('noopener')
    expect(link.rel).toContain('noreferrer')
  }
  const ids = [...container.querySelectorAll('[id]')].map((element) => element.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(container.querySelector('form')).toBeNull()
  expect(container.querySelector('a[href^="tel:"]')).toBeNull()
})
