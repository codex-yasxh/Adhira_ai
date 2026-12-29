import { User } from 'lucide-react'
import { useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation()
  const showProfile = ['/', '/chat'].includes(location.pathname)
  return (
    <div className="absolute top-4 right-4 z-50">
      {showProfile && (
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[#0a0e1a]/80 backdrop-blur-xl border border-[#1a2332] hover:bg-[#1a2332]/80 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-white">Aditya</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Header

