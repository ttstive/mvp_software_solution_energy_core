import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, Thermometer, TrendingUp, Shield, Activity, Clock } from 'lucide-react'

function pueLabel(pue) {
  if (pue < 1.3) return { text: 'Excelente', color: 'text-emerald-400' }
  if (pue < 1.5) return { text: 'Bom',       color: 'text-sky-400'     }
  if (pue < 1.8) return { text: 'Regular',   color: 'text-amber-400'   }
  return              { text: 'Crítico',    color: 'text-red-400'     }
}

function loadColor(pct) {
  if (pct < 70) return 'bg-emerald-500'
  if (pct < 85) return 'bg-amber-500'
  return              'bg-red-500'
}

function useLive(base, spreadPct = 0.03, intervalMs = 3000) {
  const [val, setVal] = useState(base)
  useEffect(() => {
    const id = setInterval(() => {
      const delta = (Math.random() - 0.5) * 2 * spreadPct * base
      setVal(Math.round((base + delta) * 10) / 10)
    }, intervalMs)
    return () => clearInterval(id)
  }, [base, spreadPct, intervalMs])
  return val
}

export default function KPICards({ simData }) {
  const { summary } = simData
  const liveLoad    = useLive(summary.currentLoad,  0.025)
  const liveTemp    = useLive(summary.avgTemp,       0.02)
  const livePUE     = useLive(summary.pue,           0.01)
  const pue         = pueLabel(livePUE)
  const loadPct     = Math.round((liveLoad / summary.totalPower) * 100)

  const cards = [
    {
      icon: <Zap size={18} />,
      label: 'Carga Atual',
      value: liveLoad.toLocaleString('pt-BR'),
      unit: 'kW',
      sub: (
        <div className="mt-2">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{loadPct}% utilizado</span>
            <span>{summary.totalPower.toLocaleString('pt-BR')} kW total</span>
          </div>
          <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ${loadColor(loadPct)}`}
              style={{ width: `${loadPct}%` }} />
          </div>
        </div>
      ),
      accent: 'border-sky-500/20',
    },
    {
      icon: <TrendingUp size={18} />,
      label: 'PUE',
      value: livePUE.toFixed(2),
      unit: '',
      sub: <span className={`text-xs font-medium mt-1 block ${pue.color}`}>{pue.text}</span>,
      accent: 'border-emerald-500/20',
    },
    {
      icon: <Activity size={18} />,
      label: 'Capacidade Disponível',
      value: Math.round(summary.totalPower - liveLoad).toLocaleString('pt-BR'),
      unit: 'kW',
      sub: <span className="text-xs text-gray-500 mt-1 block">
        {Math.round((summary.totalPower - liveLoad) / summary.totalPower * 100)}% livre
      </span>,
      accent: 'border-violet-500/20',
    },
    {
      icon: <Shield size={18} />,
      label: 'Redundância',
      value: summary.redundancy,
      unit: '',
      sub: <span className={`text-xs mt-1 block ${
        summary.redundancy === '2N' ? 'text-emerald-400' :
        summary.redundancy === 'N+1' ? 'text-sky-400' : 'text-amber-400'
      }`}>
        {summary.redundancy === '2N'  ? 'Tolerante a falhas'    :
         summary.redundancy === 'N+1' ? 'Redundância simples'    :
                                        'Sem redundância'}
      </span>,
      accent: 'border-amber-500/20',
    },
    {
      icon: <Thermometer size={18} />,
      label: 'Temperatura Média',
      value: liveTemp.toFixed(1),
      unit: '°C',
      sub: <span className={`text-xs mt-1 block ${liveTemp > 26 ? 'text-amber-400' : 'text-emerald-400'}`}>
        {liveTemp > 26 ? '▲ Acima do nominal' : '● Dentro do nominal'}
      </span>,
      accent: 'border-teal-500/20',
    },
    {
      icon: <Clock size={18} />,
      label: 'Uptime',
      value: summary.uptime.toFixed(2),
      unit: '%',
      sub: <span className="text-xs text-emerald-400 mt-1 block">
        {summary.racks} racks monitorados
      </span>,
      accent: 'border-sky-500/20',
    },
  ]

  return (
    <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
      {cards.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className={`ec-card p-4 border ${c.accent}`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">{c.icon}</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 status-pulse" />
          </div>
          <div className="text-xs text-gray-500 mb-1">{c.label}</div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold font-mono text-white leading-none">
              {c.value}
            </span>
            {c.unit && <span className="text-sm text-gray-400">{c.unit}</span>}
          </div>
          {c.sub}
        </motion.div>
      ))}
    </div>
  )
}
