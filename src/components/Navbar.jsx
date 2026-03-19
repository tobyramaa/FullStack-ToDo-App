// components/Navbar.jsx
import React from "react";

const Navbar = ({ userName, onLogout }) => (
  <div className="bg-cyan-800 text-white px-6 py-3 flex justify-between items-center shadow-md">
    <h2 className="font-bold text-lg">📋 Task Manager</h2>
    <div className="flex items-center gap-4">
      <span className="text-sm">
        Hello, <span className="font-semibold">{userName}</span> 👋
      </span>
      <button
        onClick={onLogout}
        className="bg-white text-cyan-800 text-sm font-medium px-3 py-1 rounded-lg hover:bg-cyan-100 transition-all duration-200"
      >
        Logout
      </button>
    </div>
  </div>
);

export default Navbar;
