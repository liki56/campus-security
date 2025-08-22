import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Hardcoded users
  const validUsers = [
    { username: "likitha", password: "admin123" },
    { username: "likiasha", password: "admin123" },
    { username: "asha", password: "admin123" },
    { username: "ammu", password: "admin123" },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const user = validUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      // ✅ Save auth
      localStorage.setItem("auth", "true");

      // ✅ Redirect to dashboard
      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid username or password");
    }
  };

  const handleClear = () => {
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h1 className="text-2xl font-bold text-center mb-2">Campus Security</h1>
        <p className="text-gray-600 text-center mb-6">
          AI Verification System Login
        </p>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm font-medium">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200"
            />
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <div className="flex justify-between items-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Login
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
            >
              Clear
            </button>
          </div>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => navigate("/forgot-password")}
            className="text-blue-600 hover:underline"
          >
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  );
}
