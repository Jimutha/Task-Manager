import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AddTask() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Low",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (form.dueDate && isNaN(Date.parse(form.dueDate)))
      newErrors.dueDate = "Invalid date format";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post("/tasks", form);
      nav("/");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-semibold mb-4">Add Task</h2>

      <label className="block mb-2 font-medium">Title</label>
      <input
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full border rounded-lg px-3 py-2 mb-1"
      />
      {errors.title && (
        <p className="text-red-500 text-sm mb-2">{errors.title}</p>
      )}

      <label className="block mb-2 font-medium">Description</label>
      <textarea
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full border rounded-lg px-3 py-2 mb-4"
      />

      <label className="block mb-2 font-medium">Due Date</label>
      <input
        type="date"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        className="w-full border rounded-lg px-3 py-2 mb-1"
      />
      {errors.dueDate && (
        <p className="text-red-500 text-sm mb-2">{errors.dueDate}</p>
      )}

      <label className="block mb-2 font-medium">Priority</label>
      <select
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
        className="w-full border rounded-lg px-3 py-2 mb-4"
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        type="submit"
        disabled={loading}
        className={`w-full px-4 py-2 rounded-lg text-white ${
          loading ? "bg-gray-400" : "bg-primary hover:bg-blue-700"
        } transition`}
      >
        {loading ? "Saving..." : "Create Task"}
      </button>
    </form>
  );
}
