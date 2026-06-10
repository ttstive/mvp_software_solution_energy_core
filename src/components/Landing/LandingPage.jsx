import { useEffect, useState } from 'react'
import { ArrowRight, Zap } from 'lucide-react'

/* ── Terminal animation ─────────────────────────────────── */
const LINES = [
  { text: '$ energycore connect --auto', delay: 0,    style: 'amber' },
  { text: '  scanning 192.168.1.0/24...', delay: 500,  style: 'muted' },
  { text: '  ✓ UPS-01    192.168.1.10  SNMP v2c', delay: 900,  style: 'green' },
  { text: '  ✓ PDU-03    192.168.1.11  SNMP v2c', delay: 1150, style: 'green' },
  { text: '  ✓ CHI-01    192.168.1.20  BACnet/IP', delay: 1400, style: 'green' },
  { text: '  ✓ GEN-01    192.168.1.30  Modbus TCP', delay: 1650, style: 'green' },
  { text: '', delay: 1900, style: 'blank' },
  { text: '  collecting telemetry...', delay: 2050, style: 'muted' },
  { text: '  UPS-01   ████████░  89.2 kW    ONLINE', delay: 2350, style: 'data' },
  { text: '  CHI-01   █████████  230.0 kW   NORMAL', delay: 2600, style: 'data' },
  { text: '  GEN-01   ░░░░░░░░░  STANDBY    PRONTO', delay: 2850, style: 'muted' },
  { text: '  PDU-03   ███████░░  47.3 A     ALERTA', delay: 3050, style: 'warn' },
  { text: '', delay: 3250, style: 'blank' },
  { text: '  PUE 1.42 · load 78% · T 23.1°C', delay: 3450, style: 'summary' },
]

const STYLE = {
  amber:   'text-amber-400',
  muted:   'text-zinc-600',
  green:   'text-emerald-400',
  warn:    'text-orange-400',
  data:    'text-zinc-300',
  summary: 'text-amber-300 font-semibold',
  blank:   'h-3',
}

function Terminal() {
  const [shown, setShown] = useState(0)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    setShown(0)
    let current = 0
    let timer

    function revealNext() {
      current++
      setShown(current)
      if (current < LINES.length) {
        const gap = LINES[current].delay - LINES[current - 1].delay
        timer = setTimeout(revealNext, Math.max(gap, 80))
      } else {
        timer = setTimeout(() => {
          setShown(0)
          setCycle(c => c + 1)
        }, 3200)
      }
    }

    timer = setTimeout(revealNext, LINES[0].delay || 300)
    return () => clearTimeout(timer)
  }, [cycle])

  return (
    <div className="font-mono text-xs leading-relaxed select-none">
      {LINES.slice(0, shown).map((line, i) => (
        <div key={i} className={STYLE[line.style] || ''}>
          {line.text}
        </div>
      ))}
      {shown < LINES.length && (
        <span className="text-amber-400 terminal-cursor">▋</span>
      )}
    </div>
  )
}

/* ── Landing ────────────────────────────────────────────── */
export default function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen ec-grid-bg flex flex-col bg-ec-bg">
      {/* Top bar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-ec-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-ec-amber flex items-center justify-center">
            <Zap size={14} className="text-black" strokeWidth={2.5} />
          </div>
          <span className="font-semibold text-sm tracking-tight text-ec-text">
            ENERGYCORE <span className="text-ec-text3 font-normal">Automation</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-ec-text3 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-ec-success ec-live inline-block" />
          v0.1 — MVP Demo
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center px-8 md:px-16 lg:px-24 py-16 gap-16">
        {/* Left: copy */}
        <div className="flex-1 max-w-xl">
          <p className="text-xs font-mono text-ec-text3 uppercase tracking-widest mb-6">
            Plataforma de Monitoramento de Datacenter
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-ec-text leading-[1.05] tracking-tight mb-8">
            Monitoramento
            <br />de Datacenter
            <br />
            <span className="text-ec-amber">sem compromisso.</span>
          </h1>

          <ul className="space-y-2 mb-10 text-ec-text2 text-base">
            {[
              'Sem licença proprietária.',
              'Sem reunião de requisitos.',
              'Auto-hospedado. Código seu.',
            ].map(t => (
              <li key={t} className="flex items-center gap-3">
                <span className="w-1 h-1 rounded-full bg-ec-amber shrink-0" />
                {t}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button
              onClick={onStart}
              className="ec-btn-primary text-sm px-6 py-3"
            >
              Iniciar Diagnóstico
              <ArrowRight size={16} />
            </button>
            <span className="text-xs text-ec-text3 font-mono">~3 min · 100% local</span>
          </div>

          {/* Protocol row */}
          <div className="flex items-center gap-3 mt-10 pt-10 border-t border-ec-border">
            <span className="text-xs text-ec-text3 mr-1">Protocolos:</span>
            {['SNMP v2c/v3', 'Modbus TCP/RTU', 'BACnet IP'].map(p => (
              <span key={p}
                className="font-mono text-xs px-2 py-0.5 rounded border border-ec-border text-ec-text2">
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Right: terminal */}
        <div className="hidden lg:block flex-shrink-0">
          <div className="w-[420px] bg-[#0d0d0f] border border-ec-border rounded-md overflow-hidden">
            {/* Terminal chrome */}
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-ec-border bg-ec-surface">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-amber-500/60" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/60" />
              <span className="ml-3 text-xs font-mono text-ec-text3">energycore — terminal</span>
            </div>
            <div className="p-4 min-h-[260px]">
              <Terminal />
            </div>
          </div>

          {/* Comparison under terminal */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { name: 'Ignition',     cost: '$15k+/ano', dim: true },
              { name: 'Schneider EBO', cost: 'Fechado',   dim: true },
              { name: 'EnergyCore',   cost: 'On-premise', dim: false },
            ].map(c => (
              <div key={c.name}
                className={`rounded-md border px-3 py-2 ${
                  c.dim
                    ? 'border-ec-border bg-ec-surface opacity-40'
                    : 'border-amber-500/30 bg-amber-500/5'
                }`}
              >
                <div className={`text-xs font-medium ${c.dim ? 'text-ec-text3' : 'text-ec-amber'}`}>
                  {c.name}
                </div>
                <div className="text-xs text-ec-text3 mt-0.5 font-mono">{c.cost}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="px-8 py-4 border-t border-ec-border flex items-center justify-between">
        <span className="text-xs text-ec-text3 font-mono">EnergyCore Automation © 2025</span>
        <span className="text-xs text-ec-text3">
          Tier I–IV · UPS · Chillers · CRAH · PDU · Busway · BMS · DCIM
        </span>
      </footer>
    </div>
  )
}
