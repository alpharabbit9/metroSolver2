import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    User,
    Download,
    Search,
    ChevronDown,
    X,
    Mail,
    Phone,
    Lock,
} from "lucide-react";
import { Tree, TreeNode } from "react-organizational-chart";
import PersonCard from "../components/Employee/PersonCard";

export default function EmployeePage() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="p-3 sm:p-6 w-full bg-gray-50 min-h-screen">
            {/* Header */}
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center md:text-left w-full md:w-auto">
                    People Directory
                </h1>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full md:w-auto">
                    <button className="flex items-center justify-center gap-2 border border-gray-200 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition text-sm w-full sm:w-auto">
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                    </button>

                    <button
                        onClick={() => setIsOpen(true)}
                        className="bg-[#391D50] text-white px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-[#4e2770] transition-colors w-full sm:w-auto"
                    >
                        <User className="w-4 h-4" />
                        <span>Create New Account</span>
                    </button>
                </div>
            </div>

            {/* Tabs */}
            {/* Tabs Section */}
            <div className="
  flex items-center 
  gap-4 
  border-b border-gray-200 
  pb-2 mb-6 
  text-sm text-gray-600 
  overflow-x-auto 
  scrollbar-hide 
  whitespace-nowrap
  px-2 sm:px-0
  -mx-2 sm:mx-0
">
                {[
                    "ORG Chart",
                    "Profile",
                    "Attendance",
                    "Time Tracking",
                    "Leave Management",
                    "Requests",
                    "Payment",
                    "Document",
                    "Skills",
                    "Wellness",
                ].map((tab, i) => (
                    <button
                        key={i}
                        className={`relative flex-shrink-0 pb-2 px-2 sm:px-3 transition-colors ${tab === "ORG Chart"
                                ? "text-[#391D50] border-b-2 border-[#391D50] font-medium"
                                : "hover:text-[#391D50] text-gray-500"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>


            {/* Search + Edit */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-8 w-full">
                {/* Search Bar */}
                <div className="flex items-center border border-gray-200 bg-white rounded-lg px-3 py-2 w-full sm:w-2/3 md:w-1/2">
                    <Search className="w-4 h-4 text-gray-500 mr-2" />
                    <input
                        type="text"
                        placeholder="Search for employee..."
                        className="w-full text-sm text-gray-700 outline-none placeholder-gray-400"
                    />
                </div>

                {/* Edit Button */}
                <button className="flex items-center justify-center gap-2 text-sm border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-100 w-full sm:w-auto">
                    Edit ORG Chart <ChevronDown className="w-4 h-4" />
                </button>
            </div>


            {/* ORG Chart */}
            <div className="relative w-full overflow-auto pb-10 flex justify-center">
                <div
                    className="
      transform 
      scale-[0.75] sm:scale-[0.85] md:scale-[0.95] lg:scale-100
      origin-top
      min-w-[500px] sm:min-w-[700px] md:min-w-[900px] lg:min-w-[1100px]
      transition-transform duration-300
    "
                >
                    <Tree
                        lineWidth={"2px"}
                        lineColor={"#e5e7eb"}
                        lineBorderRadius={"12px"}
                        label={
                            <PersonCard
                                name="Tahsan Khan"
                                title="Founder - CEO"
                                office="Boston HQ"
                                img="https://randomuser.me/api/portraits/men/45.jpg"
                            />
                        }
                    >
                        <TreeNode
                            label={
                                <PersonCard
                                    name="Herry Kane"
                                    title="Engineering"
                                    office="London Office"
                                    img="https://randomuser.me/api/portraits/men/32.jpg"
                                />
                            }
                        />
                        <TreeNode
                            label={
                                <PersonCard
                                    name="Herry Brooks"
                                    title="Commercial"
                                    office="London Office"
                                    img="https://randomuser.me/api/portraits/men/24.jpg"
                                />
                            }
                        >
                            <TreeNode
                                label={
                                    <PersonCard
                                        name="Azam Khan"
                                        title="Marketing"
                                        office="Boston HQ"
                                        img="https://randomuser.me/api/portraits/men/41.jpg"
                                    />
                                }
                            />
                            <TreeNode
                                label={
                                    <PersonCard
                                        name="Tim David"
                                        title="HR Management"
                                        office="Boston HQ"
                                        img="https://randomuser.me/api/portraits/men/27.jpg"
                                    />
                                }
                            />
                        </TreeNode>
                        <TreeNode
                            label={
                                <PersonCard
                                    name="David Warner"
                                    title="Finance"
                                    office="Boston HQ"
                                    img="https://randomuser.me/api/portraits/men/18.jpg"
                                />
                            }
                        />
                    </Tree>
                </div>
            </div>


            {/* Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Background Overlay */}
                        <motion.div
                            className="fixed inset-0 bg-black/50 z-40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Centered Modal */}
                        <motion.div
                            className="fixed inset-0 flex items-center justify-center z-50 px-3 sm:px-4"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div
                                className="
            bg-white 
            rounded-2xl 
            shadow-2xl 
            w-full 
            max-w-md 
            sm:max-w-lg 
            md:max-w-xl 
            lg:max-w-2xl 
            p-5 sm:p-6 
            relative 
            overflow-y-auto 
            max-h-[90vh] 
            scrollbar-thin 
            scrollbar-thumb-gray-300 
            scrollbar-track-transparent
          "
                            >
                                {/* Close Button */}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Title */}
                                <h2 className="text-lg sm:text-xl font-semibold mb-6 text-gray-800 text-center">
                                    Create Employee Account
                                </h2>

                                {/* Form */}
                                <form className="space-y-4">
                                    {/* Name Fields */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <InputField icon={<User />} placeholder="First Name" />
                                        <InputField icon={<User />} placeholder="Last Name" />
                                    </div>

                                    {/* Contact Fields */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <InputField icon={<Mail />} placeholder="Email" type="email" />
                                        <InputField icon={<Phone />} placeholder="Phone" type="tel" />
                                    </div>

                                    {/* Password Fields */}
                                    <InputField icon={<Lock />} placeholder="Password" type="password" />
                                    <InputField icon={<Lock />} placeholder="Confirm Password" type="password" />

                                    {/* Buttons */}
                                    <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                                        <button
                                            type="button"
                                            onClick={() => setIsOpen(false)}
                                            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 w-full sm:w-auto"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-6 py-2 rounded-lg bg-[#391D50] text-white hover:bg-[#4e2770] w-full sm:w-auto"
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
    );
}

/* Reusable Input Component */
function InputField({ icon, placeholder, type = "text" }) {
    return (
        <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                {icon}
            </span>
            <input
                type={type}
                placeholder={placeholder}
                className="border border-gray-300 rounded-lg pl-9 pr-3 py-2 w-full focus:ring-2 focus:ring-purple-600 outline-none text-sm"
            />
        </div>
    );
}
