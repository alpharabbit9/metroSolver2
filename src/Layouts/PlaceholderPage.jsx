import React from 'react'
import { motion, AnimatePresence } from 'framer-motion';

const PlaceholderPage = ({ title, icon: Icon }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center h-96"
        >
            <div className="p-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full mb-6">
                <Icon className="w-20 h-20 text-purple-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{title}</h2>
            <p className="text-gray-500">This page is under construction</p>
        </motion.div>
    );
};

export default PlaceholderPage
