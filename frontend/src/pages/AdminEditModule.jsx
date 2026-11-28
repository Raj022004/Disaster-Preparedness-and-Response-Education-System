import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AdminEditModule() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [module, setModule] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  // 🔄 Load module
  useEffect(() => {
    fetch(`http://localhost:5000/api/modules/${id}`)
      .then(res => res.json())
      .then(data => setModule(data));
  }, [id]);

  if (!module) {
    return <p className="text-center mt-20 text-xl">Loading...</p>;
  }

  // 💾 UPDATE MODULE (WITH FILE)
  const handleSave = async () => {
    try {
      const formData = new FormData();

      formData.append("title", module.title);
      formData.append("description", module.description);
      formData.append("theory", module.theory);

      // quiz
      formData.append("quiz", JSON.stringify(module.quiz || []));

      // only if new video selected
      if (videoFile) {
        formData.append("video", videoFile);
      }

      const res = await fetch(`http://localhost:5000/api/modules/${id}`, {
        method: "PUT",
        body: formData  // ❌ NO content-type
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Update failed");
        console.log(data);
        return;
      }

      alert("✅ Module updated successfully!");
      navigate("/admin");

    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-8">

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-blue-800 mb-6">
          ✏️ Edit Module
        </h1>

        {/* TITLE */}
        <input
          className="w-full p-3 border rounded mb-3"
          placeholder="Title"
          value={module.title}
          onChange={(e) =>
            setModule({ ...module, title: e.target.value })
          }
        />

        {/* DESCRIPTION */}
        <textarea
          className="w-full p-3 border rounded mb-3"
          placeholder="Description"
          value={module.description}
          onChange={(e) =>
            setModule({ ...module, description: e.target.value })
          }
        />

        {/* THEORY */}
        <textarea
          className="w-full p-3 border rounded mb-3"
          placeholder="Theory"
          value={module.theory || ""}
          onChange={(e) =>
            setModule({ ...module, theory: e.target.value })
          }
        />

        {/* 🎥 VIDEO FILE INPUT */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">
            Upload New Video (optional)
          </label>
          <input
            type="file"
            accept="video/*"
            className="w-full"
            onChange={(e) => setVideoFile(e.target.files[0])}
          />
        </div>

        {/* CURRENT VIDEO INFO */}
        <p className="text-sm text-gray-500 mb-4">
          Current Video: {module.videoPath}
        </p>

        {/* SAVE BUTTON */}
        <button
          onClick={handleSave}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Save Changes
        </button>

      </div>

    </div>
  );
}