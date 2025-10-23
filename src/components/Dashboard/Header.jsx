import { Bell, Search } from 'lucide-react';
import React from 'react'
import { motion } from 'framer-motion';
import profilePic from '../../assets/ikt8zb3eny6d1.jpeg'


const Header = () => {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className=" border-b border-gray-200 px-8 py-4 ml-64 sticky top-0 z-10"
        >
            <div className="flex items-center justify-between">
                {/* Search Bar */}
                <div className="flex-1 max-w-xl">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search something here..."
                            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">


                    {/* Notification Badge */}
                    <button className="p-3 bg-white rounded-xl border border-gray-200 relative hover:shadow-md transition-all duration-200">
                        <Bell className="w-5 h-5 text-gray-600" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                            3
                        </span>
                    </button>



                    {/* User Profile */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full">
                            <img className='rounded-full' src={profilePic} alt="" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-800">Rifat Ahmed</p>
                            <p className="text-xs text-gray-500">Frontend Developer</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.header>
    );
};

export default Header
