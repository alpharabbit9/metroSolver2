import React from 'react'
import { motion , AnimatePresence} from 'framer-motion';
import {
    Search,
    BarChart3,
    User,
    Calendar,
    Clock,
    FileText,
    MessageSquare,
    CreditCard,
    FileStack,
    Gift,
    Heart,
    Plus,
    Minus,
    Menu,
    X
} from 'lucide-react';

const EmployeeCard = ({ employee, delay }) => {
    if (!employee) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 relative"
        >
            <div className="flex flex-col items-center">
                <div className="relative mb-3">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-semibold ${employee.avatarBg}`}>
                        {employee.initials}
                    </div>
                    {employee.status && (
                        <div className={`absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center ${employee.statusBg}`}>
                            {employee.status === 'verified' ? (
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                <Plus className="w-4 h-4 text-white" />
                            )}
                        </div>
                    )}
                </div>

                <h3 className="text-gray-900 font-semibold text-base mb-1">{employee.name}</h3>
                <p className="text-gray-600 text-sm mb-1">{employee.role}</p>
                <p className="text-gray-400 text-xs">{employee.department}</p>

                <button className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full transition-colors">
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                </button>
            </div>
        </motion.div>
    );
};

export default EmployeeCard
