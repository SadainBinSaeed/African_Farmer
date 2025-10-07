import React from "react";
import {
  FaUser,
  FaBell,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaLock,
  FaBullhorn,
  FaSignOutAlt,
  FaChevronRight,
  FaWifi,
} from "react-icons/fa";

export default function ProfilePage() {
  const menuItems = [
    { icon: <FaUser />, label: "Personal Info" },
    { icon: <FaBell />, label: "Notifications" },
    { icon: <FaMapMarkerAlt />, label: "Addresses" },
    { icon: <FaShieldAlt />, label: "Login and Security" },
    { icon: <FaLock />, label: "Notification Settings" },
    { icon: <FaBullhorn />, label: "Marketing Preferences" },
    { icon: <FaSignOutAlt />, label: "Logout" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center font-sans">
      {/* 🔝 Header */}
      <div className="w-full bg-white py-4 text-center border-b border-gray-200">
        <h1 className="text-lg font-semibold">Profile</h1>
      </div>

      {/* 👤 User Info */}
      <div className="w-full bg-white flex flex-col items-center py-6 border-b border-gray-200">
        <div className="w-20 h-20 rounded-full bg-green-900 text-white flex items-center justify-center text-3xl font-bold">
          YM
        </div>
        <p className="mt-3 text-gray-800 font-medium text-lg">Y M</p>
      </div>

      {/* 📋 Menu List */}
      <div className="w-full bg-gray-100 py-2 mt-2">
        <ul className="w-full max-w-md mx-auto">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-gray-200 rounded-md px-4 py-3 mb-2 hover:bg-gray-300 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 text-gray-800">
                <span className="text-lg">{item.icon}</span>
                <span className="text-base font-medium">{item.label}</span>
              </div>
              <FaChevronRight className="text-gray-500" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
