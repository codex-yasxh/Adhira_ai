import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

function EditHealthMetrics({ isOpen, onClose, metrics, onSave }) {
  const [editedMetrics, setEditedMetrics] = useState(metrics);

  const handleChange = (index, value) => {
    setEditedMetrics(prevMetrics => {
      const newMetrics = [...prevMetrics];
      newMetrics[index] = { ...newMetrics[index], value };
      return newMetrics;
    });
  };

  // Update edited metrics when metrics prop changes
  useEffect(() => {
    setEditedMetrics(metrics);
  }, [metrics]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(editedMetrics);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Edit Health Metrics</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-dark-card transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {editedMetrics.map((metric, index) => (
            <div key={metric.title} className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                {metric.icon}
                <span>{metric.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={metric.value}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="flex-1 bg-dark-card border border-dark-border rounded-lg px-4 py-2 outline-none focus:border-blue-500/50 transition-colors"
                  placeholder={`Enter ${metric.title.toLowerCase()}`}
                />
                <span className="text-sm text-gray-400 whitespace-nowrap">
                  {metric.unit}
                </span>
              </div>
            </div>
          ))}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-dark-border rounded-lg hover:bg-dark-card transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditHealthMetrics;