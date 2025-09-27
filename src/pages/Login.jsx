import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 max-w-sm mx-auto mt-12 p-6 bg-white rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">LOGIN PAGE</h2>

        <label className="font-semibold text-gray-700" htmlFor="username">
          Username:
        </label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          id="username"
          placeholder="fernanda"
        />

        <label className="font-semibold text-gray-700" htmlFor="password">
          Password:
        </label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="password"
          id="password"
          placeholder="2025"
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 transition-colors text-white rounded p-3 font-semibold"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}
