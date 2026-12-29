import { useState } from 'react'
import { Plus, Bell, X } from 'lucide-react'

function Reminders() {
  const [reminders, setReminders] = useState([
    { id: 1, title: 'Take Medicine', time: '09:00 AM', enabled: true },
    { id: 2, title: 'Check BP', time: '02:00 PM', enabled: true },
    { id: 3, title: 'Drink Water', time: 'Every 2 hours', enabled: false },
    { id: 4, title: 'Check Pulse', time: '11:00 AM', enabled: false },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newReminder, setNewReminder] = useState({ title: '', time: '' })

  const toggleReminder = (id) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ))
  }

  const handleAdd = () => {
    if (newReminder.title && newReminder.time) {
      setReminders([...reminders, {
        id: reminders.length + 1,
        ...newReminder,
        enabled: true
      }])
      setNewReminder({ title: '', time: '' })
      setIsModalOpen(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reminders</h1>
          <p className="text-gray-400">Manage your health reminders</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Add Reminder</span>
        </button>
      </div>

      <div className="space-y-4">
        {reminders.map((reminder) => (
          <div
            key={reminder.id}
            className={`bg-dark-surface/80 backdrop-blur-xl border rounded-xl p-6 transition-all ${
              reminder.enabled 
                ? 'border-purple-500/30 bg-purple-500/5' 
                : 'border-dark-border opacity-60'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                reminder.enabled
                  ? 'bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30'
                  : 'bg-dark-card border border-dark-border'
              }`}>
                <Bell className={`w-6 h-6 ${reminder.enabled ? 'text-purple-400' : 'text-gray-500'}`} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1">{reminder.title}</h3>
                <p className="text-sm text-gray-400">{reminder.time}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    reminder.enabled ? 'bg-purple-500' : 'bg-dark-border'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      reminder.enabled ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  />
                </button>
                <button className="p-2 rounded-lg hover:bg-dark-card transition-colors">
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Add Reminder</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg hover:bg-dark-card transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Reminder Title</label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                  className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-purple-500/50 transition-colors"
                  placeholder="e.g., Take Medicine"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Time</label>
                <input
                  type="text"
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                  className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-purple-500/50 transition-colors"
                  placeholder="e.g., 09:00 AM"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-dark-card border border-dark-border rounded-lg hover:bg-dark-card/80 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAdd}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all"
                >
                  Add Reminder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reminders

