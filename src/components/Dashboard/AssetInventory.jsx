import { useState } from 'react'
import { getSystemProtocols } from '../../utils/protocolMapper'
import { Search } from 'lucide-react'

const priorityStyle = {
  'crítica': 'bg-red-500/10 text-red-400 border-red-500/20',
  'alta':    'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'média':   'bg-sky-500/10 text-sky-400 border-sky-500/20',
}

const categoryStyle = {
  'Elétrico':      'bg-sky-500/10 text-sky-300',
  'Mecânico':      'bg-emerald-500/10 text-emerald-300',
  'Segurança':     'bg-orange-500/10 text-orange-300',
  'Monitoramento': 'bg-violet-500/10 text-violet-300',
}

const protocolColor = {
  'SNMP v2c': 'bg-blue-500/15 text-blue-300',
  'SNMP v3':  'bg-blue-500/15 text-blue-300',
  'Modbus TCP': 'bg-emerald-500/15 text-emerald-300',
  'Modbus RTU': 'bg-emerald-500/15 text-emerald-300',
  'BACnet IP':  'bg-violet-500/15 text-violet-300',
  'BACnet MSTP': 'bg-violet-500/15 text-violet-300',
}

export default function AssetInventory({ formData }) {
  const [search, setSearch] = useState('')
  const assets = getSystemProtocols(formData)

  const filtered = assets.filter(a =>
    a.label.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase()) ||
    a.protocols.some(p => p.toLowerCase().includes(search.toLowerCase()))
  )

  if (assets.length === 0) {
    return (
      <div className="ec-card p-8 text-center text-gray-500 text-sm">
        Nenhum sistema declarado. Volte ao diagnóstico e ative os sistemas presentes.
      </div>
    )
  }

  return (
    <div className="ec-card overflow-hidden">
      <div className="p-4 border-b border-ec-border flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-gray-200">Inventário de Ativos</h3>
          <p className="text-xs text-gray-500 mt-0.5">{assets.length} sistemas · protocolos de coleta mapeados automaticamente</p>
        </div>
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-7 pr-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg
                       text-xs text-gray-100 placeholder-gray-600
                       focus:border-sky-500 focus:outline-none w-36"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ec-border">
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Sistema</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Fabricante</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Protocolos</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Prioridade</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filtered.map((a, i) => (
              <tr key={a.key} className="hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-200">{a.label}</td>
                <td className="px-4 py-3 font-mono text-gray-300">{a.qty}</td>
                <td className="px-4 py-3 text-gray-400">{a.brand}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryStyle[a.category] || ''}`}>
                    {a.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {a.protocols.map(p => (
                      <span key={p} className={`px-1.5 py-0.5 rounded text-xs font-mono ${
                        protocolColor[p] || 'bg-gray-700 text-gray-400'
                      }`}>
                        {p}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded border text-xs font-medium ${priorityStyle[a.priority] || ''}`}>
                    {a.priority}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 status-pulse" />
                    <span className="text-xs text-emerald-400">Online</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
