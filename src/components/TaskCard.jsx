// components/TaskCard.jsx
import React from "react";

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H7.084a3 3 0 0 1-2.991-2.77L3.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.06-1.06l-3.773 3.773-1.293-1.293a.75.75 0 0 0-1.061 1.06l1.821 1.822a.75.75 0 0 0 1.06 0l4.306-4.302Z" clipRule="evenodd" />
  </svg>
);

const TaskCard = ({ task, onToggle, onDelete }) => (
  <div className="bg-white p-3 rounded-lg shadow flex justify-between items-center transition-all duration-300 hover:scale-[1.02]">
    <div>
      <span
        className={`font-medium cursor-pointer ${task.completed ? "line-through text-gray-400" : ""}`}
        onClick={() => onToggle(task)}
      >
        {task.title}
      </span>
      <p className="text-xs text-gray-500">
        {new Date(task.createdAt).toLocaleString()}
      </p>
    </div>

    <div className="flex items-center gap-2">
      <button
        onClick={() => onToggle(task)}
        className="text-green-600 hover:text-green-800"
        title="Complete Task"
      >
        <CheckIcon />
      </button>
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-600 hover:text-red-800"
        title="Delete Task"
      >
        <TrashIcon />
      </button>
    </div>
  </div>
);

export default TaskCard;
