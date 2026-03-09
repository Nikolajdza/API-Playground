interface ResponseDisplayProps {
  response: {
    status?: number
    statusText?: string
    time?: number
    body?: string
  } | null
}

function ResponseDisplay({ response }: ResponseDisplayProps) {
  if (!response) return null
  return <section className="response-display">Response — coming soon</section>
}

export default ResponseDisplay
