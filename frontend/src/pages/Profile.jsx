import React, { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

export default function Profile() {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const [profile, setProfile] = useState({

    name:
      currentUser?.username ||
      currentUser?.name ||
      "Student",

    email:
      currentUser?.email || "",

    quizHistory: [],

    totalAttempts: 0,

    bestScore: 0,

    performance: 0

  });

  const [showCertificate, setShowCertificate] =
    useState(false);

  const [selectedCert, setSelectedCert] =
    useState(null);

  const navigate = useNavigate();

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    // ✅ Normal Login Users

    if (token) {

      fetch(
        "http://localhost:5000/api/users/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

        .then((res) => res.json())

        .then((data) => {

          setProfile((prev) => ({
            ...prev,
            ...data
          }));

        })

        .catch((err) =>
          console.log(err)
        );
    }

  }, []);

  const quizHistory =
    profile?.quizHistory || [];

  // ✅ Unique Best Scores

  const uniqueHistory = Object.values(

    quizHistory.reduce((acc, curr) => {

      const moduleId =
        curr.moduleId?._id || curr._id;

      if (
        !acc[moduleId] ||
        acc[moduleId].score < curr.score
      ) {

        acc[moduleId] = curr;

      }

      return acc;

    }, {})

  );

  const totalModules =

    new Set(
      quizHistory.map(
        (q) => q.moduleId?._id
      )
    ).size || 1;

  const completed =
    uniqueHistory.length;

  const progress = (
    (completed / totalModules) *
    100
  ).toFixed(0);

  const last =
    uniqueHistory[
      uniqueHistory.length - 1
    ];

  const percent = last
    ? (last.score / last.total) * 100
    : 0;

  return (

    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-12 lg:px-16 py-6 md:py-10 overflow-x-hidden">

      {/* 🔹 HEADER */}

      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 sm:p-8 rounded-2xl text-white flex flex-col sm:flex-row justify-between items-center gap-5 shadow">

        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">

          {/* PROFILE ICON */}

          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-400 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold text-black">

            {profile.name
              ?.charAt(0)
              .toUpperCase()}

          </div>

          {/* USER INFO */}

          <div>

            <h2 className="text-xl sm:text-2xl font-bold">

              Student Dashboard

            </h2>

            <p className="text-sm sm:text-base">

              {profile.name}

            </p>

            <p className="text-sm sm:text-base break-all">

              {profile.email}

            </p>

          </div>

        </div>

      </div>

      {/* 🔹 STATS */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">

        <Stat
          title="Attempts"
          value={profile.totalAttempts}
        />

        <Stat
          title="Best Score"
          value={profile.bestScore}
        />

        <Stat
          title="Performance"
          value={`${profile.performance || 0}%`}
        />

        <Stat
          title="Certificates"
          value={uniqueHistory.length}
        />

      </div>

      {/* 🔹 PROGRESS */}

      <div className="mt-8 bg-white p-4 sm:p-6 rounded-xl shadow">

        <h3 className="font-semibold mb-3 text-lg">

          Overall Progress

        </h3>

        <div className="w-full bg-gray-200 h-3 rounded-full">

          <div
            className="bg-blue-600 h-3 rounded-full"
            style={{
              width: `${progress}%`
            }}
          />

        </div>

        <p className="mt-3 text-sm">

          {progress}% completed

        </p>

        <p className="mt-2 text-sm">

          {progress > 80
            ? "🔥 Excellent Progress"
            : progress > 50
            ? "👍 Good Progress"
            : "⚠️ Keep Learning"}

        </p>

      </div>

      {/* 🔹 GRAPH */}

      <div className="mt-8 bg-white p-4 sm:p-6 rounded-xl shadow overflow-x-auto">

        <h3 className="font-semibold mb-4 text-lg">

          Performance Trend

        </h3>

        <div className="min-w-[300px]">

          <Line
            data={{
              labels:
                uniqueHistory.map(
                  (q) =>
                    q.moduleId?.title
                ),

              datasets: [

                {
                  label: "Score",

                  data:
                    uniqueHistory.map(
                      (q) => q.score
                    ),

                  fill: false,

                  tension: 0.4,

                  borderWidth: 3
                }

              ]
            }}
          />

        </div>

        <p className="text-sm text-gray-500 mt-3">

          📈 Shows how your
          performance improves
          across modules

        </p>

      </div>

      {/* 🔹 RECOMMENDATION */}

      <div className="mt-8 bg-white p-4 sm:p-6 rounded-xl shadow">

        <h3 className="font-semibold mb-3 text-lg">

          Recommended Next Module

        </h3>

        {last ? (

          percent < 50 ? (

            <p className="text-red-600">

              Revise:
              {" "}
              {last.moduleId?.title}

            </p>

          ) : (

            <p className="text-green-600">

              Proceed to next module

            </p>

          )

        ) : (

          <p className="text-gray-500">

            Start your first module

          </p>

        )}

      </div>

      {/* 🔹 QUIZ HISTORY */}

      <div className="mt-10 bg-white p-4 sm:p-6 rounded-xl shadow overflow-x-auto">

        <h3 className="font-semibold mb-4 text-lg">

          Quiz History

        </h3>

        <table className="min-w-[650px] w-full text-sm">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3 text-left">

                Module

              </th>

              <th>
                Score
              </th>

              <th>
                Total
              </th>

              <th>
                %
              </th>

              <th>
                Certificate
              </th>

            </tr>

          </thead>

          <tbody>

            {uniqueHistory.length === 0 ? (

              <tr>

                <td
                  colSpan="5"
                  className="text-center p-5 text-gray-500"
                >

                  No quiz completed yet

                </td>

              </tr>

            ) : (

              uniqueHistory.map((q) => {

                const percent =
                  (
                    (q.score /
                      q.total) *
                    100
                  ).toFixed(0);

                return (

                  <tr
                    key={q._id}
                    className="text-center border-b hover:bg-gray-50"
                  >

                    <td className="text-left p-3">

                      {q.moduleId?.title ||
                        "Module"}

                    </td>

                    <td>
                      {q.score}
                    </td>

                    <td>
                      {q.total}
                    </td>

                    <td>
                      {percent}%
                    </td>

                    <td>

                      <button
                        onClick={() => {

                          setSelectedCert(q);

                          setShowCertificate(true);

                        }}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                      >

                        View

                      </button>

                    </td>

                  </tr>

                );

              })

            )}

          </tbody>

        </table>

      </div>

      {/* 🏆 CERTIFICATE MODAL */}

      {showCertificate &&
        selectedCert && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-3">

          <div className="bg-white p-4 sm:p-8 rounded-xl shadow-xl w-[95%] sm:w-[700px] text-center relative max-h-[90vh] overflow-y-auto">

            {/* CLOSE BUTTON */}

            <button
              onClick={() =>
                setShowCertificate(false)
              }
              className="absolute top-3 right-4 text-gray-500 hover:text-black text-lg"
            >

              ✖

            </button>

            {/* CERTIFICATE */}

            <div className="border-4 border-gray-300 p-4 sm:p-6 rounded-lg">

              <h1 className="text-xl sm:text-2xl font-bold text-yellow-600 mb-4">

                CERTIFICATE OF COMPLETION

              </h1>

              <p className="text-sm sm:text-base">

                This is to certify that

              </p>

              <h2 className="text-lg sm:text-2xl font-bold my-3">

                {profile.name}

              </h2>

              <p className="text-sm sm:text-base">

                has successfully completed

              </p>

              <h3 className="text-base sm:text-xl font-semibold my-3 text-blue-700">

                {selectedCert.moduleId?.title}

              </h3>

              <p className="mt-2 text-sm sm:text-base">

                Score:
                {" "}
                {selectedCert.score}
                {" / "}
                {selectedCert.total}

              </p>

              <p className="text-sm mt-2">

                Date:
                {" "}
                {new Date().toLocaleDateString()}

              </p>

            </div>

          </div>

        </div>

      )}

      {/* 🤖 FLOATING CHAT BUTTON */}

      <button
        onClick={() =>
          navigate("/chatbot")
        }
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-purple-600 hover:bg-purple-700 text-white p-3 sm:p-4 rounded-full shadow-lg text-lg sm:text-xl transition"
      >

        🤖

      </button>

    </div>

  );

}

// 🔹 STAT CARD

function Stat({
  title,
  value
}) {

  return (

    <div className="bg-white p-4 sm:p-6 rounded-xl shadow text-center">

      <p className="text-gray-500 text-sm sm:text-base">

        {title}

      </p>

      <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mt-1">

        {value}

      </h2>

    </div>

  );

}