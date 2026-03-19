// pages/TasksPage.jsx
import React, { useState, useEffect, useMemo } from "react";
import Navbar from "../components/Navbar";
import InputField from "../components/InputField";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";
import StatsBar from "../components/StatsBar";
import { fetchTasks, createTask } from "../services/taskService";

const PAGE_SIZE = 8;

const TasksPage = ({ user, token, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  // Fetch tasks on mount
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchTasks(token);
        setTasks(data);
      } catch {
        setError("Failed to fetch tasks");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  // Reset page on filter/search/sort change
  useEffect(() => { setPage(1); }, [filter, search, sort]);

  // Derived task list
  const processedTasks = useMemo(() => {
    let result = [...tasks];
    if (filter === "Completed") result = result.filter((t) => t.completed);
    if (filter === "Pending") result = result.filter((t) => !t.completed);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }
    result.sort((a, b) => {
      if (sort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sort === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "za") return b.title.localeCompare(a.title);
      return 0;
    });
    return result;
  }, [tasks, filter, search, sort]);

  const totalPages = Math.max(1, Math.ceil(processedTasks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedTasks = processedTasks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(""), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    setTasks((prev) => [createTask(taskTitle.trim()), ...prev]);
    setTaskTitle("");
    showSuccess("Task added!");
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleToggle = (task) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="min-h-screen bg-cyan-700">
      <Navbar userName={user.name} onLogout={onLogout} />

      <div className="flex items-start justify-center py-10 px-4">
        <div className="bg-slate-300 shadow-lg rounded-xl p-6 w-full max-w-md flex flex-col gap-5">

          {/* Stats */}
          {!loading && <StatsBar tasks={tasks} />}

          {/* Add task */}
          <div>
            <h1 className="text-2xl font-bold mb-4 text-center text-cyan-800">My Tasks</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <InputField
                label="Task Title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Enter task title"
              />
              <button
                disabled={!taskTitle.trim()}
                className={`py-2 rounded-lg text-white font-medium transition-all duration-300
                  ${taskTitle.trim()
                    ? "bg-cyan-600 hover:bg-cyan-700"
                    : "bg-gray-400 cursor-not-allowed"
                  }`}
              >
                Create Task
              </button>
            </form>
            {!loading && success && (
              <p className="text-green-600 text-center mt-3">{success}</p>
            )}
            {!loading && error && (
              <p className="text-red-600 text-center mt-3">{error}</p>
            )}
          </div>

          {/* Filter + Search + Sort */}
          {!loading && (
            <FilterBar
              filter={filter} setFilter={setFilter}
              search={search} setSearch={setSearch}
              sort={sort} setSort={setSort}
            />
          )}

          {/* Task list */}
          {loading ? (
            <div className="flex justify-center mt-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600"></div>
            </div>
          ) : (
            <>
              {processedTasks.length === 0 && (
                <p className="text-center text-gray-600">
                  {search ? "No tasks match your search." : "No tasks yet."}
                </p>
              )}

              <div className="space-y-2">
                {paginatedTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="text-sm font-medium px-3 py-1 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
                  >
                    ← Prev
                  </button>
                  <span className="text-sm text-gray-600">
                    Page <span className="font-semibold text-cyan-800">{safePage}</span> of{" "}
                    <span className="font-semibold text-cyan-800">{totalPages}</span>
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="text-sm font-medium px-3 py-1 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
