export function validateUrl(url: string): string | null {
  if (!url.trim()) return 'URL is required'
  try {
    new URL(url)
    return null
  } catch {
    return 'Invalid URL format'
  }
}
