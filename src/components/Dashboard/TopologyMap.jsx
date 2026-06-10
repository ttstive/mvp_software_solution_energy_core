import { motion } from 'framer-motion'

const W = 860
const H = 520

/* Node definitions with fixed positions */
const NODE_DEFS = {
  grid:         { x: 430, y: 40,  label: 'Concessionária', emoji: '⚡', col: '#fbbf24', always: true },
  transformers: { x: 220, y: 125, label: 'Transformadores', emoji: '🔌', col: '#0ea5e9'              },
  generators:   { x: 430, y: 125, label: 'Geradores',       emoji: '⚙️', col: '#0ea5e9'              },
  qgbt:         { x: 220, y: 215, label: 'QGBT',            emoji: '📦', col: '#0ea5e9'              },
  ups:          { x: 220, y: 305, label: 'UPS',             emoji: '🔋', col: '#0ea5e9'              },
  busway:       { x: 430, y: 305, label: 'Busway',          emoji: '⚡', col: '#0ea5e9'              },
  batteries:    { x: 70,  y: 305, label: 'Baterias',        emoji: '🔋', col: '#8b5cf6'              },
  pdu:          { x: 325, y: 395, label: 'PDU',             emoji: '🔌', col: '#0ea5e9'              },
  racks:        { x: 325, y: 475, label: 'Racks / TI',      emoji: '🖥️', col: '#a78bfa', always: true },

  chillers:      { x: 620, y: 125, label: 'Chillers',     emoji: '❄️', col: '#10b981' },
  coolingTowers: { x: 780, y: 215, label: 'Torres',       emoji: '🌊', col: '#10b981' },
  pumps:         { x: 620, y: 215, label: 'Bombas',       emoji: '💧', col: '#10b981' },
  crah:          { x: 620, y: 305, label: 'CRAH',         emoji: '🌡️', col: '#10b981' },
  crac:          { x: 780, y: 305, label: 'CRAC',         emoji: '🌡️', col: '#10b981' },
  inrow:         { x: 620, y: 395, label: 'InRow',        emoji: '🌡️', col: '#10b981' },
  liquidCooling: { x: 780, y: 395, label: 'Liquid Cool',  emoji: '💧', col: '#10b981' },

  fireSystem:    { x: 70,  y: 125, label: 'Incêndio',     emoji: '🔥', col: '#ef4444' },
  cctv:          { x: 70,  y: 215, label: 'CFTV',         emoji: '📷', col: '#f59e0b' },
  accessControl: { x: 70,  y: 395, label: 'Acesso',       emoji: '🔐', col: '#f59e0b' },
  bms:           { x: 70,  y: 475, label: 'BMS',          emoji: '📊', col: '#8b5cf6' },
  dcim:          { x: 220, y: 475, label: 'DCIM',         emoji: '💻', col: '#8b5cf6' },
}

/* Connection definitions: [from, to] */
const EDGES = [
  ['grid', 'transformers'],
  ['grid', 'generators'],
  ['transformers', 'qgbt'],
  ['generators', 'qgbt'],
  ['qgbt', 'ups'],
  ['ups', 'batteries'],
  ['ups', 'busway'],
  ['ups', 'pdu'],
  ['busway', 'pdu'],
  ['pdu', 'racks'],
  ['chillers', 'pumps'],
  ['pumps', 'coolingTowers'],
  ['pumps', 'crah'],
  ['crah', 'inrow'],
  ['crah', 'racks'],
  ['crac', 'racks'],
  ['inrow', 'racks'],
  ['liquidCooling', 'racks'],
  ['bms', 'dcim'],
]

function Node({ def, qty, active }) {
  if (!active) return null
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'backOut' }}
    >
      {/* Glow */}
      <circle cx={def.x} cy={def.y} r={28}
        fill={def.col} fillOpacity={0.07} />

      {/* Background circle */}
      <circle cx={def.x} cy={def.y} r={22}
        fill="#1f2937" stroke={def.col} strokeWidth={1.5} strokeOpacity={0.6} />

      {/* Emoji label (via foreignObject for emoji support) */}
      <text x={def.x} y={def.y + 5} textAnchor="middle" fontSize={16} dominantBaseline="middle">
        {def.emoji}
      </text>

      {/* Status dot */}
      <circle cx={def.x + 16} cy={def.y - 16} r={4}
        fill="#10b981" />

      {/* Label */}
      <text x={def.x} y={def.y + 34} textAnchor="middle"
        fontSize={9} fill="#9ca3af" fontFamily="Inter, sans-serif">
        {def.label}
      </text>

      {/* Qty badge */}
      {qty > 1 && (
        <>
          <circle cx={def.x - 14} cy={def.y - 16} r={8} fill={def.col} fillOpacity={0.9} />
          <text x={def.x - 14} y={def.y - 13} textAnchor="middle"
            fontSize={9} fill="white" fontWeight="bold" fontFamily="Inter, sans-serif">
            {qty}
          </text>
        </>
      )}
    </motion.g>
  )
}

function Edge({ from, to, nodes, active }) {
  const a = nodes[from]
  const b = nodes[to]
  if (!a || !b) return null

  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2

  return (
    <motion.path
      d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
      fill="none"
      stroke={active ? '#0ea5e9' : '#374151'}
      strokeWidth={active ? 1.5 : 1}
      strokeOpacity={active ? 0.5 : 0.3}
      className={active ? 'topology-line' : ''}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    />
  )
}

export default function TopologyMap({ formData }) {
  /* Build active nodes map */
  const activeNodes = {}
  Object.entries(NODE_DEFS).forEach(([key, def]) => {
    const active = def.always || formData[key]?.exists
    if (active) {
      activeNodes[key] = def
    }
  })

  /* Racks is always shown based on rack count */
  if (parseInt(formData.racks) > 0 || !formData.racks) {
    activeNodes['racks'] = NODE_DEFS['racks']
  }

  const activeEdges = EDGES.filter(([from, to]) => activeNodes[from] && activeNodes[to])

  return (
    <div className="ec-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-200">Topologia do Datacenter</h3>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-3 h-px bg-sky-500 inline-block" /> Elétrico
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Mecânico
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-violet-400 inline-block" /> TI
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ minWidth: 500, maxHeight: 400 }}
          className="block"
        >
          {/* Background grid */}
          <defs>
            <pattern id="topo-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1f2937" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#topo-grid)" />

          {/* Edges */}
          {activeEdges.map(([from, to]) => (
            <Edge
              key={`${from}-${to}`}
              from={from} to={to}
              nodes={activeNodes}
              active={true}
            />
          ))}

          {/* Nodes */}
          {Object.entries(NODE_DEFS).map(([key, def]) => (
            <Node
              key={key}
              def={def}
              qty={formData[key]?.qty || 0}
              active={!!activeNodes[key]}
            />
          ))}

          {/* Section labels */}
          <text x={150} y={16} textAnchor="middle" fontSize={9}
            fill="#374151" fontFamily="Inter" letterSpacing="2">ELÉTRICO</text>
          <text x={700} y={16} textAnchor="middle" fontSize={9}
            fill="#374151" fontFamily="Inter" letterSpacing="2">MECÂNICO</text>
          <text x={70} y={16} textAnchor="middle" fontSize={9}
            fill="#374151" fontFamily="Inter" letterSpacing="2">SEGURANÇA</text>
        </svg>
      </div>
    </div>
  )
}
