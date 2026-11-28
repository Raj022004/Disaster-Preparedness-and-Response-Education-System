import React, { useState } from "react";
import jsPDF from "jspdf";

export default function EmergencyCardMaker() {
  const [form, setForm] = useState({
    name: "",
    blood: "",
    emergency: "",
    allergies: "",
    medical: "",
  });

  const createPDF = () => {
    const pdf = new jsPDF();
    pdf.setFontSize(20);
    pdf.text("Emergency Card", 20, 20);

    pdf.setFontSize(12);
    pdf.text(`Name: ${form.name}`, 20, 40);
    pdf.text(`Blood Group: ${form.blood}`, 20, 55);
    pdf.text(`Emergency Contact: ${form.emergency}`, 20, 70);
    pdf.text(`Allergies: ${form.allergies}`, 20, 85);
    pdf.text(`Medical Conditions: ${form.medical}`, 20, 100);

    pdf.save("EmergencyCard.pdf");
  };

  return (
    <div className="p-6 bg-gray-100 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Create Emergency Card</h2>

      {Object.keys(form).map((field) => (
        <input
          key={field}
          type="text"
          placeholder={field.toUpperCase()}
          className="block mb-2 p-2 border rounded"
          value={form[field]}
          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
        />
      ))}

      <button
        onClick={createPDF}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
      >
        Download PDF
      </button>
    </div>
  );
}
