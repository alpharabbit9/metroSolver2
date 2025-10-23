import React, { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { motion } from "framer-motion";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  Plus,
} from "lucide-react";
import CreateTaskModal from "../components/Calender/CreateTaskModal";
import MeetingModal from "../components/Calender/MeetingModal";

const CalendarPage = () => {
  const calendarRef = useRef(null);
  const [viewMode, setViewMode] = useState("timeGridWeek");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);

  const handleSaveTask = (task) => {
    console.log("New Task:", task);
  };

  // === Sample Event Data ===
  const events = [
    {
      title: "Tahsan Khan",
      start: "2024-11-06T05:30:00",
      end: "2024-11-06T07:00:00",
      borderColor: "#FF9800",
      backgroundColor: "#FFF7ED",
      extendedProps: {
        description: "Project Review Meeting",
        attendees: ["TK"],
        location: "Zoom",
      },
    },
    {
      title: "Henry Kane",
      start: "2024-11-07T07:10:00",
      end: "2024-11-07T07:50:00",
      borderColor: "#8E24AA",
      backgroundColor: "#F3E5F5",
      extendedProps: {
        description: "Marketing Strategy",
        attendees: ["HK", "AB", "CD"],
        location: "Zoom",
      },
    },
    {
      title: "Azam Khan",
      start: "2024-11-09T08:00:00",
      end: "2024-11-09T09:20:00",
      borderColor: "#03A9F4",
      backgroundColor: "#E1F5FE",
      extendedProps: {
        description: "Employee Recruitment",
        attendees: ["AK"],
        location: "Slack",
      },
    },
    {
      title: "Tim David",
      start: "2024-11-10T06:00:00",
      end: "2024-11-10T06:30:00",
      borderColor: "#EC407A",
      backgroundColor: "#FCE4EC",
      extendedProps: {
        description: "Quarterly Financial Review",
        attendees: ["TD", "MH"],
        location: "Meet",
      },
    },
    {
      title: "James Henry",
      start: "2024-11-11T08:30:00",
      end: "2024-11-11T09:30:00",
      borderColor: "#7E57C2",
      backgroundColor: "#EDE7F6",
      extendedProps: {
        description: "Customer Feedback Session",
        attendees: ["JH", "AB", "CD", "EF"],
        location: "Meet",
      },
    },
  ];

  // === Helper for attendee colors ===
  const avatarColors = [
    "bg-purple-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-amber-500",
    "bg-pink-500",
    "bg-red-500",
  ];

  // === Custom Event Content ===
  const renderEventContent = (arg) => {
    const { description, attendees, location } = arg.event.extendedProps;

    return (
      <motion.div
        className="px-2 py-1 rounded-lg border-l-4 text-xs cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
        style={{
          borderLeftColor: arg.event.borderColor,
          backgroundColor: arg.event.backgroundColor,
        }}
        whileHover={{ scale: 1.02 }}
      >
        <h4 className="font-semibold text-gray-800 text-[13px] truncate">
          {arg.event.title}
        </h4>
        <p className="text-gray-500 text-[11px] truncate mb-1">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {attendees?.map((a, i) => (
              <div
                key={i}
                className={`w-4 h-4 flex items-center justify-center rounded-full text-[9px] font-semibold text-white border border-white ${avatarColors[i % avatarColors.length]}`}
              >
                {a[0]}
              </div>
            ))}
          </div>
          {location && (
            <span className="italic text-[10px] text-gray-600">
              on {location}
            </span>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* === Header === */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-gray-200 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Left */}
          <div className="flex items-center gap-3">
            <CalendarDays className="w-5 h-5 text-gray-600" />
            <h1 className="text-lg font-semibold text-gray-900">
              November 06, 2024
            </h1>
          </div>

          {/* Right Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
          
            <div className="p-6">



              <MeetingModal
                isOpen={isModalOpen}
                onClose={() => setIsMeetingModalOpen(false)}
                onSave={handleSaveTask}
              />
            </div>
            <div className="p-6">
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#391D50] hover:bg-[#4E2770] text-white text-sm px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Task</span>
                </button>
              </div>


              <CreateTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveTask}
              />
            </div>
          </div>
        </div>
      </motion.header>

      {/* === Toolbar === */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white border-b border-gray-200 sticky top-[72px] z-40"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          {/* Navigation + View */}
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition">
              Today
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
              <button className="hover:bg-white p-1 rounded transition">
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value)}
                className="text-sm font-medium text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer"
              >
                <option value="timeGridDay">Daily</option>
                <option value="timeGridWeek">Weekly</option>
                <option value="dayGridMonth">Monthly</option>
              </select>
              <button className="hover:bg-white p-1 rounded transition">
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <button className="btn btn-outline btn-sm gap-2 border border-gray-200 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-100 flex items-center">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button className="btn btn-outline btn-sm gap-2 border border-gray-200 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-100 flex items-center">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* === Calendar === */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-2"
        >
          <FullCalendar
            ref={calendarRef}
            plugins={[timeGridPlugin, interactionPlugin]}
            initialView={viewMode}
            initialDate="2024-11-06"
            allDaySlot={false}
            headerToolbar={false}
            slotMinTime="06:00:00"
            slotMaxTime="18:00:00"
            slotDuration="00:30:00"
            height="calc(100vh - 280px)"
            events={events}
            eventContent={renderEventContent}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default CalendarPage;
