import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  leaderboardLocal,
  leaderboardGlobal,
  countryFlags,
} from "../data/mockData";
import {
  FaTrophy,
  FaMedal,
  FaCoins,
  FaFire,
  FaCheckCircle,
} from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";

function Leaderboard() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState("local");
  const [timeframe, setTimeframe] = useState("all-time");

  const currentLeaderboard =
    activeTab === "local" ? leaderboardLocal : leaderboardGlobal;
  const currentUserRank = currentLeaderboard.findIndex(
    (entry) => entry.username === user.username
  );

  const getRankIcon = (rank) => {
    if (rank === 1) return <FaTrophy className="text-yellow-400 text-2xl" />;
    if (rank === 2) return <FaMedal className="text-gray-300 text-2xl" />;
    if (rank === 3) return <FaMedal className="text-orange-400 text-2xl" />;
    return <span className="text-gray-400 font-bold">#{rank}</span>;
  };

  const getPodiumClass = (rank) => {
    if (rank === 1)
      return "bg-gradient-to-b from-yellow-500/20 to-transparent border-yellow-500/50";
    if (rank === 2)
      return "bg-gradient-to-b from-gray-400/20 to-transparent border-gray-400/50";
    if (rank === 3)
      return "bg-gradient-to-b from-orange-500/20 to-transparent border-orange-500/50";
    return "bg-[#1a2332] border-[#2a3441]";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#9fef00]">Leaderboard</h1>

        {/* Tabs */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => setActiveTab("local")}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === "local"
                ? "bg-[#9fef00] text-[#141d2b]"
                : "bg-[#1a2332] text-gray-400 hover:text-white border border-[#2a3441]"
            }`}
          >
            Local
          </button>
          <button
            onClick={() => setActiveTab("global")}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === "global"
                ? "bg-[#9fef00] text-[#141d2b]"
                : "bg-[#1a2332] text-gray-400 hover:text-white border border-[#2a3441]"
            }`}
          >
            Global
          </button>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="ml-auto bg-[#1a2332] border border-[#2a3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#9fef00]"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="all-time">All-Time</option>
          </select>
        </div>

        {/* Top 3 Podium */}
        {currentLeaderboard.length >= 3 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* 2nd Place */}
            <div
              className={`${getPodiumClass(
                2
              )} rounded-lg p-6 border-2 text-center transform translate-y-4`}
            >
              <div className="text-4xl mb-2">
                {currentLeaderboard[1].avatar}
              </div>
              <div className="text-2xl mb-2">{getRankIcon(2)}</div>
              <h3 className="font-bold text-lg mb-1">
                {currentLeaderboard[1].username}
              </h3>
              {activeTab === "global" && (
                <div className="text-2xl mb-2">
                  {countryFlags[currentLeaderboard[1].country]}
                </div>
              )}
              <div className="flex items-center justify-center space-x-1 text-[#9fef00] mb-1">
                <FaCoins />
                <span className="font-bold">{currentLeaderboard[1].coins}</span>
              </div>
              <div className="text-sm text-gray-400">
                {currentLeaderboard[1].challenges} challenges
              </div>
            </div>

            {/* 1st Place */}
            <div
              className={`${getPodiumClass(
                1
              )} rounded-lg p-6 border-2 text-center`}
            >
              <div className="text-5xl mb-2">
                {currentLeaderboard[0].avatar}
              </div>
              <div className="text-3xl mb-2">{getRankIcon(1)}</div>
              <h3 className="font-bold text-xl mb-1">
                {currentLeaderboard[0].username}
              </h3>
              {activeTab === "global" && (
                <div className="text-2xl mb-2">
                  {countryFlags[currentLeaderboard[0].country]}
                </div>
              )}
              <div className="flex items-center justify-center space-x-1 text-[#9fef00] mb-1">
                <FaCoins />
                <span className="font-bold text-lg">
                  {currentLeaderboard[0].coins}
                </span>
              </div>
              <div className="text-sm text-gray-400">
                {currentLeaderboard[0].challenges} challenges
              </div>
            </div>

            {/* 3rd Place */}
            <div
              className={`${getPodiumClass(
                3
              )} rounded-lg p-6 border-2 text-center transform translate-y-4`}
            >
              <div className="text-4xl mb-2">
                {currentLeaderboard[2].avatar}
              </div>
              <div className="text-2xl mb-2">{getRankIcon(3)}</div>
              <h3 className="font-bold text-lg mb-1">
                {currentLeaderboard[2].username}
              </h3>
              {activeTab === "global" && (
                <div className="text-2xl mb-2">
                  {countryFlags[currentLeaderboard[2].country]}
                </div>
              )}
              <div className="flex items-center justify-center space-x-1 text-[#9fef00] mb-1">
                <FaCoins />
                <span className="font-bold">{currentLeaderboard[2].coins}</span>
              </div>
              <div className="text-sm text-gray-400">
                {currentLeaderboard[2].challenges} challenges
              </div>
            </div>
          </div>
        )}

        {/* Rest of Leaderboard */}
        <div className="bg-[#1a2332] rounded-lg border border-[#2a3441] shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0f1419] border-b border-[#2a3441]">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                    Coins
                  </th>
                  <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                    Challenges
                  </th>
                  <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                    Streak
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentLeaderboard.slice(3).map((entry, index) => {
                  const rank = index + 4;
                  const isCurrentUser = entry.username === user.username;
                  return (
                    <tr
                      key={entry.rank}
                      className={`border-b border-[#2a3441] hover:bg-[#0f1419] transition-colors ${
                        isCurrentUser ? "bg-[#9fef00]/10 border-[#9fef00]" : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className="text-gray-400 font-bold">#{rank}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{entry.avatar}</span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-white">
                                {entry.username}
                                {isCurrentUser && (
                                  <span className="ml-2 text-[#9fef00]">
                                    (You)
                                  </span>
                                )}
                              </span>
                              {activeTab === "global" && (
                                <span className="text-xl">
                                  {countryFlags[entry.country]}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 text-[#9fef00]">
                          <FaCoins />
                          <span className="font-bold">{entry.coins}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 text-gray-300">
                          <FaCheckCircle />
                          <span>{entry.challenges}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 text-[#ff6b6b]">
                          <FaFire />
                          <span>{entry.streak}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Current User Highlight */}
        {currentUserRank >= 0 && currentUserRank < 3 && (
          <div className="mt-6 bg-[#9fef00]/10 border border-[#9fef00] rounded-lg p-4 text-center">
            <p className="text-[#9fef00] font-semibold">
              🎉 Congratulations! You're in the top 3!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Leaderboard;
