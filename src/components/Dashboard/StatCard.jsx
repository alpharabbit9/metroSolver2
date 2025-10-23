import React from 'react'
import { motion } from 'framer-motion';

// Mini Line Chart Component (SVG based)
const MiniLineChart = ({ data, color }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');
  
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
      <motion.polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </svg>
  );
};


const StatCard = ({ title, value, percentage, status, chartData, icon: Icon }) => {
    const isPositive = percentage > 0;
    const statusColor = isPositive ? 'text-green-500' : 'text-red-500';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg">
                        <Icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">{title}</p>
                        <p className="text-xs text-gray-400 mt-1">{status}</p>
                    </div>
                </div>
                <span className={`text-xs font-medium ${statusColor} bg-${isPositive ? 'green' : 'red'}-50 px-2 py-1 rounded`}>
                    {isPositive ? '+' : ''}{percentage}%
                </span>
            </div>

            <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
                <div className="w-32 h-12">
                    <MiniLineChart data={chartData} color={isPositive ? '#10b981' : '#ef4444'} />
                </div>
            </div>
        </motion.div>
    );
};

export default StatCard
