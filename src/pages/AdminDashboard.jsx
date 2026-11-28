import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // 🚀 Load modules
  const loadModules = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/modules");
      const data = await res.json();

      setModules(data);
      setError("");
    } catch (err) {
      setError("Failed to load modules");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadModules();
    const interval = setInterval(loadModules, 5000);
    return () => clearInterval(interval);
  }, []);

  // 🗑 Delete Module
  const handleDelete = async (id) => {
    if (window.confirm("Delete this module?")) {
      await fetch(`http://localhost:5000/api/modules/${id}`, {
        method: "DELETE",
      });
      loadModules();
    }
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🔍 Filter modules (dynamic search)
  const filteredModules = modules.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between  items-center mb-6 bg-white p-4 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-gray-800">
          🛡 Admin Dashboard
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search modules..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Add Button */}
        <button
          onClick={() => navigate("/admin/upload-module")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          + Add Module
        </button>
      </div>

      {/* MODULE LIST */}
      <div className="grid md:grid-cols-2 gap-6">

        {filteredModules.length === 0 ? (
          <p className="text-gray-500">No modules found</p>
        ) : (
          filteredModules.map((m) => (
            <div
              key={m._id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {m.title}
              </h3>

              <p className="text-gray-600 mt-2 text-sm">
                {m.description}
              </p>

              {/* ACTIONS */}
              <div className="flex justify-end gap-3 mt-4">

                <button
                  onClick={() => navigate(`/admin/edit-module/${m._id}`)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(m._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}