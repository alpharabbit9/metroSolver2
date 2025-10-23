import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  X,
  User,
  Calendar,
  MessageCircle,
  Video,
  Users,
  Check,
} from "lucide-react";

const members = [
  { name: "Olivia Rhye", handle: "@olivia", avatar: "https://i.pravatar.cc/40?img=1" },
  { name: "Marvin McKinney", handle: "@marvin", avatar: "https://i.pravatar.cc/40?img=2" },
  { name: "Guy Hawkins", handle: "@guy", avatar: "https://i.pravatar.cc/40?img=3" },
  { name: "Arlene McCoy", handle: "@arlene", avatar: "https://i.pravatar.cc/40?img=4" },
  { name: "Robert Fox", handle: "@robert", avatar: "https://i.pravatar.cc/40?img=5" },
];

export default function MeetingModal() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);

  const toggleMember = (member) => {
    setSelectedMembers((prev) =>
      prev.includes(member.name)
        ? prev.filter((m) => m !== member.name)
        : [...prev, member.name]
    );
  };

  return (
    <div className="relative">
      {/* Schedule Button */}
      <button
        onClick={() => setOpen(true)}
        className="btn btn-ghost mb-2.5 gap-2 flex-1 sm:flex-initial border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
      >
        <CalendarDays className="w-4 h-4" />
        <span>Schedule</span>
      </button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center px-3"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
            >
              <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl p-6 space-y-5">
                {/* Header */}
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Project Meeting Schedule
                  </h2>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Task Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Task Title
                  </label>
                  <input
                    type="text"
                    placeholder="Meeting Client for Dashboard UI"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>

                {/* Name + Add Member */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Name
                    </label>
                    <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2">
                      <User className="w-4 h-4 text-gray-500 mr-2" />
                      <input
                        type="text"
                        value="Shorab Hossen"
                        readOnly
                        className="bg-transparent w-full text-sm text-gray-700 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Add Member
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search members..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      />
                      {search && (
                        <div className="absolute top-10 left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg max-h-48 overflow-y-auto z-10">
                          {members
                            .filter((m) =>
                              m.name.toLowerCase().includes(search.toLowerCase())
                            )
                            .map((m) => (
                              <div
                                key={m.name}
                                onClick={() => toggleMember(m)}
                                className="flex items-center justify-between px-3 py-2 hover:bg-gray-50 cursor-pointer"
                              >
                                <div className="flex items-center gap-2">
                                  <img
                                    src={m.avatar}
                                    alt={m.name}
                                    className="w-6 h-6 rounded-full"
                                  />
                                  <div>
                                    <p className="text-sm font-medium">{m.name}</p>
                                    <p className="text-xs text-gray-500">{m.handle}</p>
                                  </div>
                                </div>
                                {selectedMembers.includes(m.name) && (
                                  <Check className="w-4 h-4 text-indigo-500" />
                                )}
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Due Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Due Date
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2">
                    <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                    <input
                      type="date"
                      defaultValue="2025-05-24"
                      className="w-full bg-transparent outline-none text-sm text-gray-700"
                    />
                  </div>
                </div>

                {/* Type of Conversation */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    What type of conversation?
                  </label>
                  <div className="flex gap-4 mt-1">
                    <button className="flex items-center gap-2 px-3 py-2 border rounded-lg text-sm border-gray-200 hover:bg-gray-50">
                      <MessageCircle className="w-4 h-4" /> Message
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 border rounded-lg text-sm border-gray-200 hover:bg-gray-50">
                      <Video className="w-4 h-4" /> Video
                    </button>
                  </div>
                </div>

                {/* App Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    What type of app conversation you want?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-1">
                    {["On Zoom", "On Meet", "On Slack", "On Own"].map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-2 text-sm border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50"
                      >
                        <input type="checkbox" className="form-checkbox text-indigo-500" />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-3">
                  <button
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium shadow">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
