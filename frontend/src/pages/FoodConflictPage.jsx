// src/pages/FoodConflictPage.jsx
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import FoodConflictDetector from '../components/FoodConflictDetector';

function FoodConflictPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <Link
          to="/medicines"
          className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Medicines
        </Link>
        <h1 className="text-2xl font-bold">Food & Medication Interaction Checker</h1>
        <p className="text-gray-400">Check for potential interactions between your medications and food</p>
      </div>

      <FoodConflictDetector />
    </div>
  );
}

export default FoodConflictPage;