import React, {
  useState,
  useEffect
} from "react";

import {
  useNavigate
} from "react-router-dom";

// 🔹 Carousel

const HomeCarousel = () => {

  const slides = [

    {
      img: "/images/fire.jpg",
      title: "Fire Safety & Emergency Response"
    },

    {
      img: "/images/flood.jpg",
      title: "Flood Preparedness & Evacuation Planning"
    },

    {
      img: "/images/earthquake.jpg",
      title: "Earthquake Awareness & Safety Measures"
    },

    {
      img: "/images/img2.jfif",
      title: "Simulation-Based Disaster Training"
    }

  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) =>
        prev === slides.length - 1
          ? 0
          : prev + 1
      );

    }, 4000);

    return () => clearInterval(timer);

  }, [slides.length]);

  return (

    <div className="w-full">

      <div className="relative w-full h-[250px] sm:h-[350px] md:h-[500px] overflow-hidden">

        {slides.map((slide, index) => (

          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current
                ? "opacity-100"
                : "opacity-0"
            }`}
          >

            <img
              src={slide.img}
              alt=""
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/60 flex items-center justify-center px-4">

              <h2 className="text-white text-xl sm:text-3xl md:text-5xl font-semibold text-center leading-snug">

                {slide.title}

              </h2>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

// 🔹 Main Home

export default function Home() {

  const navigate = useNavigate();

  return (

    <div className="bg-gray-100 text-gray-900 overflow-x-hidden">

      {/* CAROUSEL */}

      <HomeCarousel />

      {/* INTRO */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 text-center">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-800 leading-tight">

          Disaster Preparedness & Response System

        </h1>

        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">

          A centralized platform designed to educate,
          train, and prepare students and institutions
          for effective disaster response through
          structured modules and real-time simulations.

        </p>

        {/* BUTTONS */}

        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <button
            onClick={() =>
              navigate("/login", {
                state: { role: "Admin" }
              })
            }
            className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 px-8 py-3 text-white rounded-md shadow"
          >

            Admin Portal

          </button>

          <button
            onClick={() =>
              navigate("/login", {
                state: { role: "Student" }
              })
            }
            className="w-full sm:w-auto bg-green-700 hover:bg-green-800 px-8 py-3 text-white rounded-md shadow"
          >

            Student Login

          </button>

        </div>

      </section>

      {/* DIVIDER */}

      <div className="border-t border-gray-300"></div>

      {/* FEATURES */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">

        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12 text-gray-800">

          Key Modules & Features

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

          {[
            {
              title: "Fire Safety Training",
              desc:
                "Structured training programs for fire emergency response and evacuation procedures.",
              icon: "🔥"
            },

            {
              title: "Disaster Quiz & Assessment",
              desc:
                "Evaluate knowledge through standardized assessments and interactive quizzes.",
              icon: "📘"
            },

            {
              title: "Rescue & Response Simulation",
              desc:
                "Practical simulation modules to understand real-time disaster management.",
              icon: "🚑"
            }

          ].map((item, i) => (

            <div
              key={i}
              className="bg-white border border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >

              <h3 className="text-lg font-semibold text-blue-700 mb-3">

                {item.icon} {item.title}

              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">

                {item.desc}

              </p>

            </div>

          ))}

        </div>

      </section>

      {/* INFO SECTION */}

      <section className="bg-blue-800 text-white py-12">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">

          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4">

            National-Level Disaster Awareness Initiative

          </h2>

          <p className="text-blue-100 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">

            This platform aims to promote awareness,
            preparedness, and effective disaster response
            strategies across educational institutions.

          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 text-center">

        <h2 className="text-2xl md:text-3xl font-semibold mb-4">

          Get Started with Disaster Preparedness Training

        </h2>

        <p className="text-gray-600 mb-6 text-sm sm:text-base">

          Access modules, participate in simulations,
          and enhance your readiness today.

        </p>

        <button
          onClick={() => navigate("/login")}
          className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-md shadow"
        >

          Login to Continue

        </button>

      </section>

    </div>

  );

}