import { mockRequest } from './mockApi'

export interface RequestOptions {
  method: string
  body?: string
  timeoutMs: number
  signal?: AbortSignal
  onTimeout?: () => void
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

  const combinedSignal = options.signal
    ? createCombinedSignal(options.signal, timeoutController.signal)
    : timeoutController.signal

  const cleanup = () => clearTimeout(timeoutId)

  try {
    const result = await mockRequest(url, {
      method: options.method,
      body: options.body,
      signal: combinedSignal,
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
): AbortSignal {
  const controller = new AbortController()

  const abort = () => controller.abort()

  userSignal.addEventListener('abort', abort)
  timeoutSignal.addEventListener('abort', abort)

  return controller.signal
}
