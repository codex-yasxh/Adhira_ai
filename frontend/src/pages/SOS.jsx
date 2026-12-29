import { AlertTriangle, Phone } from 'lucide-react'
import { useState } from 'react'

function SOS() {
  const [isPressed, setIsPressed] = useState(false)

  const handleSOS = () => {
    setIsPressed(true)
    // SOS logic will go here
    setTimeout(() => setIsPressed(false), 2000)
  }

  return (
    <div className="h-full flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Emergency SOS</h1>
          <p className="text-gray-400 text-lg">
            Press the button below in case of a medical emergency
          </p>
        </div>

        <button
          onClick={handleSOS}
          className={`relative w-64 h-64 mx-auto rounded-full transition-all duration-300 ${
            isPressed
              ? 'bg-red-600 scale-95 shadow-2xl shadow-red-500/50'
              : 'bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 scale-100 shadow-xl shadow-red-500/30'
          }`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <AlertTriangle className={`w-16 h-16 text-white mb-2 transition-transform ${
              isPressed ? 'scale-110' : 'scale-100'
            }`} />
            <span className="text-white font-bold text-xl">SOS</span>
          </div>
        </button>

        <div className="mt-12 space-y-4">
          <div className="bg-dark-surface/80 backdrop-blur-xl border border-dark-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <Phone className="w-6 h-6 text-red-400" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Emergency Contact</h3>
                <p className="text-sm text-gray-400">Ambulance: 102</p>
              </div>
            </div>
          </div>

        
        </div>
      </div>
    </div>
  )
}

export default SOS

