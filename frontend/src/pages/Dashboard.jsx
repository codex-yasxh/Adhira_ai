import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Heart, Droplets, Activity, Moon, Footprints, Thermometer, Edit2, BarChart3 } from 'lucide-react';
import { useState, useEffect } from 'react';
import HealthCard from '../components/HealthCard';
import EditHealthMetrics from '../components/EditHealthMetrics';
import HealthStatsChart from '../components/HealthStatsChart';

const STORAGE_KEY = 'health_metrics_data';

function Dashboard() {
  const initialMetrics = [
    {
      //Blood Pressure, Heart Rate, Sleep Hours, Blood Sugar, steps, body temperature
      title: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      status: 'normal',
      trend: 'up',
      change: '+2',
      color: 'green',
      icon: (
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Heart className="w-6 h-6 text-red-500" fill="currentColor" />
        </motion.div>
      ),
    },
    {
      title: 'Blood Sugar',
      value: '95',
      unit: 'mg/dL',
      status: 'normal',
      trend: 'down',
      change: '-5',
      color: 'blue',
      icon: (
        <motion.div
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Droplets className="w-6 h-6 text-blue-400" />
        </motion.div>
      ),
    },
    {
      title: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      status: 'normal',
      trend: 'stable',
      change: '0',
      color: 'red',
      icon: (
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Activity className="w-6 h-6 text-red-500" />
        </motion.div>
      ),
    },
    {
      title: 'Sleep Hours',
      value: '7',
      unit: 'hours',
      status: 'normal',
      trend: 'stable',
      change: '0',
      color: 'orange',
      icon: (
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Moon className="w-6 h-6 text-amber-400" />
        </motion.div>
      ),
    },
    {
      title: 'Steps',
      value: '10000',
      unit: 'steps',
      status: 'normal',
      trend: 'up',
      change: '+1000',
      color: 'green',
      icon: (
        <motion.div
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Footprints className="w-6 h-6 text-green-500" />
        </motion.div>
      ),
    },
    {
      title: 'Body Temperature',
      value: '98.6',
      unit: '°F',
      status: 'normal',
      trend: 'stable',
      change: '0',
      color: 'blue',
      icon: (
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Thermometer className="w-6 h-6 text-cyan-400" />
        </motion.div>
      ),
    },
  ];

  const [healthMetrics, setHealthMetrics] = useState(initialMetrics);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showHealthStats, setShowHealthStats] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setHealthMetrics(parsed.metrics || initialMetrics);
        if (parsed.lastUpdated) {
          setLastUpdated(new Date(parsed.lastUpdated));
        }
      } catch (error) {
        console.error('Error loading saved metrics:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever metrics change
  useEffect(() => {
    const dataToSave = {
      metrics: healthMetrics,
      lastUpdated: lastUpdated.toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Error saving metrics to localStorage:', error);
    }
  }, [healthMetrics, lastUpdated]);

  const handleSaveMetrics = (updatedMetrics) => {
    setHealthMetrics(prevMetrics => 
      prevMetrics.map((metric, index) => ({
        ...metric,
        value: updatedMetrics[index].value,
        status: updatedMetrics[index].status
      }))
    );
    setLastUpdated(new Date());
    setIsEditModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <EditHealthMetrics 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        metrics={healthMetrics}
        onSave={handleSaveMetrics}
      />
      <div className="mb-8 pb-6 border-b border-dark-border/30">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-baseline">
            <h1 className="text-3xl font-bold relative">
              <span className="relative">
                <span className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full -z-10" style={{
                  filter: 'blur(4px)',
                  transform: 'scale(1.05) translateX(-2px)'
                }} />
                <span className="relative px-6 py-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Health Dashboard
                </span>
              </span>
            </h1>
            <p className="ml-3 text-sm text-gray-400 mb-0.5">Monitor your health metrics</p>
          </div>
          
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-dark-surface/50 border border-dark-border rounded-lg cursor-pointer hover:bg-dark-surface/80 transition-colors"
              onClick={() => setIsEditModalOpen(true)}
            >
              <Edit2 className="w-4 h-4 text-blue-400" />
              <span className="text-sm">Edit Metrics</span>
            </motion.div>
            
            <div className="text-sm text-gray-500 whitespace-nowrap">
              Last updated: {lastUpdated.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {healthMetrics.map((metric, index) => (
          <div key={index} className="w-full">
            <HealthCard metric={metric} />
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowHealthStats(!showHealthStats)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <BarChart3 className="w-5 h-5" />
          {showHealthStats ? 'Hide Health Stats' : 'Get Health Stats'}
        </motion.button>
      </div>

<AnimatePresence>
  {showHealthStats && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="mt-6"
    >
      <HealthStatsChart metrics={healthMetrics} />
    </motion.div>
  )}
</AnimatePresence>
    </div>
  )
}

export default Dashboard
