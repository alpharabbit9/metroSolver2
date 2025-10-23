import React from "react";
import { motion } from "framer-motion";
import { MoreVertical } from "lucide-react";

export default function PersonCard({ name, title, office, img }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white border border-gray-200 rounded-xl shadow-sm px-3 py-4 flex flex-col items-center w-32 sm:w-40 md:w-44 mx-auto transition-all"
    >
      <img
        src={img}
        alt={name}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-gray-300"
      />
      <div className="text-center mt-2">
        <p className="font-medium text-gray-800 text-sm sm:text-base truncate w-full">
          {name}
        </p>
        <p className="text-xs text-gray-500">{title}</p>
        <p className="text-xs text-gray-400">{office}</p>
      </div>
      <button className="mt-1 text-gray-400 hover:text-gray-600">
        <MoreVertical className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
