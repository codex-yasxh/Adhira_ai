// src/components/HealthStatsChart.jsx
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const HealthStatsChart = ({ metrics }) => {
  // Transform metrics to radar chart format
  const chartData = metrics.map(metric => {
    const value = parseMetricValue(metric.value, metric.title);
    return {
      subject: metric.title,
      A: value,
      fullMark: 100,
      value: metric.value // Keep original value for tooltip
    };
  });

  // Helper function to parse and normalize metric values
  function parseMetricValue(value, title) {
    if (!value) return 0;
    
    switch(title) {
      case 'Blood Pressure':
        const [systolic] = value.split('/').map(Number);
        return Math.min(100, Math.max(0, (systolic - 80) / 1.2)); // 80-200 -> 0-100
      case 'Heart Rate':
        const hr = parseFloat(value);
        return Math.min(100, Math.max(0, (hr - 40) / 1.6)); // 40-200 -> 0-100
      case 'Blood Sugar':
        const bs = parseFloat(value);
        return Math.min(100, Math.max(0, (bs - 50) / 2.5)); // 50-300 -> 0-100
      case 'Sleep Hours':
        const hours = parseFloat(value);
        return Math.min(100, (hours / 10) * 100); // 0-10 hours -> 0-100
      case 'Steps':
        const steps = parseFloat(value);
        return Math.min(100, (steps / 10000) * 100); // 0-10,000 steps -> 0-100
      case 'Body Temperature':
        const temp = parseFloat(value);
        return Math.min(100, Math.max(0, (temp - 96) * 25)); // 96-100°F -> 0-100
      default:
        const num = parseFloat(value);
        return isNaN(num) ? 0 : Math.min(100, num);
    }
  }

  return (
    <div className="mt-8 p-6 bg-dark-surface/50 border border-dark-border rounded-2xl">
      <h3 className="text-xl font-semibold mb-4">Health Metrics Overview</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="#374151" gridType="polygon" />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />
            <PolarRadiusAxis 
              angle={30} 
              domain={[0, 100]}
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
            />
            <Radar
              name="Health Metrics"
              dataKey="A"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.6}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HealthStatsChart;