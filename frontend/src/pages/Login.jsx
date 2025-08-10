import React, { useState } from "react";
import api from "../services/api";
import { setToken } from "../utils/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
      newErrors.email = "Valid email required";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      setToken(res.data.token);
      nav("/");
    } catch (err) {
      setErrors({ server: err.response?.data?.message || "Login failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-semibold mb-4">Login</h2>

      {errors.server && (
        <p className="text-red-500 text-sm mb-4">{errors.server}</p>
      )}

      <label className="block mb-2 font-medium">Email</label>
      <input
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full border rounded-lg px-3 py-2 mb-1"
      />
      {errors.email && (
        <p className="text-red-500 text-sm mb-2">{errors.email}</p>
      )}

      <label className="block mb-2 font-medium">Password</label>
      <input
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="w-full border rounded-lg px-3 py-2 mb-1"
      />
      {errors.password && (
        <p className="text-red-500 text-sm mb-4">{errors.password}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`w-full px-4 py-2 rounded-lg text-white ${
          loading ? "bg-gray-400" : "bg-primary hover:bg-blue-700"
        } transition`}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="mt-4 text-sm text-center">
        No account?{" "}
        <Link to="/register" className="text-primary hover:underline">
          Register
        </Link>
      </p>
    </form>
  );
}
