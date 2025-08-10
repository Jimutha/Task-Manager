import React from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function TaskCard({ task, onUpdate, onDelete }) {
  const toggleStatus = async () => {
    const newStatus = task.status === "Completed" ? "Pending" : "Completed";
    await api.put(`/tasks/${task._id}`, { status: newStatus });
    onUpdate();
  };

  const remove = async () => {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/tasks/${task._id}`);
    onDelete();
  };

  return (
    <div
      className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition border-t-4 
      border-primary flex flex-col justify-between"
    >
      <div>
        <h3 className="font-bold text-lg mb-1">{task.title}</h3>
        <p className="text-gray-600 mb-2">
          {task.description || "No description"}
        </p>
        <div className="text-sm flex gap-2 mb-2">
          <span
            className={`px-2 py-0.5 rounded-full text-white 
            ${
              task.priority === "High"
                ? "bg-red-500"
                : task.priority === "Medium"
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
          >
            {task.priority}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full 
            ${
              task.status === "Completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.status}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          Due:{" "}
          {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <button
          onClick={toggleStatus}
          className="flex-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
        >
          Toggle
        </button>
        <Link
          to={`/edit/${task._id}`}
          className="flex-1 px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition text-center"
        >
          Edit
        </Link>
        <button
          onClick={remove}
          className="flex-1 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
