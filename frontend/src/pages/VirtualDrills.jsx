import React, { useState } from "react";

const drillIcons = {
  Earthquake: "🌍",
  Fire: "🔥",
  Flood: "🌊",
  Tornado: "🌪️",
  Pandemic: "🦠",
  "First Aid (CPR)": "🫀",
  "Road Accident": "🚗",
  "Gas Leak": "🛢️",
  Cyclone: "🌧️",
  Heatwave: "🌞",
  "Electrical Shock": "⚡",
  "Building Evacuation": "🏢",
};

const drills = {
  Earthquake: [
    { text: "Drop to the floor immediately", icon: "🧎", tip: "This prevents falling injuries." },
    { text: "Take cover under a sturdy table or desk", icon: "🪑", tip: "Protects you from falling objects." },
    { text: "Hold on until the shaking stops", icon: "🤝", tip: "Stay stable during shaking." },
    { text: "Evacuate to an open area safely", icon: "🏃", tip: "Avoid buildings after shaking stops." },
  ],

  Fire: [
    { text: "Stay calm and do not panic", icon: "😌", tip: "Panic can lead to poor decisions." },
    { text: "Activate the nearest fire alarm", icon: "🚨", tip: "Alert others immediately." },
    { text: "Follow the evacuation route", icon: "➡️", tip: "Use safe and marked exits." },
    { text: "Move to the assembly point", icon: "📍", tip: "Gather safely with others." },
  ],

  Flood: [
    { text: "Move to higher ground immediately", icon: "⛰️", tip: "Water levels can rise quickly." },
    { text: "Avoid walking or driving through flood waters", icon: "🚫", tip: "Even shallow water is dangerous." },
    { text: "Stay updated with emergency broadcasts", icon: "📻", tip: "Follow official updates." },
    { text: "Wait until authorities say it's safe", icon: "⏳", tip: "Don’t return too early." },
  ],

  Tornado: [
    { text: "Move to a small, windowless interior room", icon: "🏠", tip: "Windows are dangerous during storms." },
    { text: "Get under sturdy furniture", icon: "🛏️", tip: "Adds extra protection." },
    { text: "Cover your head and neck", icon: "🛡️", tip: "Protect vital areas." },
    { text: "Stay until the warning ends", icon: "⏱️", tip: "Leaving early can be risky." },
  ],

  Pandemic: [
    { text: "Wear a face mask properly", icon: "😷", tip: "Cover nose and mouth fully." },
    { text: "Maintain social distancing", icon: "📏", tip: "Keep safe distance from others." },
    { text: "Sanitize hands frequently", icon: "🧴", tip: "Kills germs effectively." },
    { text: "Follow health authority updates", icon: "📢", tip: "Stay informed always." },
  ],

  "First Aid (CPR)": [
    { text: "Check if the person is responsive", icon: "👀", tip: "Tap and shout to check response." },
    { text: "Call emergency services immediately", icon: "📞", tip: "Time is critical." },
    { text: "Start chest compressions", icon: "🫀", tip: "Push hard and fast in the center." },
    { text: "Continue until help arrives", icon: "⏳", tip: "Do not stop unless necessary." },
  ],

  "Road Accident": [
    { text: "Ensure your own safety first", icon: "⚠️", tip: "Avoid becoming a victim." },
    { text: "Call ambulance or emergency number", icon: "📞", tip: "Quick response saves lives." },
    { text: "Do not move seriously injured person", icon: "🚫", tip: "It may worsen injuries." },
    { text: "Provide basic first aid if trained", icon: "🩹", tip: "Control bleeding if possible." },
  ],

  "Gas Leak": [
    { text: "Do not switch on lights or appliances", icon: "💡", tip: "Can cause explosion." },
    { text: "Open doors and windows immediately", icon: "🚪", tip: "Ventilate the area." },
    { text: "Turn off gas supply if safe", icon: "🔧", tip: "Stop leakage source." },
    { text: "Evacuate and inform authorities", icon: "🏃", tip: "Stay away from danger zone." },
  ],

  Cyclone: [
    { text: "Stay indoors and secure windows", icon: "🏠", tip: "Avoid flying debris." },
    { text: "Keep emergency kit ready", icon: "🎒", tip: "Include food, water, flashlight." },
    { text: "Stay updated with weather alerts", icon: "📡", tip: "Follow official warnings." },
    { text: "Avoid coastal or low-lying areas", icon: "🌊", tip: "High flood risk." },
  ],

  Heatwave: [
    { text: "Stay hydrated throughout the day", icon: "💧", tip: "Drink water frequently." },
    { text: "Avoid going out during peak heat", icon: "🌞", tip: "Stay indoors between 12–3 PM." },
    { text: "Wear light and loose clothing", icon: "👕", tip: "Helps body stay cool." },
    { text: "Watch for heatstroke symptoms", icon: "⚠️", tip: "Dizziness, headache, nausea." },
  ],

  "Electrical Shock": [
    { text: "Do not touch the person directly", icon: "⚡", tip: "You may get shocked too." },
    { text: "Turn off power supply immediately", icon: "🔌", tip: "Cut electricity source." },
    { text: "Use non-conductive object to help", icon: "🪵", tip: "Wood or plastic only." },
    { text: "Call medical help immediately", icon: "🚑", tip: "Even small shocks are dangerous." },
  ],

  "Building Evacuation": [
    { text: "Follow marked exit routes", icon: "🚪", tip: "Do not use elevators." },
    { text: "Help others while evacuating", icon: "🤝", tip: "Assist elderly or children." },
    { text: "Stay calm and avoid rushing", icon: "😌", tip: "Prevents stampede." },
    { text: "Gather at designated assembly point", icon: "📍", tip: "For safety verification." },
  ],
};

