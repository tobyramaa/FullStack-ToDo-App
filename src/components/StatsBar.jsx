// components/StatsBar.jsx
import React from "react";

const StatsBar = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-slate-300 rounded-xl p-4 shadow">
      <div className="flex justify-around mb-3">
        <div className="flex flex-col items-center">
          <span className="text-xl font-bold text-cyan-800">{total}</span>
          <span className="text-xs text-gray-500">Total</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl font-bold text-green-600">{completed}</span>
          <span className="text-xs text-gray-500">Completed</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl font-bold text-amber-500">{pending}</span>
          <span className="text-xs text-gray-500">Pending</span>
        </div>
      </div>
      <div className="w-full h-2 bg-white rounded-full overflow-hidden">
        <div
          className="h-full bg-cyan-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 text-right mt-1">{pct}% done</p>
    </div>
  );
};

export default StatsBar;
