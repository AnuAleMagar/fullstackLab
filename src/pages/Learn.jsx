import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { challenges } from "../data/mockData";
import {
  FaGithub,
  FaLock,
  FaCheckCircle,
  FaClock,
  FaCoins,
} from "react-icons/fa";

function Learn() {
  const navigate = useNavigate();
  const { user } = useApp();
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-400 border-green-500/50";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "Hard":
        return "bg-red-500/20 text-red-400 border-red-500/50";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/50";
    }
  };

  const getChallengeStatus = (challenge) => {
    if (user.completedChallenges.includes(challenge.id)) {
      return "completed";
    }
    // Check if previous challenges are completed (simple unlock logic)
    const challengeIndex = challenges.findIndex((c) => c.id === challenge.id);
    if (challengeIndex === 0) return "unlocked";
    const prevChallenge = challenges[challengeIndex - 1];
    if (user.completedChallenges.includes(prevChallenge.id)) {
      return "unlocked";
    }
    return "locked";
  };

  const filteredChallenges = challenges.filter((challenge) => {
    const matchesFilter =
      filter === "all" ||
      challenge.difficulty.toLowerCase() === filter.toLowerCase();
    const matchesSearch =
      challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      challenge.topic.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleStartChallenge = (challengeId) => {
    navigate(`/learn/${challengeId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-[#9fef00]">Learn</h1>
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Search challenges..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#1a2332] border border-[#2a3441] rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#9fef00]"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-[#1a2332] border border-[#2a3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#9fef00]"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => {
            const status = getChallengeStatus(challenge);
            const isCompleted = status === "completed";
            const isLocked = status === "locked";

            return (
              <div
                key={challenge.id}
                className={`bg-[#1a2332] rounded-lg p-6 border ${
                  isLocked
                    ? "border-gray-700 opacity-60"
                    : "border-[#2a3441] hover:border-[#9fef00]"
                } shadow-xl transition-all cursor-pointer`}
                onClick={() => !isLocked && handleStartChallenge(challenge.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {challenge.title}
                    </h3>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(
                        challenge.difficulty
                      )}`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>
                  {isLocked ? (
                    <FaLock className="text-gray-500 text-2xl" />
                  ) : isCompleted ? (
                    <FaCheckCircle className="text-green-400 text-2xl" />
                  ) : null}
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {challenge.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <FaClock />
                    <span>{challenge.timeEstimate}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-[#9fef00]">
                    <FaCoins />
                    <span>{challenge.coins} coins</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {!isLocked && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(challenge.githubRepo, "_blank");
                      }}
                      className="flex-1 bg-[#0f1419] hover:bg-[#1a2332] border border-[#2a3441] hover:border-[#9fef00] text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <FaGithub />
                      <span>Fork Repo</span>
                    </button>
                  )}
                  {!isLocked && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartChallenge(challenge.id);
                      }}
                      className="flex-1 bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b] font-bold px-4 py-2 rounded-lg transition-colors"
                    >
                      {isCompleted ? "Review" : "Start"}
                    </button>
                  )}
                  {isLocked && (
                    <div className="w-full text-center text-gray-500 py-2">
                      Complete previous challenges to unlock
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Learn;
