function FormSection({ title, description, color, value, onChange, placeholder }) {
  // Color mappings for border and accent colors
  const colorMap = {
    purple: 'border-purple-500 focus:ring-purple-500',
    rose: 'border-rose-500 focus:ring-rose-500',
    amber: 'border-amber-500 focus:ring-amber-500',
    emerald: 'border-emerald-500 focus:ring-emerald-500',
    blue: 'border-blue-500 focus:ring-blue-500',
    slate: 'border-slate-500 focus:ring-slate-500',
    orange: 'border-orange-500 focus:ring-orange-500',
    cyan: 'border-cyan-500 focus:ring-cyan-500',
    green: 'border-green-500 focus:ring-green-500',
    pink: 'border-pink-500 focus:ring-pink-500',
    indigo: 'border-indigo-500 focus:ring-indigo-500'
  }

  const borderColor = colorMap[color] || 'border-slate-500 focus:ring-slate-500'

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 transition-all hover:shadow-lg ${borderColor.split(' ')[0]}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
        {description && (
          <p className="text-sm text-slate-700">{description}</p>
        )}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={6}
        className={`w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:border-transparent resize-y transition-all ${borderColor.split(' ')[1]}`}
      />
    </div>
  )
}

export default FormSection
