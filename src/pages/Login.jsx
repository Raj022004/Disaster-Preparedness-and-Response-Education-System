import React, { useState } from "react";


import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";

import {
  signInWithPopup
} from "firebase/auth";

import {
  auth,
  googleProvider
} from "../firebase";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const res = await fetch(
        "http://localhost:5000/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login Failed");
        return;
      }

      localStorage.setItem("token", data.token);

      localStorage.setItem(
  "currentUser",
  JSON.stringify({
    id: data.userId,
    username: data.name,
    role: data.role,
    email: data.email
  })
);

if (data.role === "Admin") {
  navigate("/admin-dashboard");
} else {
  navigate("/");
}

    } catch (error) {

      console.log(error);

      alert("Server Error");

    }
  }

  // GOOGLE LOGIN
async function handleGoogleLogin() {

  try {

    const result = await signInWithPopup(
      auth,
      googleProvider
    );

    const user = result.user;

    console.log("Firebase User:", user);

    // SEND TO BACKEND
    const response = await fetch(
      "http://localhost:5000/api/users/google-login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: user.displayName,
          email: user.email
        })
      }
    );

    console.log("Response:", response);

    const data = await response.json();

    console.log("Backend Data:", data);

    if (!response.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: data.userId,
        username: data.name,
        role: data.role,
        email: data.email
      })
    );

    alert("Google Login Successful");

    navigate("/");

  } catch (error) {

    console.log("GOOGLE ERROR:", error);

    alert("Google Login Failed");

  }

}

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-sky-50 px-4">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-white/20">

        {/* TOP ICON */}

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center shadow">

            <Lock className="text-blue-700" />

          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-4">
            Welcome Back
          </h2>

          <p className="text-gray-500 mt-1">
            Login to continue
          </p>

        </div>

        {/* GOOGLE BUTTON */}

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition mb-5"
        >

          <FcGoogle size={24} />

          <span className="font-medium">
            Continue with Google
          </span>

        </button>

        {/* DIVIDER */}

        <div className="flex items-center gap-3 mb-5">

          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="text-gray-400 text-sm">
            OR
          </span>

          <div className="flex-1 h-px bg-gray-300"></div>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}

          <div className="relative">

            <Mail
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />

            <input
              required
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

          {/* PASSWORD */}

          <div className="relative">

            <Lock
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />

            <input
              required
              type="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

          {/* LOGIN BUTTON */}

          <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition">

            Login

          </button>

        </form>

        {/* FOOTER */}

        <div className="flex justify-between mt-5 text-sm">

          <Link
            to="/register"
            className="text-blue-700 hover:underline"
          >
            Create Account
          </Link>

          <Link
            to="#"
            className="text-gray-500 hover:underline"
          >
            Forgot Password?
          </Link>

        </div>

      </div>

    </div>
  );
}