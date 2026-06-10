import { FileText, Zap, ArrowLeft } from 'lucide-react'

const SECTIONS = [
  {
    title: 'Elétrico',
    icon: <Zap size={13} />,
    color: 'sky',
    items: [
      { key: 'unifilar',     label: 'Diagrama Unifilar' },
      { key: 'memorial',     label: 'Memorial Descritivo' },
      { key: 'selectivity',  label: 'Estudos de Seletividade' },
      { key: 'shortCircuit', label: 'Estudos de Curto-Circuito' },
    ],
  },
  {
    title: 'Mecânico',
    icon: <FileText size={13} />,
    color: 'emerald',
    items: [
      { key: 'hydraulic',   label: 'Diagramas Hidráulicos' },
      { key: 'hvacAsBuilt', label: 'As Built HVAC' },
      { key: 'plants',      label: 'Plantas Arquitetônicas' },
    ],
  },
  {
    title: 'Operação',
    icon: <FileText size={13} />,
    color: 'violet',
    items: [
      { key: 'pmoc',        label: 'PMOC' },
      { key: 'maintenance', label: 'Plano de Manutenção' },
      { key: 'assets',      label: 'Inventário de Ativos' },
      { key: 'capacity',    label: 'Relatórios de Capacidade' },
    ],
  },
  {
    title: 'Monitoramento',
    icon: <FileText size={13} />,
    color: 'amber',
    items: [
      { key: 'dcimExport',    label: 'Exportação DCIM' },
      { key: 'bmsExport',     label: 'Exportação BMS' },
      { key: 'energyHistory', label: 'Histórico de Energia' },
      { key: 'alarmHistory',  label: 'Histórico de Alarmes' },
    ],
  },
]

const colorMap = {
  sky:     'border-sky-500/30 bg-sky-500/5 text-sky-400',
  emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
  violet:  'border-violet-500/30 bg-violet-500/5 text-violet-400',
  amber:   'border-amber-500/30 bg-amber-500/5 text-amber-400',
}

function countDocs(docs) {
  return Object.values(docs).filter(Boolean).length
}

export default function Step5Documentation({ formData, updateFormData, onNext, onBack, isLast }) {
  const docs = formData.docs

  function toggle(key) {
    updateFormData('docs', { ...docs, [key]: !docs[key] })
  }

  const total = SECTIONS.reduce((s, sec) => s + sec.items.length, 0)
  const have  = countDocs(docs)

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">Documentação Disponível</h2>
        <p className="text-sm text-gray-400">
          Marque os documentos que seu datacenter já possui.
          Isso nos ajuda a identificar gaps e priorizar integrações.
        </p>
      </div>

      <div className="space-y-4">
        {SECTIONS.map(sec => (
          <div key={sec.title}>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border mb-2 ${colorMap[sec.color]}`}>
              {sec.icon} {sec.title}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {sec.items.map(item => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggle(item.key)}
                  className={`text-left px-3 py-2 rounded-lg border text-sm transition-all ${
                    docs[item.key]
                      ? 'border-sky-500/40 bg-sky-500/10 text-sky-300'
                      : 'border-gray-700/60 bg-gray-800/20 text-gray-500 hover:border-gray-600'
                  }`}
                >
                  <span className="mr-2">{docs[item.key] ? '✓' : '○'}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Score */}
      <div className="mt-5 ec-card p-3 border border-gray-700">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-gray-400">Cobertura Documental</span>
          <span className="text-xs font-mono text-gray-300">
            {have}/{total} ({Math.round(have / total * 100)}%)
          </span>
        </div>
        <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-500 rounded-full transition-all duration-500"
            style={{ width: `${(have / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="ec-btn-secondary">
          <ArrowLeft size={16} /> Voltar
        </button>
        <button onClick={onNext} className="ec-btn-primary ec-glow">
          <Zap size={16} />
          Gerar Meu Hub de Monitoramento
        </button>
      </div>
    </div>
  )
}
