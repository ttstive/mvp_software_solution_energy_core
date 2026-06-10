import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { useState } from 'react'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="ec-card px-3 py-2 text-xs border border-gray-700">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: <span className="font-mono font-semibold">{p.value}</span>
          {p.dataKey === 'carga' || p.dataKey === 'capacidade' ? ' kW' : ''}
          {p.dataKey === 'insuflamento' || p.dataKey === 'retorno' ? ' °C' : ''}
          {p.dataKey === 'carga' && p.name === 'UPS Carga' ? '%' : ''}
        </p>
      ))}
    </div>
  )
}

const TABS = ['Energia (kW)', 'Temperatura (°C)', 'Carga UPS (%)']

export default function EnergyChart({ simData }) {
  const [tab, setTab] = useState(0)
  const { energyData, tempData, upsData } = simData.charts

  return (
    <div className="ec-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-200">Tendências — Últimos 30 dias</h3>
        <div className="flex gap-1">
          {TABS.map((t, i) => (
            <button
              key={t}
              onClick={() => setTab(i)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                tab === i
                  ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          {tab === 0 ? (
            <AreaChart data={energyData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradCarga" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#0ea5e9" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}    />
                </linearGradient>
                <linearGradient id="gradCap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#374151" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#374151" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
                interval={4} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} width={40} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
              <Area type="monotone" dataKey="capacidade" name="Capacidade" stroke="#374151"
                fill="url(#gradCap)" strokeWidth={1.5} strokeDasharray="4 2" dot={false} />
              <Area type="monotone" dataKey="carga" name="Carga" stroke="#0ea5e9"
                fill="url(#gradCarga)" strokeWidth={2} dot={false} />
            </AreaChart>
          ) : tab === 1 ? (
            <LineChart data={tempData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
                interval={4} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} width={40} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
              <Line type="monotone" dataKey="insuflamento" name="Insuflamento"
                stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="retorno" name="Retorno"
                stroke="#f59e0b" strokeWidth={2} dot={false} />
            </LineChart>
          ) : (
            <AreaChart data={upsData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradUPS" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
                interval={4} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} width={40} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
              <Area type="monotone" dataKey="carga" name="UPS Carga %" stroke="#8b5cf6"
                fill="url(#gradUPS)" strokeWidth={2} dot={false} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
