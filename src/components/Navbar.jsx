import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { FaBars, FaCoins, FaUser } from "react-icons/fa";
import Sidebar from "./Sidebar";
import CoinAnimation from "./CoinAnimation";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { coins, coinAnimation } = useApp();

  return (
    <>
      <nav className="bg-[#141d2b] text-white shadow-lg border-b border-[#2a3441] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            {/* Sidebar Toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden mr-4 text-gray-400 hover:text-[#9fef00] transition-colors"
            >
              <FaBars className="text-xl" />
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center">
              <span className="text-xl font-semibold text-[#9fef00]">
                expertHub
              </span>
            </Link>

            {/* Coin Counter */}
            <div className="ml-auto flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-[#1a2332] px-4 py-2 rounded-lg border border-[#2a3441]">
                <FaCoins className="text-[#9fef00] text-lg" />
                <span className="font-bold text-[#9fef00]">{coins}</span>
                <span className="text-gray-400 text-sm">coins</span>
              </div>
              <Link
                to="/profile"
                className="text-gray-400 hover:text-[#9fef00] transition-colors"
              >
                <FaUser className="text-xl" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <CoinAnimation animation={coinAnimation} />
    </>
  );
}

export default Navbar;
