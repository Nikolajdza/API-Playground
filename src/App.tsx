import RequestComposer from './components/RequestComposer'
import PipelineVisualization from './components/PipelineVisualization'
import ResponseDisplay from './components/ResponseDisplay'
import { useApiRequest } from './hooks/useApiRequest'

function App() {
  const { stage, response, send } = useApiRequest()

  return (
    <div className="app">
      <header className="app-header">
        <h1>API Playground</h1>
      </header>
      <main className="app-main">
        <RequestComposer
          onSend={send}
          disabled={stage === 'sending' || stage === 'waiting'}
        />
        <PipelineVisualization stage={stage} />
        <ResponseDisplay response={response} />
      </main>
    </div>
  )
}

export default App
