import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StaffDashboard from './pages/StaffDashboard';
import StudentDashboard from './pages/StudentDashboard';
import LearningModules from './pages/LearningModules';
import VirtualDrills from './pages/VirtualDrills';
import History from './pages/History';
import EmergencyKit from './pages/EmergencyKit';
import QuizPage from "./pages/QuizPage";
import AdminUploadModule from "./pages/AdminUploadModule";
import ModuleDetails from "./pages/ModuleDetails";
import AdminEditModule from "./pages/AdminEditModule";
import Profile from "./pages/Profile";
import Chatbot from "./pages/Chatbot";





function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/staff-dashboard" element={<StaffDashboard />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/learning-modules" element={<LearningModules />} />
            <Route path="/virtual-drills" element={<VirtualDrills />} />
            <Route path="/history" element={<History />} />
            <Route path="/emergency-kit" element={<EmergencyKit />} />

            <Route path="/admin/upload-module" element={<AdminUploadModule />} />
            <Route path="/module/:id" element={<ModuleDetails />} />
            <Route path="/quiz/:id" element={<QuizPage />} />
            <Route path="/admin/edit-module/:id" element={<AdminEditModule />} />
            <Route path="/profile" element={<Profile />} />


            <Route path="/chatbot" element={<Chatbot />} />







          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
