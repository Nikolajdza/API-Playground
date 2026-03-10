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

  return (
    <section className="response-display" aria-label="Response">
      <div className="response-meta">
        <span className="response-status">
          {response.status} {response.statusText}
        </span>
        <span className="response-time">Completed in {response.time}ms</span>
      </div>
      <pre className="response-body">{response.body}</pre>
    </section>
  )
}

export default ResponseDisplay
