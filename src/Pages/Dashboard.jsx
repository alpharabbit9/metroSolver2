import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Video,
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
  Menu,
  X,
} from 'lucide-react';
import Sidebar from '../components/Dashboard/Sidebar';
import Header from '../components/Dashboard/Header';
import DashboardPage from '../Layouts/DashboardPage';
import PlaceholderPage from '../Layouts/PlaceholderPage';
import EmployeesPage from '../Layouts/EmployeesPage';
import CalenderPage from '../Layouts/CalenderPage';

const App = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Page content renderer
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'employees':
        return <EmployeesPage />;
      case 'time-tracking':
        return <PlaceholderPage title="Time Tracking" icon={Clock} />;
      case 'meeting':
        return <PlaceholderPage title="Meeting" icon={Video} />;
      case 'company-statistic':
        return <PlaceholderPage title="Company Statistic" icon={BarChart3} />;
      case 'recruitment':
        return <PlaceholderPage title="Recruitment" icon={UserPlus} />;
      case 'messages':
        return <PlaceholderPage title="Messages" icon={MessageSquare} />;
      case 'task':
        return <PlaceholderPage title="Task" icon={CheckSquare} />;
      case 'calendar':
        return <CalenderPage/>
      case 'project-collaboration':
        return <PlaceholderPage title="Project Collaboration" icon={GitBranch} />;
      case 'hmrc':
        return <PlaceholderPage title="HMRC" icon={Building2} />;
      case 'newsfeed':
        return <PlaceholderPage title="NewsFeed" icon={Newspaper} />;
      case 'course':
        return <PlaceholderPage title="Course" icon={GraduationCap} />;
      case 'policies':
        return <PlaceholderPage title="Policies" icon={FileText} />;
      case 'metro-assistant':
        return <PlaceholderPage title="Metro Assistant" icon={HelpCircle} />;
      case 'setting':
        return <PlaceholderPage title="Settings" icon={Settings} />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for large screens */}
      <div className="hidden lg:block">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
      </div>

      {/* Mobile header with menu */}
      <div className="fixed top-0 left-0 w-full bg-white shadow-sm flex items-center justify-between lg:hidden p-4 z-30">
        <h1 className="text-lg font-semibold text-[#391D50]">Dashboard</h1>
        <button onClick={() => setSidebarOpen(true)}>
          <Menu className="w-6 h-6 text-[#391D50]" />
        </button>
      </div>

      {/* Mobile Sidebar (Slide-in Drawer) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            {/* Sidebar Drawer */}
            <motion.div
              className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            >
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-[#391D50]">Menu</h2>
                <button onClick={() => setSidebarOpen(false)}>
                  <X className="w-5 h-5 text-[#391D50]" />
                </button>
              </div>
              <Sidebar
                activePage={activePage}
                setActivePage={(page) => {
                  setActivePage(page);
                  setSidebarOpen(false);
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content with header */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Header stays fixed for desktop */}
        <div className="hidden lg:block sticky top-0 z-20 bg-white shadow-sm">
          <Header />
        </div>

        {/* Main Page Content */}
        <main className="flex-1 p-4 lg:p-8 mt-16 lg:mt-0 transition-all">
          <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default App;
