export default function SystemToggle({
  label, fieldKey, icon, formData, updateFormData,
  showBrand = true, showQty = true,
}) {
  const sys = formData[fieldKey] || { exists: false, qty: 0, brand: '' }

  const toggle = () => updateFormData(fieldKey, { ...sys, exists: !sys.exists })

  return (
    <div className={`rounded-lg border transition-all duration-200 ${
      sys.exists
        ? 'border-sky-500/40 bg-sky-900/10'
        : 'border-gray-700/60 bg-gray-800/20'
    }`}>
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className={`transition-colors ${sys.exists ? 'text-sky-400' : 'text-gray-600'}`}>
            {icon}
          </span>
          <span className={`text-sm font-medium transition-colors ${
            sys.exists ? 'text-gray-100' : 'text-gray-500'
          }`}>
            {label}
          </span>
        </div>

        <button
          type="button"
          onClick={toggle}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
            sys.exists ? 'bg-sky-500' : 'bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
              sys.exists ? 'translate-x-4' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>

      {sys.exists && (showQty || showBrand) && (
        <div className="flex gap-2 px-3 pb-2.5">
          {showQty && (
            <input
              type="number"
              min="1"
              placeholder="Qtd"
              value={sys.qty || ''}
              onChange={e => updateFormData(fieldKey, { ...sys, qty: parseInt(e.target.value) || 0 })}
              className="w-16 bg-gray-700/80 border border-gray-600 rounded px-2 py-1 text-sm text-gray-100
                         placeholder-gray-500 focus:border-sky-500 focus:outline-none transition-colors"
            />
          )}
          {showBrand && (
            <input
              type="text"
              placeholder="Fabricante (opcional)"
              value={sys.brand || ''}
              onChange={e => updateFormData(fieldKey, { ...sys, brand: e.target.value })}
              className="flex-1 bg-gray-700/80 border border-gray-600 rounded px-2 py-1 text-sm text-gray-100
                         placeholder-gray-500 focus:border-sky-500 focus:outline-none transition-colors"
            />
          )}
        </div>
      )}
    </div>
  )
}
