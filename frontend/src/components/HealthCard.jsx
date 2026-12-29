import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

function HealthCard({ metric }) {
  const statusColors = {
    normal: 'border-green-500/30 bg-green-500/10',
    warning: 'border-yellow-500/30 bg-yellow-500/10',
    danger: 'border-red-500/30 bg-red-500/10',
  }

  const trendIcons = {
    up: <TrendingUp className="w-4 h-4 text-green-400" />,
    down: <TrendingDown className="w-4 h-4 text-red-400" />,
    stable: <Minus className="w-4 h-4 text-gray-400" />,
  }

  return (
    <div className={`bg-dark-surface/80 backdrop-blur-xl border rounded-2xl p-6 ${statusColors[metric.status]}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="min-w-0">
          <p className="text-sm text-gray-400 mb-2 whitespace-nowrap">{metric.title}</p>
          <div className="flex items-end gap-1.5">
            <span className="text-3xl font-bold leading-none">{metric.value}</span>
            <span className="text-sm text-gray-400 mb-1">{metric.unit}</span>
          </div>
        </div>
        <div className="h-8 w-8 flex items-center justify-center">
          {metric.icon}
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="w-4 h-4 flex items-center justify-center">
          {trendIcons[metric.trend]}
        </div>
        <span className={`text-xs ${
          metric.trend === 'up' ? 'text-green-400' :
          metric.trend === 'down' ? 'text-red-400' : 'text-gray-400',
          'leading-none pt-0.5'
        }`}>
          {metric.change !== '0' ? metric.change : 'Stable'}
        </span>
      </div>
    </div>
  )
}

export default HealthCard

