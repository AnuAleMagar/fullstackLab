import React from "react";
import { useApp } from "../context/AppContext";

function StreakCalendar() {
  const { user } = useApp();

  // Generate last 365 days
  const generateDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      const activity = user.activityHistory.find((a) => a.date === dateStr);
      days.push({
        date: dateStr,
        completed: activity?.completed || false,
      });
    }
    return days;
  };

  const days = generateDays();
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const getIntensity = (completed) => {
    return completed ? "bg-[#9fef00]" : "bg-[#2a3441]";
  };

  return (
    <div className="bg-[#1a2332] rounded-lg p-6 border border-[#2a3441] shadow-xl">
      <h3 className="text-xl font-bold mb-4 text-[#9fef00]">
        Activity Calendar
      </h3>
      <div className="overflow-x-auto">
        <div className="flex space-x-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col space-y-1">
              {week.map((day) => (
                <div
                  key={day.date}
                  className={`w-3 h-3 rounded ${getIntensity(
                    day.completed
                  )} hover:ring-2 hover:ring-[#9fef00] transition-all`}
                  title={day.date}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
        <span>Less</span>
        <div className="flex space-x-1">
          <div className="w-3 h-3 rounded bg-[#2a3441]"></div>
          <div className="w-3 h-3 rounded bg-[#4a5a6a]"></div>
          <div className="w-3 h-3 rounded bg-[#6a7a8a]"></div>
          <div className="w-3 h-3 rounded bg-[#9fef00]"></div>
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

export default StreakCalendar;
