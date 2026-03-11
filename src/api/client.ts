import { mockRequest } from './mockApi'

export interface RequestOptions {
  method: string
  body?: string
  timeoutMs: number
  signal?: AbortSignal
  onTimeout?: () => void
  onSent?: () => void
}

export interface RequestResult {
  status: number
  statusText: string
  body: string
  time: number
}

export async function request(
  url: string,
  options: RequestOptions
): Promise<RequestResult> {
  const start = Date.now()
  const timeoutController = new AbortController()
  const timeoutId = setTimeout(() => {
    options.onTimeout?.()
    timeoutController.abort()
  }, options.timeoutMs)

  const combined = options.signal
    ? createCombinedSignal(options.signal, timeoutController.signal)
    : { signal: timeoutController.signal, cleanup: () => {} }

  const cleanup = () => {
    clearTimeout(timeoutId)
    combined.cleanup()
  }

  try {
    const result = await mockRequest(url, {
      method: options.method,
      body: options.body,
      signal: combined.signal,
      onSent: options.onSent,
    })

    cleanup()
    const time = Date.now() - start

    const body =
      typeof result.body === 'string'
        ? result.body
        : JSON.stringify(result.body, null, 2)

    return {
      status: result.status,
      statusText: result.statusText,
      body,
      time,
    }
  } catch (err) {
    cleanup()
    throw err
  }
}

function createCombinedSignal(
  userSignal: AbortSignal,
  timeoutSignal: AbortSignal
): { signal: AbortSignal; cleanup: () => void } {
  const controller = new AbortController()

  if (userSignal.aborted || timeoutSignal.aborted) {
    controller.abort()
    return { signal: controller.signal, cleanup: () => {} }
  }

  const abort = () => {
    if (!controller.signal.aborted) {
      controller.abort()
    }
    cleanup()
  }

  const cleanup = () => {
    userSignal.removeEventListener('abort', abort)
    timeoutSignal.removeEventListener('abort', abort)
  }

  userSignal.addEventListener('abort', abort, { once: true })
  timeoutSignal.addEventListener('abort', abort, { once: true })

  return { signal: controller.signal, cleanup }
}
