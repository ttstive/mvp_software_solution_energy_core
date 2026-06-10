import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap } from 'lucide-react'

const MESSAGES = [
  { pct: 0,   text: 'Mapeando infraestrutura elétrica...'               },
  { pct: 22,  text: 'Identificando protocolos SNMP · Modbus · BACnet...' },
  { pct: 44,  text: 'Construindo topologia do datacenter...'             },
  { pct: 64,  text: 'Calculando PUE e indicadores de eficiência...'      },
  { pct: 82,  text: 'Configurando regras de alarme e thresholds...'      },
  { pct: 96,  text: 'Hub de Monitoramento gerado com sucesso.'           },
]

const TOTAL_MS = 4200

function useProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const p = Math.min((elapsed / TOTAL_MS) * 100, 100)
      setProgress(p)
      if (p < 100) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [])
  return progress
}

function currentMessage(progress) {
  let msg = MESSAGES[0]
  for (const m of MESSAGES) {
    if (progress >= m.pct) msg = m
  }
  return msg
}

/* Random particle nodes that animate across the screen */
function Particles({ formData }) {
  const systemNames = [
    formData.ups?.exists          && 'UPS',
    formData.chillers?.exists     && 'Chiller',
    formData.generators?.exists   && 'Gerador',
    formData.pdu?.exists          && 'PDU',
    formData.crah?.exists         && 'CRAH',
    formData.bms?.exists          && 'BMS',
    formData.transformers?.exists && 'Trafo',
    formData.qgbt?.exists         && 'QGBT',
    formData.busway?.exists       && 'Busway',
    formData.crac?.exists         && 'CRAC',
    formData.inrow?.exists        && 'InRow',
  ].filter(Boolean)

  if (systemNames.length === 0) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {systemNames.map((name, i) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, scale: 0.5, x: '50vw', y: '50vh' }}
          animate={{
            opacity: [0, 0.6, 0.6, 0],
            scale:   [0.5, 1, 1, 0.8],
            x: `${10 + (i % 5) * 18}vw`,
            y: `${15 + Math.floor(i / 5) * 25}vh`,
          }}
          transition={{
            duration: 3.5,
            delay: i * 0.3,
            ease: 'easeOut',
          }}
          className="absolute"
        >
          <div className="ec-card border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 rounded-lg
                          text-xs font-mono text-sky-400 whitespace-nowrap">
            <span className="mr-1.5 text-emerald-400">●</span>
            {name}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function GeneratingHub({ formData }) {
  const progress = useProgress()
  const msg      = currentMessage(progress)

  return (
    <div className="fixed inset-0 bg-ec-bg ec-grid-bg flex flex-col items-center justify-center z-50">
      <div className="scanline" />
      <Particles formData={formData} />

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm px-6">
        {/* Logo pulsing */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 20px rgba(14,165,233,0.3), 0 0 40px rgba(14,165,233,0.1)',
              '0 0 40px rgba(14,165,233,0.7), 0 0 80px rgba(14,165,233,0.3)',
              '0 0 20px rgba(14,165,233,0.3), 0 0 40px rgba(14,165,233,0.1)',
            ],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl bg-sky-500/20 border border-sky-500/40
                     flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            <Zap size={36} className="text-sky-400" />
          </motion.div>
        </motion.div>

        {/* DC name */}
        {formData.dcName && (
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Gerando hub para</div>
            <div className="text-lg font-semibold text-white">{formData.dcName}</div>
          </div>
        )}

        {/* Message */}
        <div className="h-6 flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msg.text}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-sm text-sky-300 font-mono text-center"
            >
              {msg.text}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        <div className="w-full">
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-sky-500 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-gray-600 font-mono">
              {Math.round(progress)}%
            </span>
            <span className="text-xs text-gray-600 font-mono">
              EnergyCore Automation
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
