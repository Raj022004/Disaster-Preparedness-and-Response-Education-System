import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getModuleById } from "../api/quizApi";
import jsPDF from "jspdf";

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [module, setModule] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    async function loadModule() {
      const data = await getModuleById(id);
      setModule(data);
    }
    loadModule();
  }, [id]);

  if (!module || !module.quiz || module.quiz.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-gray-700">
        <h1 className="text-2xl font-semibold mb-4">Quiz not available</h1>
        <button
          onClick={() => navigate("/learning-modules")}
          className="text-blue-700 underline"
        >
          ← Back to Modules
        </button>
      </div>
    );
  }

  const handleSelect = (qIndex, option) => {
    if (!submitted) setAnswers({ ...answers, [qIndex]: option });
  };

  const handleSubmit = async () => {
    let correct = 0;

    module.quiz.forEach((q, i) => {
      if ((answers[i] || "").toUpperCase() === q.answer.toUpperCase()) {
        correct++;
      }
    });

    setScore(correct);
    setSubmitted(true);

    await fetch("http://localhost:5000/api/scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({
        moduleId: module._id,
        score: correct,
        total: module.quiz.length,
      }),
    });
  };

 const downloadCertificate = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const pdf = new jsPDF("landscape");

  // 🔶 BORDER
  pdf.setDrawColor(0, 0, 0);
  pdf.setLineWidth(3);
  pdf.rect(10, 10, 277, 190);

  pdf.setLineWidth(1);
  pdf.rect(15, 15, 267, 180);

  // 🔶 LOGO (make sure image exists in public/images)
  try {
    pdf.addImage("/images/logo.png", "PNG", 20, 20, 30, 30);
  } catch (e) {
    console.log("Logo not found");
  }

  // 🔶 PLATFORM NAME
  pdf.setFont("times", "bold");
  pdf.setFontSize(18);
  pdf.text("DRS Learning Platform", 148, 55, { align: "center" });

  // 🔶 GOLD TITLE
  pdf.setFontSize(30);
  pdf.setTextColor(212, 175, 55); // Gold
  pdf.text("CERTIFICATE OF COMPLETION", 148, 40, { align: "center" });

  // 🔶 RESET COLOR
  pdf.setTextColor(0, 0, 0);

  // 🔶 SUBTITLE
  pdf.setFont("times", "normal");
  pdf.setFontSize(16);
  pdf.text("This is to certify that", 148, 70, { align: "center" });

  // 🔶 STUDENT NAME
  pdf.setFont("times", "bold");
  pdf.setFontSize(26);
  pdf.text(user.username || "Student Name", 148, 90, { align: "center" });

  // 🔶 DESCRIPTION
  pdf.setFont("times", "normal");
  pdf.setFontSize(16);
  pdf.text("has successfully completed the module", 148, 110, { align: "center" });

  // 🔶 MODULE NAME
  pdf.setFont("times", "bold");
  pdf.setFontSize(20);
  pdf.text(module.title, 148, 125, { align: "center" });

  // 🔶 SCORE
  pdf.setFont("times", "normal");
  pdf.setFontSize(16);
  pdf.text(`Score: ${score} / ${module.quiz.length}`, 148, 140, { align: "center" });

  // 🔶 DATE
  const date = new Date().toLocaleDateString();
  pdf.text(`Date: ${date}`, 40, 170);

  // 🔶 SIGNATURE
  pdf.text("Instructor Signature", 200, 170);
  pdf.line(190, 165, 260, 165);

  // 🔶 SAVE
  pdf.save("DRS_Certificate.pdf");
};

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-6 sm:px-16 py-10">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-8 rounded-2xl shadow mb-10">
        <h1 className="text-3xl font-bold">{module.title} - Quiz</h1>
        <p className="text-blue-100 text-sm mt-1">
          Test your knowledge after completing the module
        </p>
      </div>

      {/* QUESTIONS */}
      <div className="space-y-6">
        {module.quiz.map((q, index) => (
          <div key={index} className="bg-white border rounded-2xl shadow-sm p-6">
            <p className="font-semibold text-lg mb-4">
              {index + 1}. {q.q}
            </p>

            {["a", "b", "c"].map((opt) => {
              const isSelected = answers[index] === opt;
              const isCorrect = q.answer === opt;

              return (
                <button
                  key={opt}
                  disabled={submitted}
                  onClick={() => handleSelect(index, opt)}
                  className={`block w-full text-left px-4 py-2 mb-2 rounded-lg border transition
                  ${
                    submitted
                      ? isCorrect
                        ? "bg-green-100 border-green-500"
                        : isSelected
                        ? "bg-red-100 border-red-500"
                        : "bg-gray-50"
                      : isSelected
                      ? "bg-blue-700 text-white"
                      : "bg-gray-100 hover:bg-blue-50"
                  }`}
                >
                  <b>{opt.toUpperCase()}.</b> {q[opt]}
                </button>
              );
            })}

            {submitted && (
              <p className="mt-2 text-sm text-gray-600">
                Correct Answer:{" "}
                <span className="font-semibold text-green-700">
                  {q.answer.toUpperCase()}
                </span>
              </p>
            )}
          </div>
        ))}
      </div>

      {/* SUBMIT */}
      {!submitted && (
        <div className="mt-8 text-center">
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-8 py-3 rounded-xl shadow hover:bg-green-700"
          >
            Submit Quiz
          </button>
        </div>
      )}

      {/* RESULT */}
      {submitted && (
        <div className="mt-10 bg-white border rounded-2xl shadow-md p-8 text-center">

          <h2 className="text-2xl font-bold text-blue-800 mb-3">
            Your Result
          </h2>

          <p className="text-4xl font-bold text-green-600 mb-2">
            {score} / {module.quiz.length}
          </p>

          <p className="text-gray-600 mb-6">
            {score === module.quiz.length
              ? "Excellent! Perfect Score 🎉"
              : score > module.quiz.length / 2
              ? "Good Job 👍"
              : "Keep Practicing 💪"}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <button
              onClick={() => navigate("/learning-modules")}
              className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
            >
              Back to Modules
            </button>

            <button
              onClick={downloadCertificate}
              className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400"
            >
              📄 Download Certificate
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default QuizPage;