import { Check } from 'lucide-react'

const STEPS = [
  { label: 'Identificação' },
  { label: 'Elétrico'      },
  { label: 'Mecânico'      },
  { label: 'TI & Segurança'},
  { label: 'Documentação'  },
]

export default function ProgressBar({ current }) {
  return (
    <div className="flex items-center gap-0">
      {STEPS.map((s, i) => {
        const done   = i < current
        const active = i === current
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
                  done   ? 'bg-sky-500 text-white'
                : active ? 'bg-sky-500/20 border-2 border-sky-500 text-sky-400'
                :          'bg-gray-800 border border-gray-700 text-gray-600'
                }`}
              >
                {done ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-xs whitespace-nowrap transition-colors ${
                active ? 'text-sky-400 font-medium' : done ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {s.label}
              </span>
            </div>

            {i < STEPS.length - 1 && (
              <div className={`h-px w-12 md:w-20 mx-1 mb-5 transition-colors duration-300 ${
                i < current ? 'bg-sky-500' : 'bg-gray-700'
              }`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
