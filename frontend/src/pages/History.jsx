import React, { useState } from "react";

export default function History() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  let disasterEvents = [
    {
      id: 1,
      title: "Indian Ocean Tsunami",
      state: "Tamil Nadu",
      year: 2004,
      type: "Tsunami",
      image: "/disasters/tsunami 2004.jpg",
      description:
        "Triggered by a massive 9.1 magnitude earthquake, the 2004 tsunami devastated Tamil Nadu’s coastline. Over 8,000 people died.",
    },
    {
      id: 2,
      title: "Bhuj Earthquake",
      state: "Gujarat",
      year: 2001,
      type: "Earthquake",
      image: "/disasters/bhuj earthquake.jpg",
      description:
        "The 7.7 magnitude Bhuj earthquake destroyed over 400,000 homes and caused more than 20,000 deaths.",
    },
    {
      id: 3,
      title: "Kedarnath Disaster",
      state: "Uttarakhand",
      year: 2013,
      type: "Flood/Landslide",
      image: "/disasters/kedarnath.jpg",
      description:
        "Massive floods and landslides killed thousands and destroyed entire regions.",
    },
    {
      id: 4,
      title: "Malin Landslide",
      state: "Maharashtra",
      year: 2014,
      type: "Landslide",
      image: "/disasters/malin landslide.jpg",
      description:
        "A devastating landslide buried an entire village, killing over 150 people.",
    },
    {
      id: 5,
      title: "Chennai Floods",
      state: "Tamil Nadu",
      year: 2015,
      type: "Flood",
      image: "/disasters/chennai urban floods.jpg",
      description:
        "Heavy rainfall submerged Chennai and disrupted infrastructure.",
    },
    {
      id: 6,
      title: "Cyclone Fani",
      state: "Odisha",
      year: 2019,
      type: "Cyclone",
      image: "/disasters/cyclone fani.jpg",
      description:
        "One of the strongest cyclones in decades with winds above 200 km/h.",
    },
    {
      id: 7,
      title: "Mumbai Floods",
      state: "Maharashtra",
      year: 2021,
      type: "Flood",
      image: "/disasters/mumbai floods.jpg",
      description:
        "Severe rainfall caused massive flooding and transport shutdown.",
    },
    {
      id: 8,
      title: "Heatwave Crisis",
      state: "North India",
      year: 2022,
      type: "Heat Wave",
      image: "/disasters/heatwaves.jpg",
      description:
        "Extreme temperatures impacted millions across India.",
    }
  ];

  disasterEvents.sort((a, b) => a.year - b.year);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-4 sm:px-8 md:px-16 py-8 md:py-10">

      {/* 🔹 TITLE */}
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 mb-3">
          Disaster History Timeline (India)
        </h1>

        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
          Explore major disasters in India and understand their impact to improve future preparedness.
        </p>
      </div>

      {/* 🔹 TIMELINE */}
      <div className="overflow-x-auto scrollbar-hide pb-6">

        <div className="flex gap-6 sm:gap-10 items-start min-w-max px-2">

          {disasterEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="flex flex-col items-center cursor-pointer group w-[120px] sm:w-[140px]"
            >

              {/* IMAGE */}
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-blue-600 group-hover:scale-105 transition duration-300 shadow-md">

                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />

              </div>

              {/* YEAR */}
              <p className="mt-3 text-base sm:text-lg font-semibold text-blue-700">
                {event.year}
              </p>

              {/* TITLE */}
              <p className="text-xs sm:text-sm text-center text-gray-700">
                {event.title}
              </p>

            </div>
          ))}

        </div>
      </div>

      {/* 🔹 MODAL */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50 overflow-y-auto">

          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-4 sm:p-6 relative animate-fadeIn">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-full hover:bg-red-600"
            >
              ✖
            </button>

            {/* IMAGE */}
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="w-full h-48 sm:h-64 object-cover rounded-lg mb-4"
            />

            {/* CONTENT */}
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-3">
              {selectedEvent.title}
            </h2>

            <div className="space-y-1 text-sm sm:text-base">
              <p>
                <b>State:</b> {selectedEvent.state}
              </p>

              <p>
                <b>Year:</b> {selectedEvent.year}
              </p>

              <p>
                <b>Type:</b> {selectedEvent.type}
              </p>
            </div>

            <p className="mt-4 text-gray-600 leading-relaxed text-sm sm:text-base">
              {selectedEvent.description}
            </p>

          </div>

        </div>
      )}

    </div>
  );
}