import React, { useState } from "react";
import jsPDF from "jspdf";

export default function EKit() {
  const [studentInfo, setStudentInfo] = useState({
    name: "",
    blood: "",
    emergency: "",
    allergies: "",
    medical: "",
    photo: null,
  });

  // 📷 Upload Photo
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        setStudentInfo({
          ...studentInfo,
          photo: reader.result,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  // 📄 Generate PDF
  const handlePDF = () => {
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: [54, 86],
    });

    // 🎨 Background
    pdf.setFillColor(30, 64, 175);
    pdf.roundedRect(2, 2, 82, 50, 4, 4, "F");

    // 🔶 Header
    pdf.setFillColor(234, 88, 12);
    pdf.roundedRect(2, 2, 82, 10, 4, 4, "F");

    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);

    pdf.text("EMERGENCY ID CARD", 43, 8, {
      align: "center",
    });

    // 🧑 Photo
    if (studentInfo.photo) {
      pdf.addImage(studentInfo.photo, "JPEG", 6, 16, 18, 18);
    } else {
      pdf.setFillColor(255, 255, 255);
      pdf.rect(6, 16, 18, 18, "F");
    }

    // 🟡 Name
    pdf.setTextColor(255, 255, 0);
    pdf.setFontSize(10);

    pdf.text(studentInfo.name || "Your Name", 28, 18);

    // 🔴 Blood Group
    pdf.setFillColor(220, 38, 38);
    pdf.roundedRect(65, 14, 14, 7, 2, 2, "F");

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(9);

    pdf.text(studentInfo.blood || "N/A", 72, 19, {
      align: "center",
    });

    // 📄 Details
    pdf.setFontSize(7.5);
    pdf.setTextColor(255, 255, 255);

    pdf.text("Phone:", 28, 28);
    pdf.text(studentInfo.emergency || "Not Provided", 45, 28);

    pdf.text("Allergies:", 28, 34);
    pdf.text(studentInfo.allergies || "None", 45, 34);

    pdf.text("Medical:", 28, 40);

    const medicalText = pdf.splitTextToSize(
      studentInfo.medical || "None",
      35
    );

    pdf.text(medicalText, 45, 40);

    pdf.save("Emergency-ID-Card.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-6 sm:px-16 py-10">

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-800 mb-3">
          Emergency Preparedness Kit (E-Kit)
        </h1>
      </div>

      {/* Emergency Card Generator */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow-md p-6">

        <h2 className="text-2xl font-semibold text-green-700 mb-6">
          Generate Emergency ID Card
        </h2>

        {/* Inputs */}
        <div className="grid md:grid-cols-2 gap-5">

          {Object.keys(studentInfo).map(
            (field) =>
              field !== "photo" && (
                <input
                  key={field}
                  type="text"
                  placeholder={field.toUpperCase()}
                  className="p-3 border border-gray-300 rounded-lg"
                  value={studentInfo[field]}
                  onChange={(e) =>
                    setStudentInfo({
                      ...studentInfo,
                      [field]: e.target.value,
                    })
                  }
                />
              )
          )}

        </div>

        {/* 📷 Upload */}
        <div className="mt-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />
        </div>

        {/* 👀 Live Preview */}
        <div className="mt-8 flex justify-center">

          <div className="w-[340px] h-[210px] rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-900 text-white shadow-xl overflow-hidden">

            <div className="bg-orange-500 text-center py-2 font-bold">
              EMERGENCY ID CARD
            </div>

            <div className="flex p-4 gap-4">

              <div className="w-16 h-16 bg-white rounded-lg overflow-hidden">

                {studentInfo.photo && (
                  <img
                    src={studentInfo.photo}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                )}

              </div>

              <div className="flex-1">

                <div className="flex justify-between">

                  <h3 className="font-bold text-lg text-yellow-300">
                    {studentInfo.name || "Your Name"}
                  </h3>

                  <div className="bg-red-600 px-2 py-1 rounded text-sm font-bold">
                    {studentInfo.blood || "N/A"}
                  </div>

                </div>

                <div className="mt-3 text-xs space-y-1">
                  <p>📞 {studentInfo.emergency || "Not Provided"}</p>
                  <p>⚠ {studentInfo.allergies || "None"}</p>
                  <p>💊 {studentInfo.medical || "None"}</p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Download Button */}
        <button
          onClick={handlePDF}
          className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700"
        >
          Download Emergency Card (PDF)
        </button>

      </section>

      {/* 🚨 Emergency Numbers Section */}
      <section className="mt-10 bg-white border border-red-200 rounded-2xl shadow-md p-6">

        <h2 className="text-2xl font-bold text-red-700 mb-6 text-center">
          Disaster Emergency Helpline Numbers
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <div className="bg-red-50 border border-red-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-red-700">
              🚓 Police
            </h3>
            <p className="text-2xl font-semibold mt-2">
              100
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-green-700">
              🚑 Ambulance
            </h3>
            <p className="text-2xl font-semibold mt-2">
              108
            </p>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-orange-700">
              🔥 Fire Brigade
            </h3>
            <p className="text-2xl font-semibold mt-2">
              101
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-blue-700">
              🌊 Disaster Management
            </h3>
            <p className="text-2xl font-semibold mt-2">
              1078
            </p>
          </div>

          <div className="bg-pink-50 border border-pink-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-pink-700">
              👩 Women Helpline
            </h3>
            <p className="text-2xl font-semibold mt-2">
              1091
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-yellow-700">
              ☎ National Emergency
            </h3>
            <p className="text-2xl font-semibold mt-2">
              112
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}