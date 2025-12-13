import React from "react";
import { useApp } from "../context/AppContext";
import {
  FaFire,
  FaCoins,
  FaTrophy,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";
import StreakCalendar from "../components/StreakCalendar";

function Dashboard() {
  const { user } = useApp();
  const xpPercentage = (user.xp / user.xpToNext) * 100;

  // Get recent activity (last 5 transactions)
  const recentActivity = user.transactions.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#9fef00]">Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* User Profile Card */}
          <div className="lg:col-span-2 bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
            <div className="flex items-center space-x-6 mb-6">
              <div className="text-6xl">{user.avatar}</div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-[#9fef00]">
                  {user.username}
                </h2>
                <p className="text-gray-400">
                  {user.rank} • Level {user.level}
                </p>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-400">XP Progress</span>
                    <span className="text-[#9fef00]">
                      {user.xp} / {user.xpToNext} XP
                    </span>
                  </div>
                  <div className="w-full bg-[#0f1419] rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#9fef00] to-[#7fcf00] transition-all duration-500"
                      style={{ width: `${xpPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441]">
                <div className="flex items-center space-x-2 text-[#9fef00] mb-2">
                  <FaCoins className="text-xl" />
                  <span className="text-2xl font-bold">{user.coins}</span>
                </div>
                <p className="text-sm text-gray-400">Coins Balance</p>
              </div>
              <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441]">
                <div className="flex items-center space-x-2 text-[#ff6b6b] mb-2">
                  <FaFire className="text-xl" />
                  <span className="text-2xl font-bold">{user.streak}</span>
                </div>
                <p className="text-sm text-gray-400">Day Streak</p>
              </div>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-[#9fef00]">
              Stats Overview
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-400">
                  <FaCheckCircle />
                  <span>Challenges</span>
                </div>
                <span className="font-bold text-white">
                  {user.totalChallenges}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-400">
                  <FaCoins />
                  <span>Total Coins</span>
                </div>
                <span className="font-bold text-[#9fef00]">
                  {user.totalCoinsEarned}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-400">
                  <FaFire />
                  <span>Best Streak</span>
                </div>
                <span className="font-bold text-[#ff6b6b]">
                  {user.bestStreak}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-400">
                  <FaClock />
                  <span>Time Spent</span>
                </div>
                <span className="font-bold text-white">{user.timeSpent}h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity Feed */}
          <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-[#9fef00]">
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-4 bg-[#0f1419] rounded-lg border border-[#2a3441] hover:border-[#9fef00] transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded-full ${
                          activity.type === "earn"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {activity.type === "earn" ? (
                          <FaCoins className="text-lg" />
                        ) : (
                          <FaCoins className="text-lg" />
                        )}
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          {activity.description}
                        </p>
                        <p className="text-sm text-gray-400">
                          {new Date(activity.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`font-bold text-lg ${
                        activity.type === "earn"
                          ? "text-[#9fef00]"
                          : "text-red-400"
                      }`}
                    >
                      {activity.type === "earn" ? "+" : "-"}
                      {activity.amount} coins
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-8">
                  No activity yet
                </p>
              )}
            </div>
          </div>

          {/* Streak Calendar */}
          <StreakCalendar />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
