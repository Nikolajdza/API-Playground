import RequestComposer from './components/RequestComposer'
import PipelineVisualization from './components/PipelineVisualization'
import ResponseDisplay from './components/ResponseDisplay'
import { useApiRequest } from './hooks/useApiRequest'
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut'
import { REQUEST_STAGE, KEYBOARD_KEY } from './constants'

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function App() {
  const { stage, response, error, countdownSeconds, send, cancel, reset } =
    useApiRequest()
  const isRequestActive =
    stage === REQUEST_STAGE.SENDING || stage === REQUEST_STAGE.WAITING

  useKeyboardShortcut(KEYBOARD_KEY.ESCAPE, cancel, isRequestActive)

  return (
    <div className="app">
      <header className="app-header">
        <h1>API Playground</h1>
      </header>
      <main className="app-main">
        <RequestComposer
          onSend={send}
          onCancel={cancel}
          onFormChange={reset}
          disabled={isRequestActive}
          showCancel={isRequestActive}
        />
        {countdownSeconds !== null && (
          <p className="countdown" aria-live="polite">
            Timeout in: {formatCountdown(countdownSeconds)}
          </p>
        )}
        <PipelineVisualization stage={stage} />
        {error && <p className="app-error">{error}</p>}
        <ResponseDisplay response={response} />
      </main>
    </div>
  )
}

export default App
