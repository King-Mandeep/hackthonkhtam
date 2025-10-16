import React, { useState } from "react";
import axios from "axios";

function CreateEventForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
    date: "",
    maxParticipants: "",
    rules: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:3000/organizer/setEvent",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage(res.data.message || "Event created successfully!");
      setFormData({
        title: "",
        description: "",
        type: "",
        date: "",
        maxParticipants: "",
        rules: "",
      });
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Something went wrong while creating the event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative py-16 px-6 flex justify-center items-center bg-transparent z-30">
      <div className="w-full max-w-2xl bg-[#0f172a]/70 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-10 text-gray-100">
        <h2 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
          Create a New Event 🚀
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-300">
              Event Title *
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
              placeholder="Enter event title"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-300">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
              placeholder="Describe your event briefly..."
            ></textarea>
          </div>

          {/* Type + Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-300">
                Event Type
              </label>
              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                placeholder="e.g. Hackathon, Workshop"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-300">
                Date *
              </label>
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
              />
            </div>
          </div>

          {/* Max Participants */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-300">
              Max Participants
            </label>
            <input
              type="number"
              name="maxParticipants"
              value={formData.maxParticipants}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
              placeholder="e.g. 100"
            />
          </div>

          {/* Rules */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-300">
              Rules / Guidelines
            </label>
            <textarea
              name="rules"
              value={formData.rules}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
              placeholder="List rules or instructions..."
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-pink-400/40 hover:scale-105 transition-transform duration-300 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>

        {/* Message */}
        {message && (
          <div
            className={`mt-6 text-center text-sm font-medium ${
              message.toLowerCase().includes("success")
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateEventForm;
