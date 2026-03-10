import { MOCK_DELAY_MS } from '../constants'

export interface MockRequestOptions {
  method: string
  body?: string
  signal?: AbortSignal
}

export interface MockResponse {
  status: number
  statusText: string
  body: unknown
}

export function mockRequest(
  url: string,
  options: MockRequestOptions
): Promise<MockResponse> {
  return new Promise((resolve, reject) => {
    const delay =
      Math.random() * (MOCK_DELAY_MS.MAX - MOCK_DELAY_MS.MIN) +
      MOCK_DELAY_MS.MIN

    const timeoutId = setTimeout(() => {
      resolve({
        status: 200,
        statusText: 'OK',
        body: {
          url,
          method: options.method,
          message: 'Mock response',
          timestamp: new Date().toISOString(),
        },
      })
    }, delay)

    options.signal?.addEventListener('abort', () => {
      clearTimeout(timeoutId)
      reject(new DOMException('Request aborted', 'AbortError'))
    })
  })
}
