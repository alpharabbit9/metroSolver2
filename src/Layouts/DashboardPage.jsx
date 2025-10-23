import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  UserPlus,
  UserCheck,
  User,
  FileEdit,
  Clock3,
  UserCog,
  TrendingUp,
  AlertTriangle,
  Clock4,
  CheckCircle2,
  ChevronDown,
  Check,
} from 'lucide-react';
import StatCard from '../components/Dashboard/StatCard';
import AlertCard from '../components/Dashboard/AlertCard';
import SmoothLineChart from '../components/Dashboard/SmoothLineChart';

const DashboardPage = () => {
  const employeeStats = [
    { title: 'Current Employees', value: '6941', percentage: 2.5, status: 'Improved from last month', chartData: [60, 65, 63, 70, 75, 73, 80, 85], icon: Users },
    { title: 'New Employees', value: '640', percentage: 2.5, status: 'Decreased from last month', chartData: [70, 75, 72, 78, 80, 85, 82, 88], icon: UserPlus },
    { title: 'Present Today', value: '580', percentage: 5.0, status: 'Increased from last month', chartData: [65, 68, 70, 75, 78, 82, 85, 90], icon: UserCheck },
    { title: 'Absent Today', value: '-78', percentage: -0.8, status: 'Improved from last month', chartData: [85, 80, 82, 78, 75, 73, 70, 68], icon: User },
    { title: 'New CVs', value: '6941', percentage: 2.5, status: 'Improved from last month', chartData: [60, 65, 70, 75, 80, 85, 90, 95], icon: FileEdit },
    { title: 'Intern Requests', value: '106', percentage: 2.5, status: 'Decreased from last month', chartData: [80, 75, 78, 72, 70, 68, 65, 63], icon: Clock3 },
    { title: 'Running Interns', value: '580', percentage: 5.0, status: 'Increased from last month', chartData: [65, 70, 75, 80, 85, 88, 92, 95], icon: UserCog },
    { title: 'Intern to Employee', value: '640', percentage: 2.5, status: 'Improved from last month', chartData: [70, 72, 75, 78, 82, 85, 88, 90], icon: TrendingUp },
  ];

  const alerts = [
    { title: 'Budget Overrun Alert', description: 'Marketing department exceeded monthly budget by 15%', type: 'Critical', time: '2 hours ago', icon: AlertTriangle },
    { title: 'Performance Reviews Due', description: '5 employee performance reviews due this week', type: 'Warning', time: '10 hours ago', icon: Clock4 },
    { title: 'Campaign Launch', description: 'Q1 Marketing campaign launching tomorrow', type: 'Approved', time: '1 day ago', icon: CheckCircle2 },
    { title: 'High Absenteeism', description: 'Attendance rate dropped to 85% this week', type: 'Alert', time: '2 day ago', icon: AlertTriangle },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Job Openings');

  const options = [
    'Job Openings',
    'New Hires',
    'Applications Received',
    'Interview Stage',
    'Attendance Rate',
    'Absenteeism Rate',
    'Cash Flow Status',
    'Current Balance',
  ];

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="px-2 sm:px-2 lg:px-8"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Employee Management
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-gray-200 text-sm">
            <span className="text-gray-600">Monthly</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#391D50] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 text-sm sm:text-base">
            View Details
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {employeeStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Recruitment & Financial Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-3">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800">
              Recruitment & Employee Engagement
            </h3>

            {/* Dropdown */}
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full sm:w-auto gap-2 px-4 py-2 bg-[#391D50] text-white rounded-xl hover:bg-[#4c236b] transition-all text-sm"
              >
                <span>{selected}</span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 sm:right-auto sm:w-56 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 z-20"
                  >
                    {options.map((option) => (
                      <div
                        key={option}
                        onClick={() => handleSelect(option)}
                        className={`flex items-center justify-between px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                          selected === option
                            ? 'text-[#391D50] font-medium'
                            : 'text-gray-700'
                        }`}
                      >
                        <span>{option}</span>
                        {selected === option && (
                          <Check className="w-4 h-4 text-[#391D50]" />
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[300px]">
              <SmoothLineChart />
            </div>
          </div>
        </div>

        {/* Financial Section */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">
            Financial & Sales Statistic
          </h3>

          <div className="space-y-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Total Earning</p>
              <p className="text-xl sm:text-2xl font-bold text-gray-800">
                £8593.65
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Total Expenses</p>
              <p className="text-xl sm:text-2xl font-bold text-gray-800">
                £3570.50
              </p>
            </div>
          </div>

          <p className="text-sm font-medium text-gray-700 mb-2">Total Sales</p>
          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '50%' }}
              transition={{ duration: 1.5 }}
              className="absolute h-full bg-gradient-to-r from-purple-900 to-purple-700 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-3">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">
            Alerts & Notifications
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-gray-200 text-sm">
              <span className="text-gray-600">Monthly</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
            <button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#391D50] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 text-sm sm:text-base">
              View Details
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => (
            <AlertCard key={alert.title} {...alert} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
