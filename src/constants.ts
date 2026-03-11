export const REQUEST_STAGE = {
  IDLE: 'idle',
  SENDING: 'sending',
  WAITING: 'waiting',
  SUCCESS: 'success',
  ERROR: 'error',
} as const

export type RequestStage = (typeof REQUEST_STAGE)[keyof typeof REQUEST_STAGE]

export const ABORT_REASON = {
  CANCEL: 'cancel',
  TIMEOUT: 'timeout',
} as const

export type AbortReason = (typeof ABORT_REASON)[keyof typeof ABORT_REASON]

export const HTTP_METHOD = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
} as const

export type HttpMethod = (typeof HTTP_METHOD)[keyof typeof HTTP_METHOD]

export const TIMEOUT_SECONDS = {
  DEFAULT: 30,
  MIN: 1,
  MAX: 120,
} as const

export const DEFAULT_TIMEOUT_MS = 30_000

export const MOCK_DELAY_MS = {
  MIN: 1000,
  MAX: 3000,
  SEND_RATIO: 0.15,
  SEND_MAX: 400,
} as const

export const KEYBOARD_KEY = {
  ESCAPE: 'Escape',
} as const
