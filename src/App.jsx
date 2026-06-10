import { useState } from 'react'
import LandingPage from './components/Landing/LandingPage'
import WizardContainer from './components/Wizard/WizardContainer'
import GeneratingHub from './components/Transition/GeneratingHub'
import DashboardLayout from './components/Dashboard/DashboardLayout'
import { generateSimulatedData } from './utils/dataSimulator'

const defaultFormData = {
  dcName: '',
  location: '',
  tier: '3',
  area: '',
  totalPower: '',
  transformers:   { exists: false, qty: 0, brand: '' },
  generators:     { exists: false, qty: 0, brand: '' },
  ups:            { exists: false, qty: 0, brand: '', capacity: '' },
  batteries:      { exists: false, qty: 0, brand: '' },
  qgbt:           { exists: false, qty: 0, brand: '' },
  pdu:            { exists: false, qty: 0, brand: '' },
  busway:         { exists: false, qty: 0, brand: '' },
  chillers:       { exists: false, qty: 0, brand: '' },
  coolingTowers:  { exists: false, qty: 0, brand: '' },
  pumps:          { exists: false, qty: 0, brand: '' },
  crah:           { exists: false, qty: 0, brand: '' },
  crac:           { exists: false, qty: 0, brand: '' },
  inrow:          { exists: false, qty: 0, brand: '' },
  liquidCooling:  { exists: false, qty: 0, brand: '' },
  racks:          '',
  pduRacks:       '',
  fireSystem:     { exists: false, brand: '' },
  cctv:           { exists: false, qty: 0, brand: '' },
  accessControl:  { exists: false, brand: '' },
  bms:            { exists: false, brand: '' },
  dcim:           { exists: false, brand: '' },
  docs: {
    unifilar: false, memorial: false, selectivity: false, shortCircuit: false,
    hydraulic: false, hvacAsBuilt: false, plants: false,
    pmoc: false, maintenance: false, assets: false, capacity: false,
    dcimExport: false, bmsExport: false, energyHistory: false, alarmHistory: false,
  },
}

export default function App() {
  const [screen, setScreen]     = useState('landing')
  const [formData, setFormData] = useState(defaultFormData)
  const [simData, setSimData]   = useState(null)

  function handleWizardComplete(data) {
    setFormData(data)
    setScreen('generating')
    setTimeout(() => {
      setSimData(generateSimulatedData(data))
      setScreen('dashboard')
    }, 4400)
  }

  function handleReset() {
    setFormData(defaultFormData)
    setSimData(null)
    setScreen('landing')
  }

  return (
    <div className="min-h-screen bg-ec-bg font-sans">
      {screen === 'landing'    && <LandingPage onStart={() => setScreen('wizard')} />}
      {screen === 'wizard'     && (
        <WizardContainer
          formData={formData}
          setFormData={setFormData}
          onComplete={handleWizardComplete}
          onBack={() => setScreen('landing')}
        />
      )}
      {screen === 'generating' && <GeneratingHub formData={formData} />}
      {screen === 'dashboard'  && simData && (
        <DashboardLayout
          formData={formData}
          simData={simData}
          onReset={handleReset}
        />
      )}
    </div>
  )
}
