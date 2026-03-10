import { useState, useRef, useCallback } from 'react'
import type { HttpMethod, RequestStage } from '../types'
import {
  REQUEST_STAGE,
  ABORT_REASON,
  DEFAULT_TIMEOUT_MS,
  type AbortReason,
} from '../constants'
import { request } from '../api/client'

export interface RequestParams {
  url: string
  method: HttpMethod
  body: string
}

export interface RequestResponse {
  status: number
  statusText: string
  time: number
  body: string
}

export function useApiRequest() {
  const [stage, setStage] = useState<RequestStage>(REQUEST_STAGE.IDLE)
  const [response, setResponse] = useState<RequestResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)
  const abortReasonRef = useRef<AbortReason>(ABORT_REASON.CANCEL)

  const send = useCallback(async (params: RequestParams) => {
    const controller = new AbortController()
    abortControllerRef.current = controller
    abortReasonRef.current = ABORT_REASON.CANCEL

    setStage(REQUEST_STAGE.SENDING)
    setResponse(null)
    setError(null)

    try {
      setStage(REQUEST_STAGE.WAITING)

      const result = await request(params.url, {
        method: params.method,
        body: params.body || undefined,
        timeoutMs: DEFAULT_TIMEOUT_MS,
        signal: controller.signal,
        onTimeout: () => {
          abortReasonRef.current = ABORT_REASON.TIMEOUT
        },
      })

      setStage(REQUEST_STAGE.SUCCESS)
      setResponse(result)
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        const reason = abortReasonRef.current as AbortReason
        const isTimeout = reason === ABORT_REASON.TIMEOUT
        const message = isTimeout ? 'Request timed out' : 'Request cancelled'
        setStage(isTimeout ? REQUEST_STAGE.ERROR : REQUEST_STAGE.IDLE)
        setError(message)
      } else {
        setStage(REQUEST_STAGE.ERROR)
        setError(err instanceof Error ? err.message : 'Request failed')
      }
    } finally {
      abortControllerRef.current = null
    }
  }, [])

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
  }, [])

  return {
    stage,
    response,
    error,
    send,
    cancel,
  }
}