export default function VirtualDrills() {
  const [selectedDrill, setSelectedDrill] = useState(null);
  const [index, setIndex] = useState(0);

  const startDrill = (type) => {
    setSelectedDrill(type);
    setIndex(0);
  };

  const nextStep = () => {
    if (index < drills[selectedDrill].length - 1) setIndex(index + 1);
  };

  const reset = () => {
    setSelectedDrill(null);
    setIndex(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-6">

      <h1 className="text-4xl font-bold text-center text-indigo-700 mb-8">
        🎓 Learn Disaster Safety (Interactive Drills)
      </h1>

      {!selectedDrill ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {Object.keys(drills).map((type) => (
            <div
              key={type}
              onClick={() => startDrill(type)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition p-6 text-center cursor-pointer"
            >
              <div className="text-5xl mb-3">
                    {drillIcons[type] || "🛡️"}
               </div>

              <h2 className="text-xl font-semibold text-gray-800">
                {type} Drill
              </h2>

              <p className="text-sm text-gray-600 mt-2">
                Learn real-life safety steps interactively
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-6 text-center">

          <h2 className="text-2xl font-bold text-indigo-700 mb-4">
            {selectedDrill} Training
          </h2>

          <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
            <div
              className="bg-indigo-500 h-3 rounded-full transition-all duration-300"
              style={{
                width: `${((index + 1) / drills[selectedDrill].length) * 100}%`,
              }}
            ></div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl mb-4">
            <div className="text-6xl mb-3">
              {drills[selectedDrill][index].icon}
            </div>

            <p className="text-lg font-semibold text-gray-800">
              {drills[selectedDrill][index].text}
            </p>
          </div>

          <div className="bg-yellow-100 border-l-4 border-yellow-400 p-4 rounded mb-6 text-left">
            <p className="text-sm text-yellow-800">
              💡 <strong>Did you know?</strong> {drills[selectedDrill][index].tip}
            </p>
          </div>

          <div className="flex justify-between">
            <button
              onClick={reset}
              className="px-4 py-2 bg-gray-300 rounded-full hover:bg-gray-400"
            >
              Exit
            </button>

            <button
              onClick={nextStep}
              disabled={index === drills[selectedDrill].length - 1}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50"
            >
              Next ➡️
            </button>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Step {index + 1} of {drills[selectedDrill].length}
          </p>
        </div>
      )}
    </div>
  );
}