import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, removeToken } from "../utils/auth";

export default function Header() {
  const nav = useNavigate();
  const handleLogout = () => {
    removeToken();
    nav("/login");
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-primary hover:text-blue-700 transition"
        >
          Task Manager
        </Link>
        <nav className="flex gap-4">
          {isLoggedIn() ? (
            <>
              <Link
                to="/add"
                className="px-4 py-2 bg-primary hover:bg-blue-700 text-white rounded-lg shadow transition"
              >
                + Add Task
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-accent hover:bg-green-700 text-white rounded-lg shadow transition"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
