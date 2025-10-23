import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CalendarDays,
  Clock,
  User,
  Tag,
  Flag,
  Upload,
} from "lucide-react";

const CreateTaskModal = ({ isOpen, onClose, onSave }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    member: "",
    label: "",
    date: "",
    time: "",
    group: "",
    priority: "",
    color: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSave(task);
    onClose();
  };

  const colors = [
    "bg-purple-500",
    "bg-pink-500",
    "bg-blue-500",
    "bg-orange-400",
    "bg-teal-500",
    "bg-green-600",
    "bg-amber-500",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-6 relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title */}
              <h2 className="text-xl font-semibold mb-6 text-gray-800">
                Create New Task
              </h2>

              {/* Form */}
              <form onSubmit={handleSave} className="space-y-4">
                {/* Task Title */}
                <div>
                  <label className="text-sm text-gray-600">Task Title</label>
                  <input
                    type="text"
                    name="title"
                    value={task.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm text-gray-600">
                    Write Description
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={task.description}
                    onChange={handleChange}
                    placeholder="Write a brief description..."
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                  />
                </div>

                {/* Member + Label */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <User className="w-4 h-4" /> Add Member
                    </label>
                    <select
                      name="member"
                      value={task.member}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                    >
                      <option value="">Select member</option>
                      <option value="Sarah Haosen">Sarah Haosen</option>
                      <option value="Henry Brooks">Henry Brooks</option>
                      <option value="Matt Henry">Matt Henry</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <Tag className="w-4 h-4" /> Add Label
                    </label>
                    <select
                      name="label"
                      value={task.label}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                    >
                      <option value="">Select label</option>
                      <option value="Meeting">Meeting</option>
                      <option value="Design">Design</option>
                      <option value="Development">Development</option>
                    </select>
                  </div>
                </div>

                {/* Date + Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <CalendarDays className="w-4 h-4" /> Due Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={task.date}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" /> Add Time
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={task.time}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                    />
                  </div>
                </div>

                {/* Priority */}
                <div>
                  <label className="text-sm text-gray-600 flex items-center gap-1">
                    <Flag className="w-4 h-4" /> Set Priority
                  </label>
                  <select
                    name="priority"
                    value={task.priority}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none"
                  >
                    <option value="">Select priority</option>
                    <option value="Low">Low</option>
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                {/* Color tags */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setTask((prev) => ({ ...prev, color: c }))}
                      className={`w-6 h-6 rounded-full ${c} border-2 ${
                        task.color === c
                          ? "border-gray-900 scale-110"
                          : "border-transparent"
                      } transition`}
                    ></button>
                  ))}
                </div>

                {/* File Upload */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Upload className="w-6 h-6 mx-auto text-gray-400" />
                  <p className="text-sm text-gray-500">
                    Click to upload or drag and drop
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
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
  );
};

export default CreateTaskModal;
