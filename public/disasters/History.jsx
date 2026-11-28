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
        "Triggered by a massive 9.1 magnitude earthquake, the 2004 tsunami devastated Tamil Nadu’s coastline. Over 8,000 people died, and entire villages were swept away.",
    },
    {
      id: 2,
      title: "Bhuj Earthquake",
      state: "Gujarat",
      year: 2001,
      type: "Earthquake",
      image: "/disasters/bhuj earthquake.jpg",
      description:
        "The 7.7 magnitude Bhuj earthquake destroyed over 400,000 homes and caused more than 20,000 deaths. It remains one of the worst quakes in Indian history.",
    },
    {
      id: 3,
      title: "Kedarnath Landslide & Floods",
      state: "Uttarakhand",
      year: 2013,
      type: "Landslide",
      image: "/disasters/kedarnath.jpg",
      description:
        "Massive cloudburst and glacial melt triggered landslides and flooding in Kedarnath, killing over 5,000 people. Entire valleys were swept away.",
    },
    {
      id: 8,
      title: "Malin Landslide",
      state: "Maharashtra",
      year: 2014,
      type: "Landslide",
      image: "/disasters/malin landslide.jpg",   // Will fix after you upload
      description:
        "On 30 July 2014, a massive landslide struck Malin village in Pune district after days of heavy rainfall. The entire village was buried under mud and debris, killing over 150 people. It remains one of the worst landslide disasters in Maharashtra."
    },

    {
      id: 4,
      title: "Chennai Urban Floods",
      state: "Tamil Nadu",
      year: 2015,
      type: "Urban Floods",
      image: "/disasters/chennai urban floods.jpg",
      description:
        "Record-breaking rainfall submerged Chennai. Poor drainage worsened flooding, affecting transport, hospitals, and displacing lakhs of residents.",
    },
    {
      id: 5,
      title: "Cyclone Fani",
      state: "Odisha",
      year: 2019,
      type: "Cyclone",
      image: "/disasters/cyclone fani.jpg",
      description:
        "One of the strongest cyclones to hit India in 20 years. Wind speeds crossed 200 km/h, flattening infrastructure across Odisha.",
    },
    {
      id: 6,
      title: "Mumbai Floods",
      state: "Maharashtra",
      year: 2021,
      type: "Flood",
      image: "/disasters/mumbai floods.jpg",
      description:
        "Extreme rainfall caused severe waterlogging, property damage, and transportation shutdowns across Mumbai.",
    },
    {
      id: 7,
      title: "India Heatwave Crisis",
      state: "Delhi / North India",
      year: 2022,
      type: "Heat Wave",
      image: "/disasters/heatwaves.jpg",
      description:
        "Temperatures reached up to 49°C in Delhi. Heatwaves intensified due to climate change, affecting millions and causing health emergencies.",
    },
  ];

  // Sort events by year ASCENDING (oldest → newest)
  disasterEvents.sort((a, b) => a.year - b.year);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-10">
        Disaster History Timeline of India
      </h1>

      {/* Horizontal Timeline */}
      <div className="overflow-x-auto whitespace-nowrap p-4 flex gap-10 border-b-2 pb-6">
        {disasterEvents.map((event) => (
          <div
            key={event.id}
            onClick={() => setSelectedEvent(event)}
            className="flex flex-col items-center cursor-pointer hover:scale-105 transition"
          >
            <div className="w-32 h-32 rounded-full border-4 border-blue-500 overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-3 font-semibold text-lg">{event.year}</p>
            <p className="text-sm">{event.title}</p>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-2xl relative">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded"
            >
              ✖
            </button>

            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />

            <h2 className="text-2xl font-bold mb-2">{selectedEvent.title}</h2>

            <p><b>State:</b> {selectedEvent.state}</p>
            <p><b>Year:</b> {selectedEvent.year}</p>
            <p><b>Disaster Type:</b> {selectedEvent.type}</p>

            <p className="mt-4 text-gray-700 leading-relaxed">
              {selectedEvent.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
