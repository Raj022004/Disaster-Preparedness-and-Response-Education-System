import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UploadModule() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [theory, setTheory] = useState("");
  const [quiz, setQuiz] = useState([{ q: "", a: "", b: "", c: "", answer: "" }]);

  const handleAddQuiz = () => {
    setQuiz([...quiz, { q: "", a: "", b: "", c: "", answer: "" }]);
  };

  const handleQuizChange = (index, field, value) => {
    const temp = [...quiz];
    temp[index][field] = value;
    setQuiz(temp);
  };

  const handleSubmit = async () => {
    if (!videoFile) {
      alert("Please select a video file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("theory", theory);
      formData.append("quiz", JSON.stringify(quiz));
      formData.append("video", videoFile);

      const res = await fetch("http://localhost:5000/api/modules", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        alert("Upload failed");
        return;
      }

      alert("Module Uploaded Successfully!");

      setTitle("");
      setDescription("");
      setTheory("");
      setVideoFile(null);
      setQuiz([{ q: "", a: "", b: "", c: "", answer: "" }]);

      navigate("/admin");
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          📚 Upload Learning Module
        </h1>

        <button
          onClick={() => navigate("/admin")}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
        >
          Back
        </button>
      </div>

      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow max-w-4xl mx-auto space-y-5">

        {/* TITLE */}
        <input
          type="text"
          placeholder="Module Title"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* DESCRIPTION */}
        <input
          type="text"
          placeholder="Short Description"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* VIDEO */}
        <div>
          <label className="block text-gray-600 mb-1">Upload Video</label>
          <input
            type="file"
            accept="video/*"
            className="w-full p-2 border rounded-lg"
            onChange={(e) => setVideoFile(e.target.files[0])}
          />
        </div>

        {/* THEORY */}
        <textarea
          rows="4"
          placeholder="Theory Content"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          value={theory}
          onChange={(e) => setTheory(e.target.value)}
        />

        {/* QUIZ SECTION */}
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Quiz Questions
          </h2>

          {quiz.map((q, i) => (
            <div key={i} className="border p-4 rounded-lg mb-3 bg-gray-50">

              <input
                placeholder="Question"
                className="w-full p-2 border rounded mb-2"
                value={q.q}
                onChange={(e) => handleQuizChange(i, "q", e.target.value)}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <input placeholder="Option A" className="p-2 border rounded"
                  value={q.a}
                  onChange={(e) => handleQuizChange(i, "a", e.target.value)}
                />
                <input placeholder="Option B" className="p-2 border rounded"
                  value={q.b}
                  onChange={(e) => handleQuizChange(i, "b", e.target.value)}
                />
                <input placeholder="Option C" className="p-2 border rounded"
                  value={q.c}
                  onChange={(e) => handleQuizChange(i, "c", e.target.value)}
                />
              </div>

              <select
                className="w-full p-2 border rounded mt-2"
                value={q.answer}
                onChange={(e) => handleQuizChange(i, "answer", e.target.value)}
              >
                <option value="">Select Correct Answer</option>
                <option value="a">Option A</option>
                <option value="b">Option B</option>
                <option value="c">Option C</option>
              </select>

            </div>
          ))}

          <button
            onClick={handleAddQuiz}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Add Question
          </button>
        </div>

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
        >
          Save Module
        </button>

      </div>
    </div>
  );
}