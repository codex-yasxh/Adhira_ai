import { Pill, Heart, Activity, FileText, Bell, AlertTriangle } from 'lucide-react'

function QuickChips({ onChipClick }) {
  const chips = [
    { icon: Pill, label: 'Add Prescription', color: 'purple' },
    { icon: AlertTriangle, label: 'Emergency SOS', color: 'red' },
    { icon: FileText, label: "Today's Report", color: 'green' },
    { icon: Bell, label: 'Reminders', color: 'yellow' },
  ]

  const colorClasses = {
    purple: 'text-blue-300 border-blue-500/30 hover:border-blue-400/50',
    red: 'text-red-300 border-red-500/30 hover:border-red-400/50',
    blue: 'text-cyan-300 border-cyan-500/30 hover:border-cyan-400/50',
    green: 'text-green-300 border-green-500/30 hover:border-green-400/50',
    yellow: 'text-yellow-300 border-yellow-500/30 hover:border-yellow-400/50',
  }

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      {chips.map((chip, index) => {
        const Icon = chip.icon
        return (
          <button
            key={index}
            onClick={() => onChipClick?.(chip.label)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-200 whitespace-nowrap bg-[#0a0e1a] border-[#1a2332] hover:border-blue-500/50 hover:bg-[#1a2332] text-gray-300 hover:text-white ${colorClasses[chip.color]}`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{chip.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default QuickChips

