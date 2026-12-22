import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useRepositories } from '../src/hooks/useRepositories'

// Fixtures exist only in tests; no invented repositories are shipped to visitors.
const repository = {
  id: 1,
  name: 'test-fixture',
  description: 'Test fixture only',
  html_url: 'https://github.com/m-daher12/test-fixture',
  language: 'TypeScript',
  stargazers_count: 0,
  updated_at: '2026-01-01T00:00:00Z',
  fork: false,
  archived: false,
}
const response = (data: unknown, ok = true) => ({ ok, json: async () => data }) as Response

describe('public GitHub integration', () => {
  it('waits until the section approaches the viewport before fetching', async () => {
    const fetcher = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response([]))
    const { result, rerender } = renderHook(({ enabled }) => useRepositories(enabled), {
      initialProps: { enabled: false },
    })
    expect(fetcher).not.toHaveBeenCalled()
    rerender({ enabled: true })
    await waitFor(() => expect(result.current.status).toBe('empty'))
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('loads actual API fields while filtering unsafe links, archived repos, and forks', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      response([
        repository,
        { ...repository, id: 2, fork: true },
        { ...repository, id: 3, archived: true },
        { ...repository, id: 4, html_url: 'javascript:alert(1)' },
        { id: 5 },
      ]),
    )
    const { result } = renderHook(() => useRepositories(true))
    await waitFor(() => expect(result.current.status).toBe('success'))
    expect(result.current.repositories).toEqual([repository])
  })

  it('retries after an API error and keeps empty accounts honest', async () => {
    const fetcher = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(response(null, false))
      .mockResolvedValueOnce(response([]))
    const { result } = renderHook(() => useRepositories(true))
    await waitFor(() => expect(result.current.status).toBe('error'))
    act(() => result.current.retry())
    await waitFor(() => expect(result.current.status).toBe('empty'))
    expect(result.current.repositories).toEqual([])
    expect(fetcher).toHaveBeenCalledTimes(2)
  })

  it('reuses a valid session cache without making another API request', async () => {
    sessionStorage.setItem(
      'md-repos-m-daher12-v1',
      JSON.stringify({ time: Date.now(), data: [repository] }),
    )
    const fetcher = vi.spyOn(globalThis, 'fetch')
    const { result } = renderHook(() => useRepositories(true))
    await waitFor(() => expect(result.current.status).toBe('success'))
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('aborts a pending request when the section unmounts', () => {
    const fetcher = vi.spyOn(globalThis, 'fetch').mockImplementation(() => new Promise(() => {}))
    const { unmount } = renderHook(() => useRepositories(true))
    const options = fetcher.mock.calls[0][1]
    unmount()
    expect(options?.signal?.aborted).toBe(true)
  })

  it('fails gracefully if the API hangs', async () => {
    vi.useFakeTimers()
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () =>
            reject(new DOMException('Aborted', 'AbortError')),
          )
        }),
    )
    const { result } = renderHook(() => useRepositories(true))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10001)
    })
    expect(result.current.status).toBe('error')
  })
})
