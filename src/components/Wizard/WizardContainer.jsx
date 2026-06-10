import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, ArrowLeft } from 'lucide-react'
import ProgressBar from './ProgressBar'
import Step1Identity      from './steps/Step1Identity'
import Step2Electrical    from './steps/Step2Electrical'
import Step3Mechanical    from './steps/Step3Mechanical'
import Step4IT            from './steps/Step4IT'
import Step5Documentation from './steps/Step5Documentation'

const STEPS = [Step1Identity, Step2Electrical, Step3Mechanical, Step4IT, Step5Documentation]

const variants = {
  enter:  (dir) => ({ x: dir > 0 ?  40 : -40, opacity: 0 }),
  center: ()    => ({ x: 0,                    opacity: 1 }),
  exit:   (dir) => ({ x: dir > 0 ? -40 :  40, opacity: 0 }),
}

export default function WizardContainer({ formData, setFormData, onComplete, onBack }) {
  const [step, setStep]     = useState(0)
  const [dir, setDir]       = useState(1)

  function updateFormData(key, value) {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  function next() {
    if (step < STEPS.length - 1) {
      setDir(1)
      setStep(s => s + 1)
    } else {
      onComplete(formData)
    }
  }

  function back() {
    if (step === 0) { onBack(); return }
    setDir(-1)
    setStep(s => s - 1)
  }

  const StepComponent = STEPS[step]

  return (
    <div className="min-h-screen ec-grid-bg flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-ec-border/50">
        <button
          onClick={back}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 transition-colors"
        >
          <ArrowLeft size={16} />
          {step === 0 ? 'Início' : 'Voltar'}
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-semibold text-sm text-gray-300">
            EnergyCore <span className="text-sky-400">Automation</span>
          </span>
        </div>
        <div className="text-xs text-gray-600">
          Passo {step + 1} de {STEPS.length}
        </div>
      </header>

      {/* Progress */}
      <div className="flex justify-center pt-8 pb-4 px-4">
        <ProgressBar current={step} />
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-start justify-center px-4 py-6 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              <StepComponent
                formData={formData}
                updateFormData={updateFormData}
                onNext={next}
                onBack={back}
                isLast={step === STEPS.length - 1}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
