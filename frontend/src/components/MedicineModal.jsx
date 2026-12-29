import { useState } from 'react'
import { X } from 'lucide-react'

function MedicineModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    time: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(formData)
    setFormData({ name: '', dosage: '', frequency: '', time: '' })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Add Medicine</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-dark-card transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Medicine Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-purple-500/50 transition-colors"
              placeholder="e.g., Paracetamol"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Dosage</label>
            <input
              type="text"
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-purple-500/50 transition-colors"
              placeholder="e.g., 500mg"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Frequency</label>
            <input
              type="text"
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-purple-500/50 transition-colors"
              placeholder="e.g., Twice daily"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Time</label>
            <input
              type="text"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-purple-500/50 transition-colors"
              placeholder="e.g., Morning & Evening"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-dark-card border border-dark-border rounded-lg hover:bg-dark-card/80 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all"
            >
              Add Medicine
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MedicineModal

