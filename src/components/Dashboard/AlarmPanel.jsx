import { useState } from 'react'
import { Bell, CheckCheck } from 'lucide-react'

const sevStyle = {
  critical: { bar: 'bg-red-500',    badge: 'bg-red-500/10 text-red-400 border-red-500/20',    dot: 'bg-red-500'    },
  warning:  { bar: 'bg-amber-500',  badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20', dot: 'bg-amber-500' },
  info:     { bar: 'bg-sky-500',    badge: 'bg-sky-500/10 text-sky-400 border-sky-500/20',     dot: 'bg-sky-500'    },
}

const sevLabel = {
  critical: 'Crítico',
  warning:  'Alerta',
  info:     'Informação',
}

export default function AlarmPanel({ simData }) {
  const [acked, setAcked] = useState(
    new Set(simData.alarms.filter(a => a.acknowledged).map(a => a.id))
  )

  const alarms     = simData.alarms
  const active     = alarms.filter(a => !acked.has(a.id))
  const critCount  = active.filter(a => a.severity === 'critical').length
  const warnCount  = active.filter(a => a.severity === 'warning').length

  return (
    <div className="ec-card overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-ec-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell size={16} className={critCount > 0 ? 'text-red-400' : 'text-gray-400'} />
          <div>
            <h3 className="text-sm font-semibold text-gray-200">Painel de Alarmes</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {critCount > 0 ? `${critCount} crítico${critCount > 1 ? 's' : ''}` : ''}
              {warnCount > 0 ? ` · ${warnCount} alerta${warnCount > 1 ? 's' : ''}` : ''}
              {critCount === 0 && warnCount === 0 ? 'Sem ocorrências ativas' : ''}
            </p>
          </div>
        </div>
        {active.length > 0 && (
          <button
            onClick={() => setAcked(new Set(alarms.map(a => a.id)))}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            <CheckCheck size={13} /> Reconhecer todos
          </button>
        )}
      </div>

      {/* Alarm list */}
      <div className="divide-y divide-gray-800/70">
        {alarms.length === 0 && (
          <div className="p-6 text-center text-sm text-gray-500">
            Nenhuma ocorrência registrada.
          </div>
        )}
        {alarms.map(a => {
          const s    = sevStyle[a.severity]
          const isAck = acked.has(a.id)
          return (
            <div
              key={a.id}
              className={`flex items-start gap-3 px-4 py-3 transition-opacity ${
                isAck ? 'opacity-40' : ''
              }`}
            >
              {/* Severity bar */}
              <div className={`w-0.5 self-stretch rounded-full shrink-0 ${s.bar}`} />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <span className={`px-1.5 py-0.5 rounded border text-xs font-medium ${s.badge}`}>
                    {sevLabel[a.severity]}
                  </span>
                  <span className="text-xs font-medium text-gray-300">{a.system}</span>
                  <span className="text-xs text-gray-600 ml-auto font-mono">
                    {a.date} {a.time}
                  </span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{a.message}</p>
              </div>

              {/* Acknowledge button */}
              {!isAck && (
                <button
                  onClick={() => setAcked(prev => new Set([...prev, a.id]))}
                  className="shrink-0 text-xs text-gray-600 hover:text-sky-400 transition-colors mt-0.5"
                  title="Reconhecer"
                >
                  <CheckCheck size={14} />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
