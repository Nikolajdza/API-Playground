import { useState } from 'react'
import type { HttpMethod } from '../types'
import { HTTP_METHOD, TIMEOUT_SECONDS } from '../constants'
import Input from './ui/Input'
import Select from './ui/Select'
import Button from './ui/Button'
import { validateUrl, validateTimeout } from '../utils/validation'

const METHOD_OPTIONS: { value: HttpMethod; label: string }[] = [
  { value: HTTP_METHOD.GET, label: HTTP_METHOD.GET },
  { value: HTTP_METHOD.POST, label: HTTP_METHOD.POST },
  { value: HTTP_METHOD.PUT, label: HTTP_METHOD.PUT },
  { value: HTTP_METHOD.DELETE, label: HTTP_METHOD.DELETE },
]

interface RequestParams {
  url: string
  method: HttpMethod
  body: string
  timeoutSeconds: number
}

interface RequestComposerProps {
  onSend: (params: RequestParams) => void
  onCancel?: () => void
  onFormChange?: () => void
  disabled?: boolean
  showCancel?: boolean
}

function RequestComposer({
  onSend,
  onCancel,
  onFormChange,
  disabled,
  showCancel,
}: RequestComposerProps) {
  const [url, setUrl] = useState('')
  const [method, setMethod] = useState<HttpMethod>(HTTP_METHOD.GET)
  const [body, setBody] = useState('')
  const [timeoutSeconds, setTimeoutSeconds] = useState(
    String(TIMEOUT_SECONDS.DEFAULT)
  )
  const [urlError, setUrlError] = useState<string | null>(null)
  const [timeoutError, setTimeoutError] = useState<string | null>(null)

  const isBodyEnabled =
    method === HTTP_METHOD.POST || method === HTTP_METHOD.PUT

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const urlValidation = validateUrl(url)
    if (urlValidation) {
      setUrlError(urlValidation)
      return
    }
    const timeoutValidation = validateTimeout(timeoutSeconds)
    if (timeoutValidation) {
      setTimeoutError(timeoutValidation)
      return
    }
    setUrlError(null)
    setTimeoutError(null)
    onSend({
      url,
      method,
      body,
      timeoutSeconds: Number.parseInt(timeoutSeconds, 10),
    })
  }

  return (
    <section className="request-composer" aria-label="Request composer">
      <form onSubmit={handleSubmit}>
        <Input
          id="url"
          label="URL"
          type="url"
          value={url}
          disabled={disabled}
          onChange={(e) => {
            setUrl(e.target.value)
            onFormChange?.()
          }}
          onBlur={() => url && setUrlError(validateUrl(url))}
          placeholder="https://api.example.com/endpoint"
          error={urlError ?? undefined}
          required
        />

        <Select
          id="method"
          label="Method"
          options={METHOD_OPTIONS}
          value={method}
          disabled={disabled}
          onChange={(e) => {
            setMethod(e.target.value as HttpMethod)
            onFormChange?.()
          }}
        />

        <Input
          id="timeout"
          label="Timeout (seconds)"
          type="number"
          min={TIMEOUT_SECONDS.MIN}
          max={TIMEOUT_SECONDS.MAX}
          value={timeoutSeconds}
          disabled={disabled}
          onChange={(e) => {
            setTimeoutSeconds(e.target.value)
            onFormChange?.()
          }}
          onBlur={() =>
            timeoutSeconds && setTimeoutError(validateTimeout(timeoutSeconds))
          }
          error={timeoutError ?? undefined}
        />

        {isBodyEnabled && (
          <div className="input-wrapper">
            <label htmlFor="body" className="input-label">
              Request body
            </label>
            <textarea
              id="body"
              className="input textarea"
              value={body}
              disabled={disabled}
              onChange={(e) => {
                setBody(e.target.value)
                onFormChange?.()
              }}
              placeholder='{"key": "value"}'
              rows={6}
            />
          </div>
        )}

        <div className="request-composer-actions">
          <Button type="submit" disabled={disabled}>
            Send
          </Button>
          {showCancel && onCancel && (
            <Button type="button" variant="danger" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </section>
  )
}

export default RequestComposer
