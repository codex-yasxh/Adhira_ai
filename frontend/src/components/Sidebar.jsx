import { useNavigate, useLocation } from 'react-router-dom'
import { 
  MessageCircle, 
  LayoutDashboard, 
  Pill, 
  Bell, 
  AlertTriangle,
  Plus,
  HeartPulse
} from 'lucide-react'

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { icon: MessageCircle, label: 'AI Chat', path: '/' },
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Pill, label: 'Medicines', path: '/medicines' },
    { icon: Bell, label: 'Reminders', path: '/reminders' },
    { icon: AlertTriangle, label: 'SOS', path: '/sos' },
  ]

  const isActive = (path) => location.pathname === path

  const handleNewChat = () => {
    navigate('/')
    // Reset chat state if needed
  }

  return (
    <aside className="relative z-20 w-16 bg-[#0a0e1a] border-r border-[#1a2332] flex flex-col items-center py-4">
      {/* Adhira Icon - Medical Cross/Heart */}
      <div className="mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
          <HeartPulse className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* New Chat */}
      <button
        onClick={handleNewChat}
        className="mb-4 w-10 h-10 rounded-lg bg-[#1a2332] hover:bg-[#252d3d] flex items-center justify-center transition-colors group"
        title="New Chat"
      >
        <Plus className="w-5 h-5 text-gray-400 group-hover:text-white" />
      </button>

      {/* Existing Menu Items */}
      <nav className="flex flex-col items-center gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                active
                  ? 'bg-[#1a2332] border border-blue-500/50 text-blue-400'
                  : 'text-gray-400 hover:text-white hover:bg-[#1a2332]'
              }`}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar

