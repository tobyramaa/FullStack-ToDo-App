// pages/LoginPage.jsx
import React, { useState } from "react";
import InputField from "../components/InputField";
import { login } from "../services/auth";

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { user, token } = await login(email, password);
      onLogin(user, token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = email.trim() && password.trim() && !loading;

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-700 py-10">
      <div className="bg-slate-300 shadow-lg rounded-xl p-8 max-w-md w-[90%]">
        <h1 className="text-3xl font-bold mb-2 text-center text-cyan-800">
          Welcome Back
        </h1>
        <p className="text-center text-gray-500 mb-6 text-sm">
          Sign in to access your tasks
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          {error && (
            <p className="text-red-600 text-sm text-center bg-red-100 rounded-lg py-2 px-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!canSubmit}
            className={`py-2 rounded-lg text-white font-medium transition-all duration-300
              ${canSubmit
                ? "bg-cyan-600 hover:bg-cyan-700"
                : "bg-gray-400 cursor-not-allowed"
              }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Signing in...
              </span>
            ) : "Sign In"}
          </button>
        </form>

        <div className="mt-6 bg-cyan-50 rounded-lg p-3 text-xs text-gray-600">
          <p className="font-semibold mb-1">Demo Credentials:</p>
          <p>Email: user@example.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
