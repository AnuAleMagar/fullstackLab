import React, { createContext, useContext, useState, useEffect } from "react";
import {
  challenges as allChallenges,
  projects as allProjects,
} from "../data/mockData";

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Load from localStorage or use defaults
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("fullStackLab_user");
    return saved
      ? JSON.parse(saved)
      : {
          id: 1,
          username: "CodeMaster",
          avatar: "👨‍💻",
          rank: "Beginner",
          level: 1,
          xp: 250,
          xpToNext: 500,
          coins: 150,
          streak: 5,
          bestStreak: 12,
          totalChallenges: 3,
          totalCoinsEarned: 450,
          timeSpent: 12.5,
          country: "US",
          completedChallenges: [1, 2, 3],
          unlockedProjects: [],
          completedProjects: [],
          transactions: [
            {
              id: 1,
              type: "earn",
              amount: 100,
              description: "Completed Challenge: Bug Fix #1",
              timestamp: new Date(Date.now() - 86400000).toISOString(),
            },
            {
              id: 2,
              type: "earn",
              amount: 150,
              description: "Completed Challenge: Bug Fix #2",
              timestamp: new Date(Date.now() - 43200000).toISOString(),
            },
            {
              id: 3,
              type: "earn",
              amount: 200,
              description: "Completed Challenge: Bug Fix #3",
              timestamp: new Date(Date.now() - 3600000).toISOString(),
            },
          ],
          activityHistory: [
            { date: new Date().toISOString().split("T")[0], completed: true },
            {
              date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
              completed: true,
            },
            {
              date: new Date(Date.now() - 172800000)
                .toISOString()
                .split("T")[0],
              completed: true,
            },
            {
              date: new Date(Date.now() - 259200000)
                .toISOString()
                .split("T")[0],
              completed: true,
            },
            {
              date: new Date(Date.now() - 345600000)
                .toISOString()
                .split("T")[0],
              completed: true,
            },
          ],
        };
  });

  const [coins, setCoins] = useState(user.coins);
  const [coinAnimation, setCoinAnimation] = useState(null);

  // Save to localStorage whenever user changes
  useEffect(() => {
    localStorage.setItem("fullStackLab_user", JSON.stringify(user));
    setCoins(user.coins);
  }, [user]);

  const addCoins = (amount, description) => {
    const newCoins = user.coins + amount;
    setUser((prev) => ({
      ...prev,
      coins: newCoins,
      totalCoinsEarned: prev.totalCoinsEarned + amount,
      transactions: [
        {
          id: Date.now(),
          type: "earn",
          amount,
          description,
          timestamp: new Date().toISOString(),
        },
        ...prev.transactions,
      ],
    }));
    setCoinAnimation({ type: "earn", amount });
    setTimeout(() => setCoinAnimation(null), 2000);
  };

  const spendCoins = (amount, description) => {
    if (user.coins < amount) return false;
    const newCoins = user.coins - amount;
    setUser((prev) => ({
      ...prev,
      coins: newCoins,
      transactions: [
        {
          id: Date.now(),
          type: "spend",
          amount,
          description,
          timestamp: new Date().toISOString(),
        },
        ...prev.transactions,
      ],
    }));
    setCoinAnimation({ type: "spend", amount });
    setTimeout(() => setCoinAnimation(null), 2000);
    return true;
  };

  const completeChallenge = (challengeId) => {
    if (user.completedChallenges.includes(challengeId)) return;

    // Find challenge to get reward
    const challenge = allChallenges.find((c) => c.id === challengeId);
    if (!challenge) return;

    const reward = challenge.coins;
    const xpGain =
      challenge.difficulty === "Easy"
        ? 50
        : challenge.difficulty === "Medium"
        ? 100
        : 200;
    const newXP = user.xp + xpGain;
    const newLevel = newXP >= user.xpToNext ? user.level + 1 : user.level;
    const newXPToNext = newLevel > user.level ? newLevel * 500 : user.xpToNext;

    // Update streak
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];
    const lastActivity = user.activityHistory[0]?.date;
    let newStreak = user.streak;

    if (lastActivity === today) {
      // Already completed today
    } else if (lastActivity === yesterday) {
      newStreak = user.streak + 1;
    } else {
      newStreak = 1;
    }

    const newBestStreak =
      newStreak > user.bestStreak ? newStreak : user.bestStreak;

    setUser((prev) => ({
      ...prev,
      completedChallenges: [...prev.completedChallenges, challengeId],
      totalChallenges: prev.totalChallenges + 1,
      xp: newXP,
      level: newLevel,
      xpToNext: newXPToNext,
      streak: newStreak,
      bestStreak: newBestStreak,
      activityHistory: [
        { date: today, completed: true },
        ...prev.activityHistory.filter((a) => a.date !== today),
      ],
    }));

    // Add coins and create transaction (this will also trigger animation)
    addCoins(reward, `Completed Challenge: ${challenge.title}`);
  };

  const unlockProject = (projectId) => {
    const project = allProjects.find((p) => p.id === projectId);
    if (!project) return false;

    if (user.coins < project.coinsRequired) return false;
    if (user.unlockedProjects.includes(projectId)) return true;

    const success = spendCoins(
      project.coinsRequired,
      `Unlocked Project: ${project.title}`
    );
    if (success) {
      setUser((prev) => ({
        ...prev,
        unlockedProjects: [...prev.unlockedProjects, projectId],
      }));
      return true;
    }
    return false;
  };

  const completeProject = (projectId) => {
    if (user.completedProjects.includes(projectId)) return;

    const project = allProjects.find((p) => p.id === projectId);
    if (!project) return;
    if (!user.unlockedProjects.includes(projectId)) return;

    const reward = project.rewardCoins || project.coinsRequired * 1.5;
    const xpGain =
      project.difficulty === "Easy"
        ? 100
        : project.difficulty === "Medium"
        ? 200
        : 300;
    const newXP = user.xp + xpGain;
    const newLevel = newXP >= user.xpToNext ? user.level + 1 : user.level;
    const newXPToNext = newLevel > user.level ? newLevel * 500 : user.xpToNext;

    // Update streak
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];
    const lastActivity = user.activityHistory[0]?.date;
    let newStreak = user.streak;

    if (lastActivity === today) {
      // Already completed today
    } else if (lastActivity === yesterday) {
      newStreak = user.streak + 1;
    } else {
      newStreak = 1;
    }

    const newBestStreak =
      newStreak > user.bestStreak ? newStreak : user.bestStreak;

    setUser((prev) => ({
      ...prev,
      completedProjects: [...prev.completedProjects, projectId],
      totalChallenges: prev.totalChallenges + 1,
      xp: newXP,
      level: newLevel,
      xpToNext: newXPToNext,
      streak: newStreak,
      bestStreak: newBestStreak,
      activityHistory: [
        { date: today, completed: true },
        ...prev.activityHistory.filter((a) => a.date !== today),
      ],
    }));

    // Add coins and create transaction
    addCoins(reward, `Completed Project: ${project.title}`);
  };

  const updateUserProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const value = {
    user,
    coins,
    coinAnimation,
    addCoins,
    spendCoins,
    completeChallenge,
    unlockProject,
    completeProject,
    updateUserProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
