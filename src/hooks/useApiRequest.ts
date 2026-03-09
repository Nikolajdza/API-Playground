import type { HttpMethod, RequestStage } from '../types'

export interface RequestParams {
  url: string
  method: HttpMethod
  body: string
}

export function useApiRequest() {
  return {
    stage: 'idle' as RequestStage,
    response: null,
    error: null,
    send: (_params: RequestParams) => {},
    cancel: () => {},
  }
}
