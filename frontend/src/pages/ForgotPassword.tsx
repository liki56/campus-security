import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-slate-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-xl font-bold text-center text-slate-900">Forgot Password</h1>
        <p className="text-sm text-center text-slate-500 mb-6">
          Enter your registered email. We'll send reset instructions.
        </p>

        {submitted ? (
          <div className="text-center">
            <p className="text-green-600">Password reset link sent to {email}.</p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
            >
              Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                placeholder="Enter your email"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
