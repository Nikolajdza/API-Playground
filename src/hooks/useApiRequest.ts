import { useState, useRef, useCallback, useEffect } from 'react'
import type { HttpMethod, RequestStage } from '../types'
import { REQUEST_STAGE, ABORT_REASON, type AbortReason } from '../constants'
import { request } from '../api/client'

export interface RequestParams {
  url: string
  method: HttpMethod
  body: string
  timeoutSeconds: number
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
  const [countdownSeconds, setCountdownSeconds] = useState<number | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)
  const abortReasonRef = useRef<AbortReason>(ABORT_REASON.CANCEL)

  useEffect(() => {
    if (countdownSeconds === null || countdownSeconds <= 0) return
    const id = setInterval(() => {
      setCountdownSeconds((prev) =>
        prev !== null && prev > 1 ? prev - 1 : null
      )
    }, 1000)
    return () => clearInterval(id)
  }, [countdownSeconds])

  const send = useCallback(async (params: RequestParams) => {
    const controller = new AbortController()
    abortControllerRef.current = controller
    abortReasonRef.current = ABORT_REASON.CANCEL

    const timeoutMs = params.timeoutSeconds * 1000

    setStage(REQUEST_STAGE.SENDING)
    setResponse(null)
    setError(null)
    setCountdownSeconds(params.timeoutSeconds)

    try {
      const result = await request(params.url, {
        method: params.method,
        body: params.body || undefined,
        timeoutMs,
        signal: controller.signal,
        onTimeout: () => {
          abortReasonRef.current = ABORT_REASON.TIMEOUT
        },
        onSent: () => {
          setStage(REQUEST_STAGE.WAITING)
        },
      })

      setStage(REQUEST_STAGE.SUCCESS)
      setResponse(result)
      setCountdownSeconds(null)
    } catch (err) {
      setCountdownSeconds(null)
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

  const reset = useCallback(() => {
    setStage(REQUEST_STAGE.IDLE)
    setResponse(null)
    setError(null)
    setCountdownSeconds(null)
  }, [])

  return {
    stage,
    response,
    error,
    countdownSeconds,
    send,
    cancel,
    reset,
  }
}
