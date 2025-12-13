import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaCode,
  FaTrophy,
  FaUser,
  FaFlask,
} from "react-icons/fa";

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: FaHome, label: "Dashboard" },
    { path: "/learn", icon: FaBook, label: "Practice" },
    { path: "/practice", icon: FaCode, label: "Projects" },
    { path: "/leaderboard", icon: FaTrophy, label: "Leaderboard" },
    { path: "/profile", icon: FaUser, label: "Profile" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#1a2332] border-r border-[#2a3441] z-50 transform transition-transform duration-300 ease-in-out overflow-x-hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="p-6 overflow-x-hidden">
          <Link to="/" className="flex items-center space-x-2 mb-8 min-w-0">
            <FaFlask className="text-[#9fef00] text-2xl flex-shrink-0" />
            <h2 className="text-2xl font-bold text-[#9fef00] whitespace-nowrap">
              FullStackLab
            </h2>
          </Link>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    active
                      ? "bg-[#9fef00] text-[#141d2b] font-semibold"
                      : "text-gray-400 hover:text-white hover:bg-[#0f1419]"
                  }`}
                >
                  <Icon className="text-xl" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
