import React, { useState } from "react";
import { FaCopy, FaCircle } from "react-icons/fa";

function RepositorySetup({ repoUrl, repoName }) {
  const [copiedStep, setCopiedStep] = useState(null);

  const cloneCommand = `git clone ${repoUrl} ${repoName}`;
  const cdCommand = `cd ${repoName}`;
  const commitCommand = `git commit --allow-empty -m 'test'`;
  const pushCommand = `git push origin main`;

  const copyToClipboard = (text, step) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(step);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <div className="bg-[#1a2332] rounded-lg p-8 border border-[#2a3441] shadow-xl mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Repository Setup</h2>
        <span className="px-3 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/50 rounded-full text-sm font-semibold">
          In-progress
        </span>
      </div>

      <p className="text-gray-300 mb-6">
        We've prepared a starter repository with some JavaScript code for you.
      </p>

      {/* Step 1: Clone the repository */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">
          1. Clone the repository:
        </h3>
        <div className="flex items-start gap-3">
          <div className="flex-1 bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] font-mono text-sm">
            <div className="text-gray-300 mb-2">
              <span className="text-[#9fef00]">$</span> {cloneCommand}
            </div>
            <div className="text-gray-300">
              <span className="text-[#9fef00]">$</span> {cdCommand}
            </div>
          </div>
          <button
            onClick={() =>
              copyToClipboard(`${cloneCommand}\n${cdCommand}`, "clone")
            }
            className="flex-shrink-0 p-3 bg-[#0f1419] hover:bg-[#1a2332] border border-[#2a3441] hover:border-[#9fef00] rounded-lg transition-colors"
            title="Copy commands"
          >
            {copiedStep === "clone" ? (
              <span className="text-[#9fef00] text-sm">Copied!</span>
            ) : (
              <FaCopy className="text-gray-400 hover:text-[#9fef00]" />
            )}
          </button>
        </div>
      </div>

      {/* Step 2: Push an empty commit */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">
          2. Push an empty commit:
        </h3>
        <div className="flex items-start gap-3">
          <div className="flex-1 bg-[#0f1419] rounded-lg p-4 border border-[#2a3441] font-mono text-sm">
            <div className="text-gray-300 mb-2">
              <span className="text-[#9fef00]">$</span> {commitCommand}
            </div>
            <div className="text-gray-300">
              <span className="text-[#9fef00]">$</span> {pushCommand}
            </div>
          </div>
          <button
            onClick={() =>
              copyToClipboard(`${commitCommand}\n${pushCommand}`, "push")
            }
            className="flex-shrink-0 p-3 bg-[#0f1419] hover:bg-[#1a2332] border border-[#2a3441] hover:border-[#9fef00] rounded-lg transition-colors"
            title="Copy commands"
          >
            {copiedStep === "push" ? (
              <span className="text-[#9fef00] text-sm">Copied!</span>
            ) : (
              <FaCopy className="text-gray-400 hover:text-[#9fef00]" />
            )}
          </button>
        </div>
      </div>

      {/* Status message */}
      <div className="flex items-center space-x-2 mb-6 text-yellow-400">
        <FaCircle className="text-xs animate-pulse" />
        <span className="text-sm">Listening for a git push...</span>
      </div>

      {/* Help section */}
      <div className="border-t border-[#2a3441] pt-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">Need help?</h3>
        <div className="space-y-2">
          <a
            href="#"
            className="block text-[#9fef00] hover:text-[#7fcf00] text-sm transition-colors"
          >
            Not sure how to run git commands
          </a>
          <a
            href="#"
            className="block text-[#9fef00] hover:text-[#7fcf00] text-sm transition-colors"
          >
            Running into issues with the git clone step
          </a>
        </div>
      </div>
    </div>
  );
}

export default RepositorySetup;
