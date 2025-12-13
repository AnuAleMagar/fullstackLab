import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { projects } from "../data/mockData";
import {
  FaCoins,
  FaClock,
  FaLock,
  FaUnlock,
  FaArrowLeft,
  FaCheckCircle,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";
import RepositorySetup from "../components/RepositorySetup";

function PracticeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, unlockProject, completeProject } = useApp();
  const project = projects.find((p) => p.id === parseInt(id));
  const [expandedMilestones, setExpandedMilestones] = useState({});

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project not found</h2>
          <button
            onClick={() => navigate("/practice")}
            className="bg-[#9fef00] text-[#141d2b] px-6 py-2 rounded-lg font-bold hover:bg-[#7fcf00] transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const isUnlocked = user.unlockedProjects.includes(project.id);
  const isCompleted = user.completedProjects?.includes(project.id);
  const canAfford = user.coins >= project.coinsRequired;
  const difficultyColors = {
    Easy: "bg-green-500/20 text-green-400 border-green-500/50",
    Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    Hard: "bg-red-500/20 text-red-400 border-red-500/50",
  };

  const handleUnlock = () => {
    if (!canAfford) {
      alert(
        `You need ${project.coinsRequired} coins to unlock this project. You have ${user.coins} coins.`
      );
      return;
    }
    if (
      window.confirm(`Unlock this project for ${project.coinsRequired} coins?`)
    ) {
      const success = unlockProject(project.id);
      if (success) {
        alert("Project unlocked! You can now access it.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/practice")}
          className="flex items-center space-x-2 text-gray-400 hover:text-[#9fef00] mb-6 transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Projects</span>
        </button>

        <div className="bg-[#1a2332] rounded-lg p-8 border border-[#2a3441] shadow-xl mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-[#9fef00] mb-4">
                {project.title}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                    difficultyColors[project.difficulty]
                  }`}
                >
                  {project.difficulty}
                </span>
                <div className="flex items-center space-x-2 text-gray-400">
                  <FaClock />
                  <span>{project.timeEstimate}</span>
                </div>
                {!isUnlocked && (
                  <div className="flex items-center space-x-2 text-[#9fef00]">
                    <FaCoins />
                    <span className="font-bold">
                      {project.coinsRequired} coins
                    </span>
                  </div>
                )}
              </div>
            </div>
            {isCompleted ? (
              <div className="flex items-center space-x-2 text-green-400">
                <FaCheckCircle className="text-2xl" />
                <span className="font-bold">Completed</span>
              </div>
            ) : isUnlocked ? (
              <div className="flex items-center space-x-2 text-[#9fef00]">
                <FaUnlock className="text-2xl" />
                <span className="font-bold">Unlocked</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-gray-500">
                <FaLock className="text-2xl" />
                <span className="font-bold">Locked</span>
              </div>
            )}
          </div>

          {/* Problem/Why Build Section */}
          {project.problem && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-3 text-[#9fef00]">
                Why Build This?
              </h2>
              <div className="bg-gradient-to-r from-[#9fef00]/10 to-transparent border-l-4 border-[#9fef00] rounded-lg p-6">
                <p className="text-gray-200 leading-relaxed text-lg">
                  {project.problem}
                </p>
              </div>
            </div>
          )}

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">Description</h2>
            <p className="text-gray-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">
              What You'll Build
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {project.whatYoullBuild.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[#0f1419] border border-[#2a3441] rounded text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">
              Prerequisites
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {project.prerequisites.map((prereq, index) => (
                <li key={index}>{prereq}</li>
              ))}
            </ul>
          </div>

          {/* User Stories */}
          {project.userStories && project.userStories.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-3 text-white">
                User Stories
              </h2>
              <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441]">
                <ul className="space-y-2 text-gray-300">
                  {project.userStories.map((story, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-[#9fef00] mr-2">•</span>
                      <span>{story}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Milestones with Toggle */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">Milestones</h2>
            <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] space-y-2">
              {project.milestones.map((milestone, index) => {
                const isExpanded = expandedMilestones[index];
                const milestoneTitle =
                  typeof milestone === "string" ? milestone : milestone.title;
                const subtopics =
                  typeof milestone === "object" && milestone.subtopics
                    ? milestone.subtopics
                    : null;

                return (
                  <div
                    key={index}
                    className="border-b border-[#2a3441] last:border-b-0 pb-2 last:pb-0"
                  >
                    <button
                      onClick={() =>
                        setExpandedMilestones((prev) => ({
                          ...prev,
                          [index]: !prev[index],
                        }))
                      }
                      className="w-full flex items-center justify-between text-left py-2 hover:bg-[#1a2332] rounded-lg px-2 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-[#9fef00] font-bold">
                          {index + 1}.
                        </span>
                        <span className="text-gray-300 font-medium">
                          {milestoneTitle}
                        </span>
                      </div>
                      {subtopics && (
                        <div className="text-gray-400">
                          {isExpanded ? <FaChevronDown /> : <FaChevronRight />}
                        </div>
                      )}
                    </button>
                    {subtopics && isExpanded && (
                      <div className="ml-8 mt-2 space-y-1">
                        {subtopics.map((subtopic, subIndex) => (
                          <div
                            key={subIndex}
                            className="flex items-start text-gray-400 text-sm"
                          >
                            <span className="text-[#9fef00] mr-2">▸</span>
                            <span>{subtopic}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {isUnlocked ? (
            <>
              {/* Repository Setup */}
              <RepositorySetup
                repoUrl={project.githubRepo}
                repoName={`fullstacklab-${project.title
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              />
              {!isCompleted && (
                <div className="mb-4 bg-[#9fef00]/10 border border-[#9fef00]/50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#9fef00] font-semibold mb-1">
                        Complete this project to earn {project.rewardCoins}{" "}
                        coins!
                      </p>
                      <p className="text-gray-400 text-sm">
                        You spent {project.coinsRequired} coins to unlock, earn{" "}
                        {project.rewardCoins} coins back plus more!
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        completeProject(project.id);
                        alert(
                          `Congratulations! You earned ${project.rewardCoins} coins for completing this project!`
                        );
                      }}
                      className="bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b] font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Complete Project
                    </button>
                  </div>
                </div>
              )}
              {isCompleted && (
                <div className="mb-4 bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-400">
                  <p className="font-semibold">
                    ✓ You've completed this project and earned{" "}
                    {project.rewardCoins} coins!
                  </p>
                </div>
              )}
              <div className="flex items-center justify-end">
                <button
                  onClick={() => window.open(project.githubRepo, "_blank")}
                  className="bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b] font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  {isCompleted ? "View Repository" : "Start Building"}
                </button>
              </div>
            </>
          ) : (
            <div className="bg-[#0f1419] rounded-lg p-6 border border-[#2a3441]">
              <div className="text-center mb-4">
                <FaLock className="text-4xl text-gray-500 mx-auto mb-2" />
                <p className="text-gray-400 mb-2">
                  This project is locked. Unlock it to access the full content
                  and GitHub repository.
                </p>
                <p className="text-[#9fef00] font-bold text-xl mb-4">
                  {project.coinsRequired} coins required
                </p>
                <p className="text-gray-400 text-sm mb-4">
                  Your balance: {user.coins} coins
                </p>
              </div>
              <button
                onClick={handleUnlock}
                disabled={!canAfford}
                className={`w-full px-6 py-3 rounded-lg font-bold transition-colors ${
                  canAfford
                    ? "bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b]"
                    : "bg-gray-700 text-gray-400 cursor-not-allowed"
                }`}
              >
                {canAfford
                  ? `Unlock with ${project.coinsRequired} coins`
                  : `Need ${project.coinsRequired - user.coins} more coins`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PracticeDetail;
