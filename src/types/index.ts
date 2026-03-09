export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

export type RequestStage =
  | 'idle'
  | 'sending'
  | 'waiting'
  | 'success'
  | 'error'
