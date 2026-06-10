import { Server, Shield, ArrowRight, ArrowLeft } from 'lucide-react'
import SystemToggle from '../SystemToggle'

export default function Step4IT({ formData, updateFormData, onNext, onBack }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">TI, Segurança e Monitoramento</h2>
        <p className="text-sm text-gray-400">
          Infraestrutura de TI, sistemas de segurança e plataformas existentes.
        </p>
      </div>

      {/* Racks */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <label className="ec-label flex items-center gap-1.5">
            <Server size={12} /> Quantidade de Racks
          </label>
          <input
            type="number"
            placeholder="Ex: 40"
            value={formData.racks}
            onChange={e => updateFormData('racks', e.target.value)}
            className="ec-input"
          />
        </div>
        <div>
          <label className="ec-label flex items-center gap-1.5">
            <Server size={12} /> Réguas PDU por Rack (média)
          </label>
          <input
            type="number"
            placeholder="Ex: 2"
            value={formData.pduRacks}
            onChange={e => updateFormData('pduRacks', e.target.value)}
            className="ec-input"
          />
        </div>
      </div>

      <div className="mb-3">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Segurança Física</p>
        <div className="space-y-2">
          <SystemToggle label="Sistema de Detecção e Combate a Incêndio" fieldKey="fireSystem"
            icon={<Shield size={15} />} formData={formData} updateFormData={updateFormData}
            showQty={false} />
          <SystemToggle label="CFTV / Câmeras de Segurança" fieldKey="cctv"
            icon={<Shield size={15} />} formData={formData} updateFormData={updateFormData} />
          <SystemToggle label="Controle de Acesso" fieldKey="accessControl"
            icon={<Shield size={15} />} formData={formData} updateFormData={updateFormData}
            showQty={false} />
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Plataformas de Monitoramento</p>
        <div className="space-y-2">
          <SystemToggle label="BMS (Building Management System)" fieldKey="bms"
            icon={<Server size={15} />} formData={formData} updateFormData={updateFormData}
            showQty={false} />
          <SystemToggle label="DCIM (Data Center Infrastructure Management)" fieldKey="dcim"
            icon={<Server size={15} />} formData={formData} updateFormData={updateFormData}
            showQty={false} />
        </div>
      </div>

      {(formData.bms?.exists || formData.dcim?.exists) && (
        <div className="mt-4 ec-card p-3 border border-amber-500/20 bg-amber-500/5">
          <div className="text-xs text-amber-400 font-semibold mb-0.5">
            Integração com Sistemas Existentes
          </div>
          <div className="text-xs text-gray-400">
            O EnergyCore pode integrar via BACnet/API com seu{' '}
            {[formData.bms?.exists && 'BMS', formData.dcim?.exists && 'DCIM']
              .filter(Boolean).join(' e ')}, centralizando todos os dados em um único hub.
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="ec-btn-secondary">
          <ArrowLeft size={16} /> Voltar
        </button>
        <button onClick={onNext} className="ec-btn-primary">
          Próximo: Documentação <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
