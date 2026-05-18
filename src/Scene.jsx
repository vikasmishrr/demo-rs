import PeeloArFlow from './ui/peelo/PeeloArFlow'
import { AR_FLOW } from './flow/arFlowSteps'

export default function Scene({ arStep, onBackToSplash }) {
  return (
    <div className="peelo-scene">
      <PeeloArFlow initialStep={arStep} onBackToSplash={onBackToSplash} />
    </div>
  )
}
