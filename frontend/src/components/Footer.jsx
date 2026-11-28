import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-950 via-gray-900 to-black text-gray-300 mt-16 border-t border-gray-800">

      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* ABOUT */}
        <div>
          <div className="flex items-center gap-3 mb-4">

            <div className="bg-blue-700 p-3 rounded-xl shadow-lg">
              <ShieldCheck className="text-white" size={26} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                Disaster Preparedness
              </h2>

              <p className="text-xs text-blue-300">
                Safety • Awareness • Response
              </p>
            </div>

          </div>

          <p className="text-sm leading-6 text-gray-400">
            An interactive disaster preparedness platform designed to
            educate students and institutions through simulations,
            emergency drills, awareness programs, and response training.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">

            <li>
              <Link
                to="/"
                className="hover:text-blue-300 transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/learning-modules"
                className="hover:text-blue-300 transition"
              >
                Learning Modules
              </Link>
            </li>

            <li>
              <Link
                to="/virtual-drills"
                className="hover:text-blue-300 transition"
              >
                Virtual Drills
              </Link>
            </li>

            <li>
              <Link
                to="/history"
                className="hover:text-blue-300 transition"
              >
                Disaster History
              </Link>
            </li>

            <li>
              <Link
                to="/emergency-kit"
                className="hover:text-blue-300 transition"
              >
                Emergency Kit
              </Link>
            </li>

          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Contact Information
          </h3>

          <div className="space-y-4 text-sm">

            <div className="flex items-start gap-3">
              <Mail className="text-blue-400 mt-1" size={18} />

              <p className="hover:text-blue-300 transition cursor-pointer">
                support@disasterprep.com
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="text-green-400 mt-1" size={18} />

              <p className="hover:text-green-300 transition cursor-pointer">
                +91 98765 43210
              </p>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="text-red-400 mt-1" size={18} />

              <p>
                Disaster Management Center,
                Maharashtra, India
              </p>
            </div>

          </div>
        </div>

      </div>

      

    </footer>
  );
}