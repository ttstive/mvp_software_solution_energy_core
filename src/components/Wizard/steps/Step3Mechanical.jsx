import { Thermometer, ArrowRight, ArrowLeft } from 'lucide-react'
import SystemToggle from '../SystemToggle'

export default function Step3Mechanical({ formData, updateFormData, onNext, onBack }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">Infraestrutura Mecânica</h2>
        <p className="text-sm text-gray-400">
          Sistemas de resfriamento e climatização presentes no datacenter.
        </p>
      </div>

      <div className="space-y-2">
        <SystemToggle label="Chillers" fieldKey="chillers"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="Torres de Resfriamento" fieldKey="coolingTowers"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="Bombas de Circulação" fieldKey="pumps"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="CRAH (Computer Room Air Handler)" fieldKey="crah"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="CRAC (Computer Room Air Conditioner)" fieldKey="crac"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="InRow (Resfriamento em Fileira)" fieldKey="inrow"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
        <SystemToggle label="Liquid Cooling (Resfriamento a Líquido)" fieldKey="liquidCooling"
          icon={<Thermometer size={15} />} formData={formData} updateFormData={updateFormData} />
      </div>

      {/* PUE preview */}
      {(formData.chillers?.exists || formData.inrow?.exists || formData.liquidCooling?.exists) && (
        <div className="mt-4 ec-card p-3 border border-emerald-500/20 bg-emerald-500/5">
          <div className="text-xs text-emerald-400 font-semibold mb-0.5">
            Perfil de Eficiência Detectado
          </div>
          <div className="text-xs text-gray-400">
            Com os sistemas selecionados, o PUE estimado do seu datacenter ficará entre{' '}
            <strong className="text-emerald-300">
              {formData.liquidCooling?.exists ? '1.18 – 1.35' :
               formData.inrow?.exists         ? '1.25 – 1.45' :
                                                '1.40 – 1.60'}
            </strong>.
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="ec-btn-secondary">
          <ArrowLeft size={16} /> Voltar
        </button>
        <button onClick={onNext} className="ec-btn-primary">
          Próximo: TI & Segurança <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
