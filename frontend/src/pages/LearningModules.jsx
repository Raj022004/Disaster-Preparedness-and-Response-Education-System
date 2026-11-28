import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

const LearningModules = () => {

  const navigate = useNavigate();

  const [modules, setModules] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/api/modules")

      .then((res) => res.json())

      .then((data) => setModules(data))

      .catch((err) => console.log(err));

  }, []);

  // 🎨 Dynamic Color

  const getColor = (title) => {

    const colors = [

      "from-blue-500 to-blue-700",

      "from-green-500 to-green-700",

      "from-red-500 to-red-700",

      "from-yellow-500 to-orange-600",

      "from-purple-500 to-purple-700"

    ];

    let index = title.length % colors.length;

    return colors[index];

  };

  // 🔠 Initial Letter

  const getInitial = (title) => {

    return title?.charAt(0).toUpperCase();

  };

  return (

    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 px-4 sm:px-8 md:px-16 py-10 md:py-12 overflow-x-hidden">

      {/* HEADER */}

      <div className="text-center mb-10 md:mb-12">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 leading-tight">

          Disaster Learning Modules

        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">

          Access structured training programs to
          enhance disaster awareness, preparedness,
          and response skills.

        </p>

      </div>

      {/* MODULE CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

        {modules.map((m) => (

          <div
            key={m._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-1 border flex flex-col"
          >

            {/* HEADER */}

            <div
              className={`h-28 sm:h-32 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold rounded-t-2xl bg-gradient-to-r ${getColor(m.title)}`}
            >

              {getInitial(m.title)}

            </div>

            {/* CONTENT */}

            <div className="p-5 sm:p-6 text-center flex flex-col flex-grow">

              <h2 className="text-lg sm:text-xl font-semibold text-blue-800 mb-3">

                {m.title}

              </h2>

              <p className="text-gray-600 text-sm leading-relaxed flex-grow">

                {m.description ||
                  "Learn essential disaster preparedness skills."}

              </p>

              {/* BUTTON */}

              <button
                onClick={() =>
                  navigate(`/module/${m._id}`)
                }
                className="mt-5 w-full bg-blue-700 text-white py-2.5 rounded-lg hover:bg-blue-800 transition font-medium"
              >

                View Module →

              </button>

            </div>

          </div>

        ))}

      </div>

      {/* EMPTY STATE */}

      {modules.length === 0 && (

        <p className="text-center text-gray-500 mt-10 text-sm sm:text-base">

          No modules available right now.

        </p>

      )}

    </div>

  );

};

export default LearningModules;