import { useState } from 'react'
import { Plus, Pill, X } from 'lucide-react'
import MedicineModal from '../components/MedicineModal'
import FoodConflictDetector from '../components/FoodConflictDetector'

function Medicines() {
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Paracetamol', dosage: '500mg', frequency: 'Twice daily', time: 'Morning & Evening' },
    { id: 2, name: 'Vitamin D', dosage: '1000IU', frequency: 'Once daily', time: 'Morning' },
    { id: 3, name: 'Aspirin', dosage: '75mg', frequency: 'Once daily', time: 'After breakfast' },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddMedicine = (medicine) => {
    setMedicines([...medicines, { ...medicine, id: medicines.length + 1 }])
    setIsModalOpen(false)
  }

  const handleDeleteMedicine = (index) => {
  setMedicines((prev) => prev.filter((_, i) => i !== index))
}


  return (
    <div className="w-full max-w-full px-4 py-6"> {/* Changed to full width */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Medications</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
        >
          <Plus size={18} />
          Add Medicine
        </button>
      </div>

      {/* Horizontal scrolling container for medicine cards */}
      <div className="flex flex-nowrap gap-4 pb-4 overflow-x-auto scrollbar-hide">
        {medicines.length > 0 ? (
          medicines.map((medicine, index) => (
            <div 
  key={medicine.id} 
  className="flex-shrink-0 w-64 p-4 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-600/10 backdrop-blur-sm hover:border-blue-400/40 transition-all duration-300"
>
  <div className="flex justify-between items-start">
    <div className="space-y-1">
      <h3 className="font-medium text-lg text-white">{medicine.name}</h3>
      <div className="text-blue-300/80 text-sm space-y-0.5">
        <p className="flex items-center gap-1">
          <span className="text-blue-400/70">💊</span> {medicine.dosage}
        </p>
        <p className="flex items-center gap-1">
          <span className="text-blue-400/70">⏰</span> {medicine.frequency}
        </p>
        <p className="flex items-center gap-1">
          <span className="text-blue-400/70">🕒</span> {medicine.time}
        </p>
      </div>
    </div>
    <button
      onClick={() => handleDeleteMedicine(index)}
      className="p-1 -mt-1 -mr-1 text-gray-400 hover:text-red-400 transition-colors rounded-full hover:bg-red-400/10"
    >
      <X size={18} />
    </button>
  </div>
</div>
          ))
        ) : (
          <div className="w-full py-12 text-center text-gray-400">
            No medications added yet. Click "Add Medicine" to get started.
          </div>
        )}
      </div>

      {isModalOpen && (
  <MedicineModal
    onClose={() => setIsModalOpen(false)}
    onAdd={handleAddMedicine}
  />
)}


      {/* Food Conflict Detector - now takes full width below medicines */}
      <FoodConflictDetector medicines={medicines} />

      {/* Rest of your component... */}
    </div>
  );
}

export default Medicines

