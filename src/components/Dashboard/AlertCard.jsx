import React from 'react';
import { motion } from 'framer-motion';

const AlertCard = ({ title, description, type, time, icon: Icon }) => {
  const typeColors = {
    Critical: 'bg-red-50 border-red-200 text-red-600',
    Warning: 'bg-orange-50 border-orange-200 text-orange-600',
    Approved: 'bg-green-50 border-green-200 text-green-600',
    Alert: 'bg-yellow-50 border-yellow-200 text-yellow-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 4 }}
      className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
        {/* Left Side (Icon + Content) */}
        <div className="flex gap-3 sm:gap-4 flex-1 items-start">
          {/* Icon */}
          <div className={`p-2 sm:p-3 rounded-xl flex-shrink-0 ${typeColors[type]}`}>
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>

          {/* Text Section */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1 sm:mb-2">
              <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                {title}
              </h4>
              <span
                className={`text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full ${typeColors[type]}`}
              >
                {type}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 leading-snug">{description}</p>
          </div>
        </div>

        {/* Time */}
        <span className="text-[10px] sm:text-xs text-gray-400 whitespace-nowrap ml-7 sm:ml-4">
          {time}
        </span>
      </div>
    </motion.div>
  );
};

export default AlertCard;
