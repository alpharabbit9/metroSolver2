import React from 'react'
import { motion } from 'framer-motion';
import logo from '../../assets/Frame.gif'
import {
  LayoutDashboard,
  Clock,
  Video,
  Users,
  BarChart3,
  UserPlus,
  MessageSquare,
  CheckSquare,
  Calendar,
  GitBranch,
  Building2,
  Newspaper,
  GraduationCap,
  FileText,
  HelpCircle,
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  User,
  FileEdit,
  UserCheck,
  Clock3,
  UserCog,
  AlertTriangle,
  Clock4,
  CheckCircle2
} from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: Clock, label: 'Time Tracking', id: 'time-tracking' },
    { icon: Video, label: 'Meeting', id: 'meeting' },
    { icon: Users, label: 'Employees', id: 'employees' },
    { icon: BarChart3, label: 'Company Statistic', id: 'company-statistic' },
    { icon: UserPlus, label: 'Recruitment', id: 'recruitment' },
    { icon: MessageSquare, label: 'Messages', id: 'messages' },
    { icon: CheckSquare, label: 'Task', id: 'task' },
    { icon: Calendar, label: 'Calendar', id: 'calendar' },
    { icon: GitBranch, label: 'Project Collaboration', id: 'project-collaboration' },
    { icon: Building2, label: 'HMRC', id: 'hmrc' },
    { icon: Newspaper, label: 'NewsFeed', id: 'newsfeed' },
    { icon: GraduationCap, label: 'Course', id: 'course' },
    { icon: FileText, label: 'Policies', id: 'policies' },
    { icon: HelpCircle, label: 'Metro Assistant', id: 'metro-assistant' },
    { icon: Settings, label: 'Setting', id: 'setting' }
  ];

  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-200 overflow-y-auto z-20"
    >
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10  rounded-lg flex items-center justify-center">
            <img src={logo} alt="" />
          </div>
          <div>
            <h1 className="font-bold text-gray-800">METRO SOLVER</h1>
            <p className="text-xs text-gray-500">Your IT Partner</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="p-4 space-y-1">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activePage === item.id
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </motion.button>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200 mt-auto">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-all duration-200">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Log Out</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar
