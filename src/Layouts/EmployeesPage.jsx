import React, { useState } from 'react';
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

// Employee Card Component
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

// Navigation Button Component
const NavButton = ({ icon: Icon, label, active }) => (
    <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${active
                ? 'text-indigo-600 bg-indigo-50'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
    >
        <Icon className="w-5 h-5" />
        <span className="text-sm font-medium hidden lg:inline">{label}</span>
    </motion.button>
);

const EmployeePage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const employees = [
        { id: 1, name: 'Tahsan Khan', role: 'Founder - CEO', department: 'Boston HQ', initials: 'TK', avatarBg: 'bg-orange-400', status: 'verified', statusBg: 'bg-indigo-600', isTop: true },
        { id: 2, name: 'Henry Kane', role: 'Engineering', department: 'Boston HQ', initials: 'HK', avatarBg: 'bg-emerald-500', status: 'add', statusBg: 'bg-gray-400' },
        { id: 3, name: 'Henry Brooks', role: 'Commercial', department: 'Boston HQ', initials: 'HB', avatarBg: 'bg-purple-400', status: 'verified', statusBg: 'bg-indigo-600' },
        { id: 4, name: 'David Warner', role: 'Finance', department: 'Boston HQ', initials: 'DW', avatarBg: 'bg-gray-700', status: 'add', statusBg: 'bg-gray-400' },
        { id: 5, name: 'Azam Khan', role: 'Marketing', department: 'Boston HQ', initials: 'AK', avatarBg: 'bg-cyan-400', status: 'add', statusBg: 'bg-gray-400' },
        { id: 6, name: 'Tim David', role: 'HR Management', department: 'Boston HQ', initials: 'TD', avatarBg: 'bg-orange-400', status: 'verified', statusBg: 'bg-indigo-600' },
        { id: 7, name: 'Joe Root', role: 'Account Executive', department: 'Boston HQ', initials: 'JR', avatarBg: 'bg-amber-400', status: 'add', statusBg: 'bg-gray-400' },
        { id: 8, name: 'Hamsa James', role: 'Account Executive', department: 'Boston HQ', initials: 'HJ', avatarBg: 'bg-pink-400', status: 'add', statusBg: 'bg-gray-400' },
        { id: 9, name: 'Jaman Khan', role: 'Engineering', department: 'Boston HQ', initials: 'JK', avatarBg: 'bg-red-500', status: 'add', statusBg: 'bg-gray-400' }
    ];

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const topEmployee = filteredEmployees.find(e => e.isTop);

    return (
        <div className="min-h-screen w-full bg-gray-50">
            {/* Header */}
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white border-b border-gray-200 sticky top-0 z-50"
            >
                <div className="px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900">People Directory</h1>
                    <div className="relative">
                        {/* Button to open modal */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="bg-[#391D50] text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-[#4e2770] transition-colors"
                        >
                            <User className="w-4 h-4" />
                            <span className="hidden sm:inline">Create New Account</span>
                        </button>

                        {/* Modal Overlay + Content */}
                        <AnimatePresence>
                            {isOpen && (
                                <>
                                    {/* Overlay */}
                                    <motion.div
                                        className="fixed inset-0 bg-black/50 z-40"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onClick={() => setIsOpen(false)}
                                    />

                                    {/* Modal */}
                                    <motion.div
                                        className="fixed inset-0 flex items-center justify-center z-50 px-4"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative">
                                            {/* Close Button */}
                                            <button
                                                onClick={() => setIsOpen(false)}
                                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>

                                            {/* Title */}
                                            <h2 className="text-xl font-semibold mb-6 text-gray-800">
                                                Creating Employee New Account
                                            </h2>

                                            {/* Form */}
                                            <form className="space-y-4">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <input
                                                        type="text"
                                                        placeholder="First Name"
                                                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Last Name"
                                                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                                                    />
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <input
                                                        type="email"
                                                        placeholder="Email Address"
                                                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                                                    />
                                                    <input
                                                        type="tel"
                                                        placeholder="Phone Number"
                                                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                                                    />
                                                </div>

                                                <input
                                                    type="password"
                                                    placeholder="Password"
                                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                                                />
                                                <input
                                                    type="password"
                                                    placeholder="Confirm Password"
                                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                                                />

                                                {/* Buttons */}
                                                <div className="flex justify-end gap-3 pt-4">
                                                    <button
                                                        type="button"
                                                        onClick={() => setIsOpen(false)}
                                                        className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        type="submit"
                                                        className="px-6 py-2 rounded-lg bg-[#391D50] text-white hover:bg-[#4e2770]"
                                                    >
                                                        Save
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.header>

            {/* Search Section */}
            <div className="px-4 py-6">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search employee by name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <button className="btn btn-outline gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Edit ORG Chart
                    </button>
                </div>

                {/* Chart Section */}
                <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6">
                    {/* CEO */}
                    {topEmployee && (
                        <div className="flex flex-col items-center mb-8">
                            <EmployeeCard employee={topEmployee} delay={0.3} />
                            <motion.div
                                initial={{ scaleY: 0 }}
                                animate={{ scaleY: 1 }}
                                transition={{ delay: 0.5, duration: 0.3 }}
                                className="w-0.5 h-8 bg-gray-300 origin-top"
                            />
                        </div>
                    )}

                    {/* Team Members */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filteredEmployees
                            .filter(emp => !emp.isTop)
                            .map((employee, index) => (
                                <EmployeeCard
                                    key={employee.id}
                                    employee={employee}
                                    delay={0.7 + index * 0.05}
                                />
                            ))}
                    </motion.div>

                    {filteredEmployees.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                            <p className="text-gray-500">No employees found matching your search.</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EmployeePage;
