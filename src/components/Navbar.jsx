import React, { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  Menu,
  X
} from "lucide-react";

export default function Navbar() {

  const navigate = useNavigate();

  const location = useLocation();

  const [user, setUser] = useState(null);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const storedUser =
      localStorage.getItem("currentUser");

    if (storedUser)
      setUser(JSON.parse(storedUser));

    else
      setUser(null);

  }, [location]);

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("currentUser");

    setUser(null);

    navigate("/login");

  };

  return (

    <header className="sticky top-0 z-50 shadow-lg">

      {/* TOP STRIP */}

      <div className="bg-blue-800 text-white text-xs sm:text-sm py-2 text-center font-medium tracking-wide px-2">

        Government Disaster Preparedness Portal

      </div>

      {/* MAIN NAVBAR */}

      <div className="bg-black text-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

          {/* LOGO */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >

            <img
              src="/images/logo.png"
              alt="logo"
              className="h-10 w-10 sm:h-11 sm:w-11"
            />

            <div>

              <h1 className="text-sm sm:text-lg font-semibold leading-tight">

                Disaster Preparedness System

              </h1>

              <p className="text-[10px] sm:text-xs text-blue-200">

                Safety • Awareness • Response

              </p>

            </div>

          </Link>

          {/* DESKTOP NAV */}

          <nav className="hidden md:flex items-center gap-8 text-white font-medium">

            <Link
              to="/"
              className="hover:text-blue-300 transition"
            >
              Home
            </Link>

            <Link
              to="/learning-modules"
              className="hover:text-blue-300 transition"
            >
              Modules
            </Link>

            <Link
              to="/virtual-drills"
              className="hover:text-blue-300 transition"
            >
              Drills
            </Link>

            <Link
              to="/history"
              className="hover:text-blue-300 transition"
            >
              History
            </Link>

            <Link
              to="/emergency-kit"
              className="hover:text-blue-300 transition"
            >
              E-Kit
            </Link>

          </nav>

          {/* RIGHT SIDE */}

          <div className="hidden md:flex items-center gap-4">

            {!user ? (

              <>

                <button
                  onClick={() => navigate("/login")}
                  className="px-5 py-2 bg-white text-blue-800 font-medium rounded-md shadow hover:bg-gray-100"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/register")}
                  className="px-5 py-2 border border-white text-white rounded-md hover:bg-white hover:text-blue-800 transition"
                >
                  Register
                </button>

              </>

            ) : (

              <div className="flex items-center gap-3">

                <button
                  onClick={() => navigate("/profile")}
                  className="w-10 h-10 rounded-full bg-white text-blue-800 font-bold flex items-center justify-center"
                >

                  {user.username
                    ?.charAt(0)
                    .toUpperCase()}

                </button>

                <span className="text-white">

                  {user.username}

                </span>

                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Logout
                </button>

              </div>

            )}

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            className="md:hidden"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >

            {menuOpen
              ? <X size={28} />
              : <Menu size={28} />}

          </button>

        </div>

        {/* MOBILE MENU */}

        {menuOpen && (

          <div className="md:hidden bg-black border-t border-gray-700 px-6 py-5 space-y-4">

            <Link
              to="/"
              className="block hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/learning-modules"
              className="block hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              Modules
            </Link>

            <Link
              to="/virtual-drills"
              className="block hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              Drills
            </Link>

            <Link
              to="/history"
              className="block hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              History
            </Link>

            <Link
              to="/emergency-kit"
              className="block hover:text-blue-300"
              onClick={() => setMenuOpen(false)}
            >
              E-Kit
            </Link>

            <hr className="border-gray-700" />

            {!user ? (

              <div className="space-y-3">

                <button
                  onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                  }}
                  className="w-full py-2 bg-white text-blue-800 rounded-md font-medium"
                >
                  Login
                </button>

                <button
                  onClick={() => {
                    navigate("/register");
                    setMenuOpen(false);
                  }}
                  className="w-full py-2 border border-white rounded-md"
                >
                  Register
                </button>

              </div>

            ) : (

              <div className="space-y-3">

                <button
                  onClick={() => {
                    navigate("/profile");
                    setMenuOpen(false);
                  }}
                  className="w-full py-2 bg-white text-blue-800 rounded-md font-medium"
                >
                  Profile
                </button>

                <button
                  onClick={logout}
                  className="w-full py-2 bg-red-600 rounded-md"
                >
                  Logout
                </button>

              </div>

            )}

          </div>

        )}

      </div>

    </header>

  );
}