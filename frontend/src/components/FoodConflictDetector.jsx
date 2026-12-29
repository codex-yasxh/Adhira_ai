// src/components/FoodConflictDetector.jsx
import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

// Food categories data
const foodCategories = {
  '🍊 Citrus': ['Orange', 'Lemon', 'Lime', 'Grapefruit', 'Tangerine', 'Citrus juices'],
  '☕ Caffeine': ['Coffee', 'Tea', 'Cola', 'Energy drinks', 'Chocolate', 'Cocoa', 'Pre-workout'],
  '🥛 Dairy': ['Milk', 'Cheese', 'Yogurt', 'Paneer', 'Butter', 'Ghee'],
  '🍷 Alcohol': ['Beer', 'Wine', 'Whiskey', 'Vodka', 'Rum'],
  '🥬 Leafy Greens': ['Spinach', 'Kale', 'Lettuce', 'Broccoli', 'Cabbage'],
  '🍟 High Fat': ['Burgers', 'Pizza', 'Fried chicken', 'Samosa', 'Chips'],
  '🍩 High Sugar': ['Chocolates', 'Sweets', 'Candy', 'Cakes', 'Pastries'],
  '🌶️ Spicy': ['Chilli', 'Hot sauces', 'Spicy curries'],
  '🧂 High Sodium': ['Chips', 'Papad', 'Pickles', 'Instant noodles'],
};

// Medication conflicts data
const medicationConflicts = {
  'Paracetamol': {
    conflicts: ['🍷 Alcohol', '☕ Caffeine'],
    message: 'Avoid with: Alcohol (liver damage risk), Caffeine (increases side effects)'
  },
  'Ibuprofen': {
    conflicts: ['🍷 Alcohol', '☕ Caffeine', '🌶️ Spicy'],
    message: 'Avoid with: Alcohol (stomach bleeding risk), Spicy foods (irritation)'
  },
  'Amoxicillin': {
    conflicts: ['🥛 Dairy', '🍊 Citrus', '☕ Caffeine'],
    message: 'Avoid with: Dairy (reduces absorption), Citrus (reduces effectiveness)'
  },
  'Metformin': {
    conflicts: ['🍷 Alcohol', '🍩 High Sugar'],
    message: 'Avoid with: Alcohol (lactic acidosis risk), High sugar foods'
  },
  // Add more medications as needed
};

// Map medicine names to their conflict categories
const medicationNameToCategory = {
  // Painkillers
  'Paracetamol': 'Paracetamol',
  'Ibuprofen': 'Ibuprofen',
  'Aspirin': 'Ibuprofen', // Same category as Ibuprofen
  
  // Antibiotics
  'Amoxicillin': 'Amoxicillin',
  'Azithromycin': 'Amoxicillin', // Same category as other antibiotics
  
  // Diabetes
  'Metformin': 'Metformin',
  'Glucophage': 'Metformin', // Brand name for Metformin
  
  // Add more mappings as needed
};

function FoodConflictDetector({ medicines = [] }) {
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [result, setResult] = useState(null);
  const [selectedMeds, setSelectedMeds] = useState([]);

  // Auto-load medicines when component mounts or updates
  useEffect(() => {
    const medNames = medicines
      .map(med => med.name)
      .filter(Boolean); // Filter out any undefined/null names
    setSelectedMeds(medNames);
  }, [medicines]);

  const toggleFood = (food) => {
    setSelectedFoods(prev => 
      prev.includes(food) 
        ? prev.filter(f => f !== food) 
        : [...prev, food]
    );
  };

  const checkConflicts = () => {
    const conflicts = [];
    
    selectedMeds.forEach(medName => {
      // Find the medication's category
      const medCategory = medicationNameToCategory[medName];
      if (!medCategory) return;

      const medData = medicationConflicts[medCategory];
      if (!medData) return;

      selectedFoods.forEach(food => {
        // Check if food is in any conflicting category
        Object.entries(foodCategories).forEach(([category, foods]) => {
          if (foods.includes(food) && medData.conflicts.includes(category)) {
            conflicts.push({
              medication: medName,
              food,
              category,
              message: medData.message
            });
          }
        });
      });
    });

    setResult(conflicts);
  };

  return (
    <div className="p-6 bg-dark-surface/50 rounded-xl border border-dark-border mt-8">
      <h2 className="text-xl font-semibold mb-4">Food-Medication Interaction Checker</h2>
      
      <div className="mb-6">
        <div className="mb-4">
          <h3 className="text-gray-300 mb-2">Current Medications:</h3>
          <div className="flex flex-wrap gap-2">
            {selectedMeds.length > 0 ? (
              selectedMeds.map(med => (
                <span 
                  key={med} 
                  className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm"
                >
                  {med}
                </span>
              ))
            ) : (
              <p className="text-gray-400 text-sm">No medications added yet</p>
            )}
          </div>
        </div>

        <h3 className="text-lg mb-2">Select Foods You're Planning to Eat</h3>
        <div className="space-y-4">
          {Object.entries(foodCategories).map(([category, foods]) => (
            <div key={category}>
              <h4 className="text-gray-300 mb-1">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {foods.map(food => (
                  <button
                    key={food}
                    type="button"
                    onClick={() => toggleFood(food)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedFoods.includes(food)
                        ? 'bg-green-500 text-white'
                        : 'bg-dark-card hover:bg-dark-border'
                    }`}
                  >
                    {food}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={checkConflicts}
        disabled={selectedFoods.length === 0 || selectedMeds.length === 0}
        className={`px-6 py-2 rounded-lg transition-colors ${
          selectedFoods.length > 0 && selectedMeds.length > 0
            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600'
            : 'bg-gray-600 cursor-not-allowed'
        }`}
      >
        Detect Conflicts
      </button>

      {result && (
        <div className="mt-6 p-4 rounded-lg bg-dark-card/50">
          {result.length === 0 ? (
            <div className="flex items-center text-green-400">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>No conflicts found! You're safe to eat these foods with your medications.</span>
            </div>
          ) : (
            <div className="space-y-3">
              <h4 className="text-red-400 font-medium">⚠️ Potential Conflicts Found:</h4>
              {result.map((conflict, i) => (
                <div key={i} className="flex items-start text-sm">
                  <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 mr-2 flex-shrink-0" />
                  <span>
                    <span className="font-medium">{conflict.medication}</span> +{' '}
                    <span className="font-medium">{conflict.food}</span>:{' '}
                    {conflict.message}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default FoodConflictDetector;