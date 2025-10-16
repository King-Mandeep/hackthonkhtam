import { useState, useRef, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";


import "./Communicate.css";

// Gemini AI setup
const ai = new GoogleGenerativeAI({
  apiKey: "AIzaSyDdASbvY9bDP0_gaYH_D57APvIj8xJ3bEg",
});


export default function Communicate() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatBoxRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  // Send message to Gemini
  const sendMessage = async () => {
    if (!input.trim()) return;
  
    setMessages([...messages, { from: "user", text: input }]);
    const question = input;
    setInput("");

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: question,
        config: {
          systemInstruction: `You are EventEase Assistant for the Rangoli Event 2025.
          STRICT RULES:
          1. Only answer questions related to the Rangoli Event.
          2. Answer about: event date, time, venue, registration, attendance, team info, certificates.
          3. Be concise, friendly, and clear.
          4. If the question is unrelated, politely reply: "I only answer questions about the Rangoli Event."
          5. No code or technical content is needed.
          6. Provide links only when registration or resources are mentioned.
          7. you can give the answwer of how Rangoli is created  methods types in simple way
          Example answers:
          - "The event starts at 10 AM on October 20, 2025."
          - "Venue: Main Auditorium, Central Campus."
          - "Register here: https://eventease.in/register"`
        },
      });

      setMessages((prev) => [
        ...prev,
        { from: "bot", text: response.text }
      ]);
    } catch {
      setMessages((prev) => [...prev, { from: "bot", text: "Error! Please try again." }]);
    }
  };

  return (
    <div className="chat-app">
      <div className="chat-container">
        <h2 className="chat-heading">EventEase Assistant 💬</h2>

        <div className="chat-box" ref={chatBoxRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.from}`}>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Rangoli Event..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}
