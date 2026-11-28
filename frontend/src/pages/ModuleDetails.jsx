import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getModuleById } from "../api/moduleApi";

export default function ModuleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [module, setModule] = useState(null);

  useEffect(() => {
    async function loadModule() {
      const data = await getModuleById(id);
      setModule(data);
    }
    loadModule();
  }, [id]);

  if (!module)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading module...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-6 sm:px-16 py-10">

      {/* 🔹 HEADER */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-10 rounded-3xl shadow-lg mb-10">
        <h1 className="text-3xl font-bold mb-2">{module.title}</h1>
        <p className="text-blue-100">
          Disaster Preparedness Training Module
        </p>
      </div>

      <div className="mb-6">
  <p className="text-sm text-gray-600 mb-1">Module Progress</p>
  <div className="w-full bg-gray-200 h-2 rounded-full">
    <div className="bg-blue-700 h-2 rounded-full w-1/3"></div>
  </div>
</div>

      {/* 🔹 VIDEO SECTION */}
      <div className="bg-white border rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-2xl font-semibold text-blue-800 mb-4">
          Training Video
        </h2>

        <video
          controls
          className="w-full rounded-xl shadow-md"
        >
          <source
            src={`http://localhost:5000${module.videoPath}`}
            type="video/mp4"
          />
        </video>
      </div>

      {/* 🔹 THEORY SECTION */}
      <div className="bg-white border rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-2xl font-semibold text-blue-800 mb-4">
          Learning Content
        </h2>

        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {module.theory}
        </p>
      </div>

      {/* 🔹 ACTION SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          ← Back
        </button>

        {/* Quiz */}
        <button
          onClick={() => navigate(`/quiz/${module._id}`)}
          className="px-8 py-3 bg-green-600 text-white rounded-xl shadow-md hover:bg-green-700"
        >
          Start Quiz →
        </button>

      </div>
      <button className="bg-blue-700 text-white  px-6 py-2 rounded-lg hover:bg-blue-800">
  Mark as Completed ✔
</button>

    </div>
  );
}