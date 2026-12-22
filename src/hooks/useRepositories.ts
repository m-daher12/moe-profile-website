import { useEffect, useState } from 'react'
import { site } from '../config/site'
export interface Repository {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  updated_at: string
  fork: boolean
  archived: boolean
}
type State = { status: 'loading' | 'success' | 'empty' | 'error'; repositories: Repository[] }
const key = `md-repos-${site.githubUsername}-v1`
function validRepository(item: unknown): item is Repository {
  if (!item || typeof item !== 'object') return false
  const r = item as Record<string, unknown>
  return (
    typeof r.id === 'number' &&
    typeof r.name === 'string' &&
    typeof r.html_url === 'string' &&
    r.html_url.startsWith(`https://github.com/${site.githubUsername}/`) &&
    (r.description === null || typeof r.description === 'string') &&
    (r.language === null || typeof r.language === 'string') &&
    typeof r.stargazers_count === 'number' &&
    typeof r.updated_at === 'string' &&
    Number.isFinite(Date.parse(r.updated_at)) &&
    typeof r.fork === 'boolean' &&
    typeof r.archived === 'boolean'
  )
}
export function useRepositories(enabled: boolean) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<State>({ status: 'loading', repositories: [] })
  useEffect(() => {
    if (!enabled) return
    try {
      const cache = JSON.parse(sessionStorage.getItem(key) || 'null')
      if (
        attempt === 0 &&
        cache &&
        Date.now() - cache.time < 600000 &&
        Array.isArray(cache.data) &&
        cache.data.every(validRepository)
      ) {
        setState({ status: cache.data.length ? 'success' : 'empty', repositories: cache.data })
        return
      }
    } catch {
      /* Cache is optional. */
    }
    const controller = new AbortController()
    let timeout = false
    const timer = setTimeout(() => {
      timeout = true
      controller.abort()
    }, 10000)
    setState({ status: 'loading', repositories: [] })
    fetch(
      `https://api.github.com/users/${site.githubUsername}/repos?sort=updated&per_page=100&type=owner`,
      { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } },
    )
      .then(async (response) => {
        if (!response.ok) throw new Error('GitHub is unavailable')
        const data: unknown = await response.json()
        if (!Array.isArray(data)) throw new Error('Unexpected response')
        return data
          .filter(validRepository)
          .filter((r) => !r.fork && !r.archived)
          .slice(0, 6)
      })
      .then((repositories) => {
        if (controller.signal.aborted) return
        setState({ status: repositories.length ? 'success' : 'empty', repositories })
        try {
          sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), data: repositories }))
        } catch {
          /* Cache is optional. */
        }
      })
      .catch(() => {
        if (!controller.signal.aborted || timeout) setState({ status: 'error', repositories: [] })
      })
      .finally(() => clearTimeout(timer))
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [enabled, attempt])
  return { ...state, retry: () => setAttempt((n) => n + 1) }
}
