import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Zap, Server, Thermometer, Shield, BarChart3, Network,
  List, Bell, Download, RefreshCw, ChevronRight,
} from 'lucide-react'
import KPICards      from './KPICards'
import TopologyMap   from './TopologyMap'
import EnergyChart   from './EnergyChart'
import AssetInventory from './AssetInventory'
import AlarmPanel    from './AlarmPanel'
import ExportPanel   from '../Export/ExportPanel'

const TABS = [
  { id: 'overview',   label: 'Visão Geral', icon: <BarChart3  size={15} /> },
  { id: 'topology',   label: 'Topologia',   icon: <Network    size={15} /> },
  { id: 'inventory',  label: 'Inventário',  icon: <List       size={15} /> },
  { id: 'alarms',     label: 'Alarmes',     icon: <Bell       size={15} /> },
  { id: 'export',     label: 'Exportar',    icon: <Download   size={15} /> },
]

const SYSTEM_GROUPS = [
  {
    label: 'Elétrico', color: 'text-sky-400',
    keys: ['transformers', 'generators', 'ups', 'batteries', 'qgbt', 'pdu', 'busway'],
    labels: {
      transformers: 'Transformadores', generators: 'Geradores', ups: 'UPS',
      batteries: 'Baterias', qgbt: 'QGBT', pdu: 'PDU', busway: 'Busway',
    },
  },
  {
    label: 'Mecânico', color: 'text-emerald-400',
    keys: ['chillers', 'coolingTowers', 'pumps', 'crah', 'crac', 'inrow', 'liquidCooling'],
    labels: {
      chillers: 'Chillers', coolingTowers: 'Torres', pumps: 'Bombas',
      crah: 'CRAH', crac: 'CRAC', inrow: 'InRow', liquidCooling: 'Liquid Cool',
    },
  },
  {
    label: 'Segurança', color: 'text-amber-400',
    keys: ['fireSystem', 'cctv', 'accessControl'],
    labels: { fireSystem: 'Incêndio', cctv: 'CFTV', accessControl: 'Acesso' },
  },
  {
    label: 'Monitoramento', color: 'text-violet-400',
    keys: ['bms', 'dcim'],
    labels: { bms: 'BMS', dcim: 'DCIM' },
  },
]

function Sidebar({ formData, simData, onReset }) {
  const [clock, setClock] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <aside className="w-56 shrink-0 bg-ec-surface border-r border-ec-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-ec-border">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <div>
            <div className="text-xs font-bold text-white leading-none">EnergyCore</div>
            <div className="text-xs text-sky-400 leading-none">Automation</div>
          </div>
        </div>
      </div>

      {/* DC info */}
      <div className="px-4 py-3 border-b border-ec-border/60">
        <div className="text-xs font-semibold text-gray-200 truncate">
          {formData.dcName || 'Datacenter'}
        </div>
        <div className="text-xs text-gray-500 mt-0.5 truncate">
          {formData.location || '—'}
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-pulse" />
          <span className="text-xs text-emerald-400 font-mono">
            {clock.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>

      {/* System tree */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {SYSTEM_GROUPS.map(group => {
          const active = group.keys.filter(k => formData[k]?.exists)
          if (active.length === 0) return null
          return (
            <div key={group.label}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${group.color}`}>
                {group.label}
              </div>
              <div className="space-y-0.5">
                {active.map(k => (
                  <div key={k} className="flex items-center justify-between px-2 py-1 rounded text-xs
                                          text-gray-400 hover:bg-gray-800/60 cursor-default">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-pulse shrink-0" />
                      {group.labels[k]}
                    </div>
                    {formData[k]?.qty > 1 && (
                      <span className="text-gray-600 font-mono">{formData[k].qty}x</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom */}
      <div className="px-4 py-3 border-t border-ec-border">
        <div className="text-xs text-gray-600 mb-1 font-mono">
          Tier {formData.tier} · {simData.summary.racks} racks
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-400 transition-colors"
        >
          <RefreshCw size={11} /> Nova Análise
        </button>
      </div>
    </aside>
  )
}

export default function DashboardLayout({ formData, simData, onReset }) {
  const [tab, setTab] = useState('overview')
  const critCount = simData.alarms.filter(a => a.severity === 'critical').length

  return (
    <div className="flex min-h-screen">
      <Sidebar formData={formData} simData={simData} onReset={onReset} />

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 bg-ec-surface border-b border-ec-border flex items-center
                           justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Dashboard</span>
            <ChevronRight size={14} className="text-gray-600" />
            <span className="text-gray-200 font-medium">
              {TABS.find(t => t.id === tab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {critCount > 0 && (
              <button
                onClick={() => setTab('alarms')}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-500/10
                           border border-red-500/20 text-xs text-red-400 hover:bg-red-500/20 transition-colors"
              >
                <Bell size={12} />
                {critCount} crítico{critCount > 1 ? 's' : ''}
              </button>
            )}
            <div className="text-xs text-gray-600 font-mono">
              Atualizado · ao vivo
            </div>
          </div>
        </header>

        {/* Tab nav */}
        <nav className="flex gap-1 px-6 pt-4 pb-0 border-b border-ec-border/50">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-t-lg
                          border-b-2 transition-all -mb-px ${
                tab === t.id
                  ? 'border-sky-500 text-sky-400 bg-sky-500/5'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {t.icon}
              {t.label}
              {t.id === 'alarms' && critCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-red-500 text-white text-xs
                                 flex items-center justify-center font-bold">
                  {critCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Tab content */}
        <main className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {tab === 'overview' && (
              <div className="space-y-5">
                <KPICards simData={simData} />
                <EnergyChart simData={simData} />
              </div>
            )}

            {tab === 'topology' && (
              <TopologyMap formData={formData} />
            )}

            {tab === 'inventory' && (
              <AssetInventory formData={formData} />
            )}

            {tab === 'alarms' && (
              <AlarmPanel simData={simData} />
            )}

            {tab === 'export' && (
              <ExportPanel formData={formData} simData={simData} />
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
