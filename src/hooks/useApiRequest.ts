export function useApiRequest() {
  return {
    stage: 'idle' as const,
    response: null,
    error: null,
    send: () => {},
    cancel: () => {},
  }
}
