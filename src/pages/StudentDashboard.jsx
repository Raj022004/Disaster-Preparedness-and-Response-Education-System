import React, { useEffect, useState } from "react";

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user && user.role === "Student") {
      setStudent(user);
    }
  }, []);

  if (!student) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          Please Login to View Dashboard
        </h2>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 space-y-10 bg-gray-100 min-h-screen">

      {/* HEADER TITLE */}
      <h1 className="text-4xl font-extrabold text-gray-800 tracking-wide">
        Welcome, <span className="text-indigo-600">{student.username}</span> 👋
      </h1>

      {/* TOP GRID: PROFILE + PROGRESS */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* PROFILE CARD */}
        <div className="bg-white shadow-xl rounded-2xl p-6 flex gap-8 items-center hover:shadow-2xl transition-all">

          {/* PROFILE + UPLOAD SECTION */}
          <div className="flex flex-col items-center">
            <img
              src="/default-profile.png"
              alt="profile"
              className="w-24 h-24 rounded-full border-4 border-indigo-500 object-cover"
            />

            {/* Upload button - UI only */}
            <button
              className="mt-3 px-4 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
            >
              Upload Photo
            </button>
          </div>

          {/* DETAILS SECTION */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {student.username}
            </h2>
            <p className="text-gray-600">Role: Student</p>
            <p className="text-gray-600 text-sm">
              Last Login: {student.loginTime}
            </p>
          </div>
        </div>

        {/* PROGRESS CARD */}
        <div className="bg-white shadow-xl rounded-2xl p-6 hover:shadow-2xl transition-all">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Learning Progress
          </h2>

          <div className="w-full bg-gray-300 rounded-full h-6 overflow-hidden">
            <div
              className="h-6 bg-gradient-to-r from-green-500 to-lime-500 text-white text-sm flex items-center justify-center"
              style={{ width: "40%" }}
            >
              40%
            </div>
          </div>
        </div>
      </div>

      {/* MAIN GRID: MODULES - MATERIALS - CERTIFICATES */}
      <div className="grid md:grid-cols-3 gap-8">

        {/* MODULES */}
        <div className="bg-white shadow-xl p-6 rounded-2xl hover:shadow-2xl transition-all">
          <h2 className="text-xl font-bold mb-3 text-gray-800">Assigned Modules</h2>
          <p className="text-gray-500">
            Modules will appear here after admin assigns them.
          </p>
        </div>

        {/* STUDY MATERIALS */}
        <div className="bg-white shadow-xl p-6 rounded-2xl hover:shadow-2xl transition-all">
          <h2 className="text-xl font-bold mb-3 text-gray-800">Study Materials</h2>
          <ul className="space-y-3 text-blue-600 font-medium">
            <li>
              <a href="/notes/earthquake.pdf" download className="hover:underline">
                📘 Earthquake Preparedness Notes
              </a>
            </li>
            <li>
              <a href="/notes/flood.pdf" download className="hover:underline">
                🌧 Flood Safety Notes
              </a>
            </li>
          </ul>
        </div>

        {/* CERTIFICATES */}
        <div className="bg-white shadow-xl p-6 rounded-2xl hover:shadow-2xl transition-all">
          <h2 className="text-xl font-bold mb-3 text-gray-800">Certificates</h2>
          <p className="text-gray-500">Your certificates will appear here.</p>
        </div>
      </div>

      {/* SAVED VIDEOS */}
      <div className="bg-white shadow-xl p-6 rounded-2xl hover:shadow-2xl transition-all">
        <h2 className="text-xl font-bold mb-3 text-gray-800">Saved Videos</h2>
        <p className="text-gray-500">Videos you save will appear here.</p>
      </div>
    </div>
  );
}
