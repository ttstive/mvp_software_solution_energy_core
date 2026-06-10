import { Download, FileJson, FileText, Calendar } from 'lucide-react'
import { getSystemProtocols } from '../../utils/protocolMapper'
import { useState } from 'react'

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function downloadCSV(rows, filename) {
  const headers = ['Sistema', 'Quantidade', 'Fabricante', 'Categoria', 'Protocolos', 'Prioridade']
  const lines   = [
    headers.join(';'),
    ...rows.map(r => [
      r.label, r.qty, r.brand, r.category,
      r.protocols.join(' / '), r.priority,
    ].join(';')),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function ExportPanel({ formData, simData }) {
  const [scheduled, setScheduled] = useState(false)
  const assets = getSystemProtocols(formData)

  const summary = {
    datacenter: {
      nome: formData.dcName || 'Não informado',
      localizacao: formData.location || 'Não informado',
      tier: `Tier ${formData.tier}`,
      area: formData.area ? `${formData.area} m²` : 'Não informado',
    },
    capacidade: {
      potenciaTotal: `${simData.summary.totalPower} kW`,
      cargaAtual: `${simData.summary.currentLoad} kW`,
      pue: simData.summary.pue,
      redundancia: simData.summary.redundancy,
    },
    inventario: assets.map(a => ({
      sistema: a.label, quantidade: a.qty, fabricante: a.brand,
      categoria: a.category, protocolos: a.protocols, prioridade: a.priority,
    })),
    documentacao: formData.docs,
    geradoEm: new Date().toLocaleString('pt-BR'),
  }

  return (
    <div className="space-y-4">
      {/* Summary card */}
      <div className="ec-card p-5">
        <h3 className="text-sm font-semibold text-gray-200 mb-3">Resumo do Levantamento</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-gray-500 mb-1">Datacenter</div>
            <div className="text-gray-200 font-medium">{formData.dcName || '—'}</div>
            <div className="text-gray-400 text-xs mt-0.5">{formData.location || '—'} · Tier {formData.tier}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Capacidade</div>
            <div className="text-gray-200 font-mono">{simData.summary.totalPower} kW instalados</div>
            <div className="text-gray-400 text-xs mt-0.5">
              PUE {simData.summary.pue} · Redundância {simData.summary.redundancy}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Sistemas Mapeados</div>
            <div className="text-gray-200 font-mono">{assets.length} sistemas</div>
            <div className="text-gray-400 text-xs mt-0.5">
              {assets.filter(a => a.priority === 'crítica').length} críticos ·{' '}
              {assets.filter(a => a.priority === 'alta').length} alta prioridade
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Documentação</div>
            <div className="text-gray-200 font-mono">
              {Object.values(formData.docs).filter(Boolean).length} documentos
            </div>
            <div className="text-gray-400 text-xs mt-0.5">
              {Object.values(formData.docs).filter(Boolean).length === 0 ? 'Nenhum disponível' : 'Disponíveis para integração'}
            </div>
          </div>
        </div>
      </div>

      {/* Export actions */}
      <div className="ec-card p-5">
        <h3 className="text-sm font-semibold text-gray-200 mb-3">Exportar Dados</h3>
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={() => downloadJSON(summary, `energycore-${(formData.dcName || 'datacenter').toLowerCase().replace(/\s+/g, '-')}.json`)}
            className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-sky-500/40
                       hover:bg-sky-500/5 transition-all text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
              <FileJson size={16} className="text-sky-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-200">Exportar JSON</div>
              <div className="text-xs text-gray-500">Levantamento completo estruturado</div>
            </div>
            <Download size={14} className="text-gray-600 ml-auto" />
          </button>

          <button
            onClick={() => downloadCSV(assets, `inventario-${(formData.dcName || 'datacenter').toLowerCase().replace(/\s+/g, '-')}.csv`)}
            className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-emerald-500/40
                       hover:bg-emerald-500/5 transition-all text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <FileText size={16} className="text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-200">Exportar CSV</div>
              <div className="text-xs text-gray-500">Inventário de ativos com protocolos</div>
            </div>
            <Download size={14} className="text-gray-600 ml-auto" />
          </button>

          {!scheduled ? (
            <button
              onClick={() => setScheduled(true)}
              className="flex items-center gap-3 p-3 rounded-lg border border-violet-500/20 hover:border-violet-500/40
                         hover:bg-violet-500/5 transition-all text-left bg-violet-500/5"
            >
              <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                <Calendar size={16} className="text-violet-400" />
              </div>
              <div>
                <div className="text-sm font-medium text-violet-300">Agendar Demonstração Técnica</div>
                <div className="text-xs text-gray-500">Apresentação da plataforma completa ao seu time</div>
              </div>
            </button>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <Calendar size={16} className="text-emerald-400" />
              </div>
              <div>
                <div className="text-sm font-medium text-emerald-300">Solicitação registrada!</div>
                <div className="text-xs text-gray-500">Nossa equipe entrará em contato em até 24h.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
