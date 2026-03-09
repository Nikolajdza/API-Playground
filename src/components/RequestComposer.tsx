import { useState } from 'react'
import type { HttpMethod } from '../types'
import Input from './ui/Input'
import Select from './ui/Select'
import Button from './ui/Button'
import { validateUrl } from '../utils/validation'

const METHOD_OPTIONS: { value: HttpMethod; label: string }[] = [
  { value: 'GET', label: 'GET' },
  { value: 'POST', label: 'POST' },
  { value: 'PUT', label: 'PUT' },
  { value: 'DELETE', label: 'DELETE' },
]

interface RequestParams {
  url: string
  method: HttpMethod
  body: string
}

interface RequestComposerProps {
  onSend: (params: RequestParams) => void
  disabled?: boolean
}

function RequestComposer({ onSend, disabled }: RequestComposerProps) {
  const [url, setUrl] = useState('')
  const [method, setMethod] = useState<HttpMethod>('GET')
  const [body, setBody] = useState('')
  const [urlError, setUrlError] = useState<string | null>(null)

  const isBodyEnabled = method === 'POST' || method === 'PUT'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const error = validateUrl(url)
    if (error) {
      setUrlError(error)
      return
    }
    setUrlError(null)
    onSend({ url, method, body })
  }

  return (
    <section className="request-composer" aria-label="Request composer">
      <form onSubmit={handleSubmit}>
        <Input
          id="url"
          label="URL"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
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
          onChange={(e) => setMethod(e.target.value as HttpMethod)}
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
              onChange={(e) => setBody(e.target.value)}
              placeholder='{"key": "value"}'
              rows={6}
            />
          </div>
        )}

        <Button type="submit" disabled={disabled}>
          Send
        </Button>
      </form>
    </section>
  )
}

export default RequestComposer
