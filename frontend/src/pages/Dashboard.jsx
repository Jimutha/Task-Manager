import React, { useEffect, useState } from "react";
import api from "../services/api";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    priority: "",
    status: "",
  });

  const fetchTasks = async () => {
    const res = await api.get("/tasks", { params: filters });
    setTasks(res.data.tasks || []);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 items-center">
        <input
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          placeholder="Search title..."
          className="border rounded-lg px-3 py-2 w-full sm:w-64"
        />
        <select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All priorities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All status</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
        <button
          onClick={fetchTasks}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition"
        >
          Filter
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((t) => (
            <TaskCard
              key={t._id}
              task={t}
              onUpdate={fetchTasks}
              onDelete={fetchTasks}
            />
          ))}
        </div>
      )}
    </div>
  );
}
