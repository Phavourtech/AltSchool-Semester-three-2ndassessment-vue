import { env } from '@/config/env'

async function fetchJSON<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${env.API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const message = await response.text().catch(() => response.statusText)
    throw new Error(`API Error ${response.status}: ${message}`)
  }

  if (
    response.status === 204 ||
    response.headers.get('content-length') === '0'
  ) {
    return null as T
  }

  return response.json()
}

export const apiClient = {
  get: <T>(path: string) => fetchJSON<T>(path),

  post: <T>(path: string, data: unknown) =>
    fetchJSON<T>(path, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
}