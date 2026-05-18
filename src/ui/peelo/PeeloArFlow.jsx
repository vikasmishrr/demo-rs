import { useEffect, useState } from 'react'
import { AR_FLOW } from '../../flow/arFlowSteps'
import WorkWithRakhiForm from './WorkWithRakhiForm'
import FormSuccess from './FormSuccess'
import PeeloArScene from './PeeloArScene'
import './peelo-ar.css'

const LOADING_MS = 2200

export default function PeeloArFlow({ initialStep = AR_FLOW.LOADING, onBackToSplash }) {
  const [step, setStep] = useState(initialStep)
  const [sceneVisible, setSceneVisible] = useState(false)

  useEffect(() => {
    setStep(initialStep)
    if (initialStep === AR_FLOW.AR) {
      setSceneVisible(true)
    } else if (initialStep !== AR_FLOW.FORM && initialStep !== AR_FLOW.SUCCESS) {
      setSceneVisible(false)
    }
  }, [initialStep])

  useEffect(() => {
    if (step !== AR_FLOW.LOADING) return
    const t = setTimeout(() => {
      setStep(AR_FLOW.AR)
      setTimeout(() => setSceneVisible(true), 80)
    }, LOADING_MS)
    return () => clearTimeout(t)
  }, [step])

  if (step === AR_FLOW.FORM) {
    return (
      <WorkWithRakhiForm
        onBack={() => {
          if (!sceneVisible) onBackToSplash?.()
          else setStep(AR_FLOW.AR)
        }}
        onSubmit={() => setStep(AR_FLOW.SUCCESS)}
      />
    )
  }

  if (step === AR_FLOW.SUCCESS) {
    return (
      <FormSuccess
        onContinue={() => {
          setStep(AR_FLOW.AR)
          setSceneVisible(true)
        }}
      />
    )
  }

  return (
    <div className="peelo-ar-flow">
      {step === AR_FLOW.LOADING && (
        <div className="peelo-loading">
          <div className="peelo-loading__ring" aria-hidden />
          <p className="peelo-loading__text">Loading Peelo Peelo AR Experience</p>
        </div>
      )}

      <PeeloArScene
        visible={sceneVisible && step === AR_FLOW.AR}
        onOpenForm={() => setStep(AR_FLOW.FORM)}
      />
    </div>
  )
}
