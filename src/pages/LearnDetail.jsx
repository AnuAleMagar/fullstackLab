import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { challenges } from "../data/mockData";
import {
  FaGithub,
  FaCoins,
  FaClock,
  FaCheckCircle,
  FaArrowLeft,
} from "react-icons/fa";

function LearnDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, completeChallenge } = useApp();
  const challenge = challenges.find((c) => c.id === parseInt(id));

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Challenge not found</h2>
          <button
            onClick={() => navigate("/learn")}
            className="bg-[#9fef00] text-[#141d2b] px-6 py-2 rounded-lg font-bold hover:bg-[#7fcf00] transition-colors"
          >
            Back to Learn
          </button>
        </div>
      </div>
    );
  }

  const isCompleted = user.completedChallenges.includes(challenge.id);
  const difficultyColors = {
    Easy: "bg-green-500/20 text-green-400 border-green-500/50",
    Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    Hard: "bg-red-500/20 text-red-400 border-red-500/50",
  };

  const handleComplete = () => {
    if (!isCompleted) {
      completeChallenge(challenge.id);
      alert(`Congratulations! You earned ${challenge.coins} coins!`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141d2b] via-[#1a1f2e] to-[#141d2b] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/learn")}
          className="flex items-center space-x-2 text-gray-400 hover:text-[#9fef00] mb-6 transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Challenges</span>
        </button>

        <div className="bg-[#1a2332] rounded-lg p-8 border border-[#2a3441] shadow-xl mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-[#9fef00] mb-4">
                {challenge.title}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                    difficultyColors[challenge.difficulty]
                  }`}
                >
                  {challenge.difficulty}
                </span>
                <div className="flex items-center space-x-2 text-gray-400">
                  <FaClock />
                  <span>{challenge.timeEstimate}</span>
                </div>
                <div className="flex items-center space-x-2 text-[#9fef00]">
                  <FaCoins />
                  <span className="font-bold">{challenge.coins} coins</span>
                </div>
              </div>
            </div>
            {isCompleted && (
              <div className="flex items-center space-x-2 text-green-400">
                <FaCheckCircle className="text-2xl" />
                <span className="font-bold">Completed</span>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">Description</h2>
            <p className="text-gray-300 leading-relaxed">
              {challenge.description}
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">
              Learning Objectives
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {challenge.objectives.map((objective, index) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3 text-white">Instructions</h2>
            <div className="bg-[#0f1419] rounded-lg p-4 border border-[#2a3441]">
              <ol className="list-decimal list-inside space-y-2 text-gray-300">
                <li>Fork the GitHub repository using the button below</li>
                <li>Clone the repository to your local machine</li>
                <li>Read the README.md file for detailed instructions</li>
                <li>Identify and fix the bug(s) in the codebase</li>
                <li>Test your solution thoroughly</li>
                <li>
                  Submit your solution (simulated - click Complete Challenge)
                </li>
              </ol>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={challenge.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-[#0f1419] hover:bg-[#1a2332] border border-[#2a3441] hover:border-[#9fef00] text-white px-6 py-3 rounded-lg transition-colors"
            >
              <FaGithub className="text-xl" />
              <span>Fork Repository</span>
            </a>
            <button
              onClick={handleComplete}
              disabled={isCompleted}
              className={`flex-1 px-6 py-3 rounded-lg font-bold transition-colors ${
                isCompleted
                  ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                  : "bg-[#9fef00] hover:bg-[#7fcf00] text-[#141d2b]"
              }`}
            >
              {isCompleted ? "Challenge Completed" : "Complete Challenge"}
            </button>
          </div>
        </div>

        {isCompleted && (
          <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-400">
            <p className="font-semibold">
              ✓ You've completed this challenge and earned {challenge.coins}{" "}
              coins!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearnDetail;
