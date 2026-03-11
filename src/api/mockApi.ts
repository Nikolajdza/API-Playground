import { MOCK_DELAY_MS } from '../constants'

export interface MockRequestOptions {
  method: string
  body?: string
  signal?: AbortSignal
  onSent?: () => void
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
    if (options.signal?.aborted) {
      reject(new DOMException('Request aborted', 'AbortError'))
      return
    }

    const totalDelay =
      Math.random() * (MOCK_DELAY_MS.MAX - MOCK_DELAY_MS.MIN) +
      MOCK_DELAY_MS.MIN
    const sendDelay = Math.min(
      MOCK_DELAY_MS.SEND_MAX,
      totalDelay * MOCK_DELAY_MS.SEND_RATIO
    )
    const processDelay = totalDelay - sendDelay

    let activeTimer: ReturnType<typeof setTimeout>

    const abortHandler = () => {
      clearTimeout(activeTimer)
      cleanup()
      reject(new DOMException('Request aborted', 'AbortError'))
    }

    const cleanup = () => {
      options.signal?.removeEventListener('abort', abortHandler)
    }

    options.signal?.addEventListener('abort', abortHandler, { once: true })

    activeTimer = setTimeout(() => {
      options.onSent?.()

      activeTimer = setTimeout(() => {
        cleanup()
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
      }, processDelay)
    }, sendDelay)
  })
}
