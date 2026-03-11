import type { RequestStage } from '../types'
import { REQUEST_STAGE } from '../constants'

const PIPELINE_STAGES: RequestStage[] = [
  REQUEST_STAGE.IDLE,
  REQUEST_STAGE.SENDING,
  REQUEST_STAGE.WAITING,
  REQUEST_STAGE.SUCCESS,
  REQUEST_STAGE.ERROR,
]

interface PipelineVisualizationProps {
  stage: RequestStage
}

function PipelineVisualization({ stage }: PipelineVisualizationProps) {
  return (
    <section className="pipeline" aria-label="Request pipeline">
      <div className="pipeline-stages" role="list">
        {PIPELINE_STAGES.map((s) => {
          const isActive = stage === s
          const isSending = s === REQUEST_STAGE.SENDING && isActive
          const isWaiting = s === REQUEST_STAGE.WAITING && isActive

          return (
            <div
              key={s}
              role="listitem"
              className={`pipeline-stage pipeline-stage--${s} ${
                isActive ? 'pipeline-stage--active' : ''
              } ${isSending ? 'pipeline-stage--spinner' : ''} ${
                isWaiting ? 'pipeline-stage--pulse' : ''
              }`}
            >
              <span className="pipeline-stage-label">{s}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default PipelineVisualization
