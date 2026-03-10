import RequestComposer from './components/RequestComposer'
import PipelineVisualization from './components/PipelineVisualization'
import ResponseDisplay from './components/ResponseDisplay'
import { useApiRequest } from './hooks/useApiRequest'
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut'
import { REQUEST_STAGE, KEYBOARD_KEY } from './constants'

function App() {
  const { stage, response, error, send, cancel } = useApiRequest()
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
          disabled={isRequestActive}
          showCancel={isRequestActive}
        />
        <PipelineVisualization stage={stage} />
        {error && <p className="app-error">{error}</p>}
        <ResponseDisplay response={response} />
      </main>
    </div>
  )
}

export default App
