import { formatResponseBody } from '../utils/formatters'

interface ResponseDisplayProps {
  response: {
    status: number
    statusText: string
    time: number
    body: string
  } | null
}

function ResponseDisplay({ response }: ResponseDisplayProps) {
  if (!response) return null

  const formattedBody = formatResponseBody(response.body)

  return (
    <section className="response-display" aria-label="Response">
      <div className="response-meta">
        <span className="response-status">
          {response.status} {response.statusText}
        </span>
        <span className="response-time">Completed in {response.time}ms</span>
      </div>
      <pre className="response-body">{formattedBody}</pre>
    </section>
  )
}

export default ResponseDisplay
