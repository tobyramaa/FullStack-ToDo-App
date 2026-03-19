// components/FilterBar.jsx
import React from "react";

const FILTERS = ["All", "Pending", "Completed"];

const FilterBar = ({ filter, setFilter, search, setSearch, sort, setSort }) => (
  <div className="flex flex-col gap-3">
    {/* Search */}
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">🔍</span>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
        className="w-full border rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
      />
      {search && (
        <button
          onClick={() => setSearch("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
        >
          ✕
        </button>
      )}
    </div>

    {/* Filter pills + Sort */}
    <div className="flex items-center justify-between gap-2 flex-wrap">
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200
              ${filter === f
                ? "bg-cyan-600 text-white"
                : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-100"
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="text-sm border border-gray-300 rounded-lg px-2 py-1 text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="az">A → Z</option>
        <option value="za">Z → A</option>
      </select>
    </div>
  </div>
);

export default FilterBar;
