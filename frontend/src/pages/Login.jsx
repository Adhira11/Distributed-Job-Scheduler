import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-10">

          <div className="text-6xl mb-4">📊</div>

          <h1 className="text-4xl font-bold text-white">
            Distributed Job Scheduler
          </h1>

          <p className="text-gray-300 mt-3">
            Welcome Back
          </p>

        </div>

        <div className="space-y-6">

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

            <input
              type="email"
              placeholder="Email"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800 text-white border border-slate-700 outline-none focus:border-purple-500"
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800 text-white border border-slate-700 outline-none focus:border-purple-500"
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <button
            onClick={login}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 rounded-xl py-3 text-white font-semibold flex items-center justify-center gap-3"
          >
            Login
            <FaArrowRight />
          </button>

        </div>

      </div>

    </div>
  );
}