import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  FaCoins,
  FaFire,
  FaCheckCircle,
  FaClock,
  FaUser,
  FaSave,
} from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";

function Profile() {
  const { user, updateUserProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user.username,
    avatar: user.avatar,
  });

  const handleSave = () => {
    updateUserProfile(formData);
    setIsEditing(false);
  };

  const xpPercentage = (user.xp / user.xpToNext) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[#9fef00]">Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* User Info Card */}
            <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#9fef00]">
                  User Information
                </h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b] px-4 py-2 rounded-lg font-bold transition-colors"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Username</label>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) =>
                        setFormData({ ...formData, username: e.target.value })
                      }
                      className="w-full bg-[#0f1419] border border-[#2a3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#9fef00]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">
                      Avatar (Emoji)
                    </label>
                    <input
                      type="text"
                      value={formData.avatar}
                      onChange={(e) =>
                        setFormData({ ...formData, avatar: e.target.value })
                      }
                      className="w-full bg-[#0f1419] border border-[#2a3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#9fef00]"
                      placeholder="👨‍💻"
                    />
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleSave}
                      className="flex items-center space-x-2 bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b] px-6 py-2 rounded-lg font-bold transition-colors"
                    >
                      <FaSave />
                      <span>Save Changes</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          username: user.username,
                          avatar: user.avatar,
                        });
                      }}
                      className="bg-[#1a2332] hover:bg-[#0f1419] border border-[#2a3441] text-white px-6 py-2 rounded-lg font-bold transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-6">
                  <div className="text-6xl">{user.avatar}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {user.username}
                    </h3>
                    <p className="text-gray-400">
                      {user.rank} • Level {user.level}
                    </p>
                    <div className="mt-4">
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
              )}
            </div>

            {/* Stats Card */}
            <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
              <h2 className="text-2xl font-bold mb-6 text-[#9fef00]">
                Statistics
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] text-center">
                  <FaCheckCircle className="text-2xl text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {user.totalChallenges}
                  </div>
                  <div className="text-sm text-gray-400">Challenges</div>
                </div>
                <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] text-center">
                  <FaCoins className="text-2xl text-[#9fef00] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-[#9fef00]">
                    {user.totalCoinsEarned}
                  </div>
                  <div className="text-sm text-gray-400">Total Coins</div>
                </div>
                <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] text-center">
                  <FaFire className="text-2xl text-[#ff6b6b] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-[#ff6b6b]">
                    {user.bestStreak}
                  </div>
                  <div className="text-sm text-gray-400">Best Streak</div>
                </div>
                <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] text-center">
                  <FaClock className="text-2xl text-cyan-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {user.timeSpent}h
                  </div>
                  <div className="text-sm text-gray-400">Time Spent</div>
                </div>
              </div>
            </div>

            {/* Transaction History */}
            <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
              <h2 className="text-2xl font-bold mb-6 text-[#9fef00]">
                Transaction History
              </h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {user.transactions.length > 0 ? (
                  user.transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 bg-[#0f1419] rounded-lg border border-[#2a3441] hover:border-[#9fef00] transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-full ${
                            transaction.type === "earn"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          <FaCoins className="text-lg" />
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            {transaction.description}
                          </p>
                          <p className="text-sm text-gray-400">
                            {new Date(transaction.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`font-bold text-lg ${
                          transaction.type === "earn"
                            ? "text-[#9fef00]"
                            : "text-red-400"
                        }`}
                      >
                        {transaction.type === "earn" ? "+" : "-"}
                        {transaction.amount} coins
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-center py-8">
                    No transactions yet
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Stats */}
            <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-[#9fef00]">
                Current Status
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Coins</span>
                  <span className="font-bold text-[#9fef00]">{user.coins}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Streak</span>
                  <span className="font-bold text-[#ff6b6b]">
                    {user.streak} days
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Level</span>
                  <span className="font-bold text-white">{user.level}</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-[#9fef00]">
                Achievements
              </h3>
              <div className="space-y-3">
                {user.totalChallenges >= 1 && (
                  <div className="flex items-center space-x-3 p-3 bg-[#0f1419] rounded-lg border border-[#2a3441]">
                    <FaCheckCircle className="text-green-400 text-xl" />
                    <span className="text-sm text-gray-300">
                      First Challenge
                    </span>
                  </div>
                )}
                {user.streak >= 7 && (
                  <div className="flex items-center space-x-3 p-3 bg-[#0f1419] rounded-lg border border-[#2a3441]">
                    <FaFire className="text-[#ff6b6b] text-xl" />
                    <span className="text-sm text-gray-300">7 Day Streak</span>
                  </div>
                )}
                {user.streak >= 30 && (
                  <div className="flex items-center space-x-3 p-3 bg-[#0f1419] rounded-lg border border-[#2a3441]">
                    <GiTrophyCup className="text-yellow-400 text-xl" />
                    <span className="text-sm text-gray-300">30 Day Streak</span>
                  </div>
                )}
                {user.totalCoinsEarned >= 1000 && (
                  <div className="flex items-center space-x-3 p-3 bg-[#0f1419] rounded-lg border border-[#2a3441]">
                    <FaCoins className="text-[#9fef00] text-xl" />
                    <span className="text-sm text-gray-300">
                      Coin Collector
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
