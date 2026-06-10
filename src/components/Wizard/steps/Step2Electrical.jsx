import { Zap, ArrowRight, ArrowLeft } from 'lucide-react'
import SystemToggle from '../SystemToggle'

export default function Step2Electrical({ formData, updateFormData, onNext, onBack }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">Infraestrutura Elétrica</h2>
        <p className="text-sm text-gray-400">
          Ative os sistemas presentes e informe quantidade e fabricante.
        </p>
      </div>

      {/* Potência total */}
      <div className="mb-5">
        <label className="ec-label flex items-center gap-1.5">
          <Zap size={12} /> Potência Total Instalada (kW)
        </label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            placeholder="Ex: 500"
            value={formData.totalPower}
            onChange={e => updateFormData('totalPower', e.target.value)}
            className="ec-input"
          />
          <span className="text-sm text-gray-500 whitespace-nowrap">kW</span>
        </div>
        {formData.totalPower && (
          <p className="text-xs text-gray-500 mt-1">
            ≈ {Math.round(parseFloat(formData.totalPower) * 1.35)} kVA estimado (FP 0.92)
          </p>
        )}
      </div>

      <div className="space-y-2">
        <SystemToggle label="Transformadores" fieldKey="transformers"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="Geradores / Grupos Geradores" fieldKey="generators"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="UPS / Nobreak" fieldKey="ups"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="Banco de Baterias" fieldKey="batteries"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="QGBT (Quadro Geral de Baixa Tensão)" fieldKey="qgbt"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="PDU (Power Distribution Unit)" fieldKey="pdu"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="Busway (Barramento Blindado)" fieldKey="busway"
          icon={<Zap size={15} />} formData={formData} updateFormData={updateFormData} />
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="ec-btn-secondary">
          <ArrowLeft size={16} /> Voltar
        </button>
        <button onClick={onNext} className="ec-btn-primary">
          Próximo: Mecânico <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
