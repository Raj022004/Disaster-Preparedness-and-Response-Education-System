import React, { useState } from "react";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const newChat = [...chat, { sender: "user", text: message }];
    setChat(newChat);

    const res = await fetch("http://localhost:5000/api/chat/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    setChat([
      ...newChat,
      { sender: "bot", text: data.reply }
    ]);

    setMessage("");
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">

      <h1 className="text-2xl font-bold mb-4 text-center">
        🤖 Disaster Safety Chatbot
      </h1>

      <div className="bg-white p-4 rounded-lg shadow h-[400px] overflow-y-auto">
        {chat.map((msg, i) => (
          <div key={i} className={`mb-3 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
            <span className={`inline-block px-3 py-2 rounded-lg ${
              msg.sender === "user"
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex mt-4 gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about disaster safety..."
          className="flex-1 border p-2 rounded-lg"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 rounded-lg"
        >
          Send
        </button>
      </div>

    </div>
  );
}