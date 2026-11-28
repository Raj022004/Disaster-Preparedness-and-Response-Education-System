import React, { useEffect, useState } from "react";

export default function StudentProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/users/profile", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(setProfile);
  }, []);

  if (!profile) return <p className="text-white p-10">Loading...</p>;

  return (
    <div className="p-10 text-white bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">👤 My Profile</h1>

      <p>Name: {profile.name}</p>
      <p>Role: {profile.role}</p>
      <p>Total Attempts: {profile.totalAttempts}</p>
      <p>Best Score: {profile.bestScore}</p>

      <h2 className="text-xl mt-6 mb-2">📊 Quiz History</h2>
      {profile.quizHistory.map((q, i) => (
        <div key={i} className="bg-gray-800 p-3 rounded mb-2">
          {q.moduleId?.title} — {q.score}/{q.total}
        </div>
      ))}
    </div>
  );
}
