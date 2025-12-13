import React from "react";
import { FaUser } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-[#141414] text-white shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 relative">
          <div className="flex items-center">
            <span className="text-xl font-semibold text-white">expertHub</span>
          </div>
          <div className="flex items-center space-x-6 absolute left-1/2 transform -translate-x-1/2">
            <a
              href="#"
              className="hover:text-[#00ff88] transition-colors text-gray-300"
            >
              Learn
            </a>
            <a
              href="#"
              className="hover:text-[#00ff88] transition-colors text-gray-300"
            >
              Practice
            </a>
          </div>
          <div className="flex items-center ml-auto">
            <a
              href="#"
              className="hover:text-[#00ff88] transition-colors text-gray-300"
            >
              <FaUser className="text-xl" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
