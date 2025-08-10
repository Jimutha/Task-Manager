import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function EditTask() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      const res = await api.get(`/tasks/${id}`);
      const t = res.data;
      setForm({
        title: t.title,
        description: t.description || "",
        dueDate: t.dueDate ? t.dueDate.split("T")[0] : "",
        priority: t.priority,
        status: t.status,
      });
    })();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    await api.put(`/tasks/${id}`, form);
    nav("/");
  };

  if (!form) return <div>Loading...</div>;

  return (
    <form
      onSubmit={submit}
      className="max-w-lg mx-auto bg-white p-6 rounded shadow"
    >
      <h2 className="text-xl mb-4">Edit Task</h2>
      <input
        required
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        placeholder="Title"
        className="w-full border p-2 mb-2 rounded"
      />
      <textarea
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        placeholder="Description"
        className="w-full border p-2 mb-2 rounded"
      />
      <input
        type="date"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      />
      <select
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
        className="w-full border p-2 mb-4 rounded"
      >
        <option>Pending</option>
        <option>Completed</option>
      </select>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">
        Update
      </button>
    </form>
  );
}
