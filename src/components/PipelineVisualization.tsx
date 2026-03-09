import type { RequestStage } from '../types'

interface PipelineVisualizationProps {
  stage: RequestStage
}

function PipelineVisualization({ stage }: PipelineVisualizationProps) {
  return (
    <section className="pipeline" aria-label="Request pipeline">
      <p className="pipeline-stage">Stage: {stage}</p>
    </section>
  )
}

export default PipelineVisualization
