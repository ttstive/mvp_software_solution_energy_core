import { Building2, MapPin, Layers, Maximize2, ArrowRight } from 'lucide-react'

const TIERS = [
  { value: '1', label: 'Tier I',   desc: '99.671% — Sem redundância' },
  { value: '2', label: 'Tier II',  desc: '99.741% — Redundância parcial' },
  { value: '3', label: 'Tier III', desc: '99.982% — Manutenção concorrente' },
  { value: '4', label: 'Tier IV',  desc: '99.995% — Tolerante a falhas' },
]

export default function Step1Identity({ formData, updateFormData, onNext }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">Identificação do Datacenter</h2>
        <p className="text-sm text-gray-400">Informações básicas do seu ambiente.</p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="ec-label flex items-center gap-1.5">
            <Building2 size={12} /> Nome do Datacenter
          </label>
          <input
            type="text"
            placeholder="Ex: DC-SP-01, Matriz Paulista..."
            value={formData.dcName}
            onChange={e => updateFormData('dcName', e.target.value)}
            className="ec-input"
          />
        </div>

        <div>
          <label className="ec-label flex items-center gap-1.5">
            <MapPin size={12} /> Localização
          </label>
          <input
            type="text"
            placeholder="Cidade / Estado / País"
            value={formData.location}
            onChange={e => updateFormData('location', e.target.value)}
            className="ec-input"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="ec-label flex items-center gap-1.5">
              <Maximize2 size={12} /> Área do DC (m²)
            </label>
            <input
              type="number"
              placeholder="Ex: 250"
              value={formData.area}
              onChange={e => updateFormData('area', e.target.value)}
              className="ec-input"
            />
          </div>

          <div>
            <label className="ec-label flex items-center gap-1.5">
              <Layers size={12} /> Tier Pretendido
            </label>
            <select
              value={formData.tier}
              onChange={e => updateFormData('tier', e.target.value)}
              className="ec-select"
            >
              {TIERS.map(t => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tier info */}
        <div className="ec-card p-3 border border-sky-500/20 bg-sky-500/5">
          <div className="text-xs text-sky-400 font-semibold mb-0.5">
            {TIERS.find(t => t.value === formData.tier)?.label}
          </div>
          <div className="text-xs text-gray-400">
            {TIERS.find(t => t.value === formData.tier)?.desc}
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button onClick={onNext} className="ec-btn-primary">
          Próximo: Elétrico
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
