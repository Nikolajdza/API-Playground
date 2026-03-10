import { TIMEOUT_SECONDS } from '../constants'

export function validateUrl(url: string): string | null {
  if (!url.trim()) return 'URL is required'
  try {
    new URL(url)
    return null
  } catch {
    return 'Invalid URL format'
  }
}

export function validateTimeout(value: string): string | null {
  const num = Number.parseInt(value, 10)
  if (Number.isNaN(num)) return 'Must be a number'
  if (num < TIMEOUT_SECONDS.MIN)
    return `Minimum ${TIMEOUT_SECONDS.MIN} second`
  if (num > TIMEOUT_SECONDS.MAX)
    return `Maximum ${TIMEOUT_SECONDS.MAX} seconds`
  return null
}
