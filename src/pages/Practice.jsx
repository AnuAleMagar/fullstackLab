import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { projects } from "../data/mockData";
import {
  FaLock,
  FaUnlock,
  FaClock,
  FaCoins,
  FaCheckCircle,
} from "react-icons/fa";

function Practice() {
  const navigate = useNavigate();
  const { user, unlockProject } = useApp();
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

  const filteredProjects = projects.filter((project) => {
    const matchesFilter =
      filter === "all" ||
      project.difficulty.toLowerCase() === filter.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.techStack.some((tech) =>
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesFilter && matchesSearch;
  });

  const handleUnlock = (projectId, coinsRequired) => {
    if (user.coins < coinsRequired) {
      alert(
        `You need ${coinsRequired} coins to unlock this project. You have ${user.coins} coins.`
      );
      return;
    }
    if (window.confirm(`Unlock this project for ${coinsRequired} coins?`)) {
      const success = unlockProject(projectId);
      if (success) {
        alert("Project unlocked! You can now access it.");
      }
    }
  };

  const handleStartProject = (projectId) => {
    navigate(`/practice/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-[#9fef00]">Projects</h1>
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Search projects..."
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
          {filteredProjects.map((project) => {
            const isUnlocked = user.unlockedProjects.includes(project.id);
            const isCompleted = user.completedProjects?.includes(project.id);
            const canAfford = user.coins >= project.coinsRequired;

            return (
              <div
                key={project.id}
                className={`bg-[#1a2332] rounded-lg p-6 border ${
                  isUnlocked
                    ? "border-[#2a3441] hover:border-[#9fef00]"
                    : "border-gray-700"
                } shadow-xl transition-all`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(
                        project.difficulty
                      )}`}
                    >
                      {project.difficulty}
                    </span>
                  </div>
                  {isCompleted ? (
                    <FaCheckCircle className="text-green-400 text-2xl" />
                  ) : isUnlocked ? (
                    <FaUnlock className="text-[#9fef00] text-2xl" />
                  ) : (
                    <FaLock className="text-gray-500 text-2xl" />
                  )}
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-[#0f1419] border border-[#2a3441] rounded text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-1 bg-[#0f1419] border border-[#2a3441] rounded text-xs text-gray-400">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <FaClock />
                    <span>{project.timeEstimate}</span>
                  </div>
                  {!isUnlocked && (
                    <div className="flex items-center space-x-1 text-[#9fef00]">
                      <FaCoins />
                      <span>{project.coinsRequired} coins</span>
                    </div>
                  )}
                  {isUnlocked && !isCompleted && (
                    <div className="flex items-center space-x-1 text-green-400">
                      <FaCoins />
                      <span>Earn {project.rewardCoins} coins</span>
                    </div>
                  )}
                  {isCompleted && (
                    <div className="flex items-center space-x-1 text-green-400">
                      <FaCheckCircle />
                      <span>Completed</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  {isUnlocked ? (
                    <button
                      onClick={() => handleStartProject(project.id)}
                      className="w-full bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b] font-bold px-4 py-2 rounded-lg transition-colors"
                    >
                      Start Project
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        handleUnlock(project.id, project.coinsRequired)
                      }
                      disabled={!canAfford}
                      className={`w-full px-4 py-2 rounded-lg font-bold transition-colors ${
                        canAfford
                          ? "bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b]"
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {canAfford
                        ? `Unlock with ${project.coinsRequired} coins`
                        : `Need ${project.coinsRequired} coins`}
                    </button>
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

export default Practice;
