import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  async function handleRegister(e){
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/users/register",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({
        name,
        email,
        password,
        role:"User"
      })
    });

    const data = await res.json();

    if(!res.ok){
      setError(data.message || "Registration failed");
      return;
    }

    alert("Account Created Successfully!");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">

      {/* 🔹 Card */}
      <div className="bg-white border shadow-lg rounded-2xl p-8 w-full max-w-md">

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-blue-800 mb-6">
          Create Account
        </h2>

        {/* Error */}
        {error && (
          <p className="bg-red-100 text-red-600 p-2 rounded text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <form className="space-y-5" onSubmit={handleRegister}>

          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18}/>
            <input
              required
              placeholder="Full Name"
              className="w-full pl-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18}/>
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full pl-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18}/>
            <input
              required
              type="password"
              placeholder="Password"
              className="w-full pl-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          {/* Button */}
          <button className="w-full bg-blue-700 text-white py-2 rounded-lg font-medium hover:bg-blue-800 transition">
            Register
          </button>
        </form>

        {/* Footer */}
        <p className="mt-5 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-700 font-medium hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}