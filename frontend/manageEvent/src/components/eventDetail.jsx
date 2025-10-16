import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API = `http://localhost:3000/all/detail/${id}`;

  useEffect(() => {
    const getDetail = async () => {
      try {
        const res = await axios.get(API);
        setEvent(res.data);
      } catch (err) {
        console.error("Error fetching event details:", err);
        setError("Sorry, something went wrong while loading this event.");
      } finally {
        setLoading(false);
      }
    };
    getDetail();
  }, [API]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-950 to-gray-900 text-white">
        <div className="text-lg font-semibold animate-pulse">
          Loading event details...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-3 text-red-400">Oops!</h2>
        <p className="text-lg mb-6">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-gray-900 to-black text-white px-6 py-16">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
        {/* Header Image */}
        <div className="relative h-64 md:h-80">
          <img
            src={
              event.img ||
              "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1000&q=80"
            }
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
          <h1 className="absolute bottom-6 left-6 text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-lg">
            {event.title}
          </h1>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10">
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            {event.description || "No description available for this event."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base">
            <div className="space-y-3">
              <p className="font-semibold text-gray-200">
                📅 Date:{" "}
                <span className="text-indigo-400">
                  {new Date(event.date).toLocaleDateString()}
                </span>
              </p>
              <p className="font-semibold text-gray-200">
                👤 Organizer:{" "}
                <span className="text-indigo-400">
                  {event.organizer?.name || "Unknown"}
                </span>
              </p>
              <p className="font-semibold text-gray-200">
                🏆 Type:{" "}
                <span className="text-indigo-400 capitalize">
                  {event.type || "N/A"}
                </span>
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-semibold text-gray-200">
                👥 Max Participants:{" "}
                <span className="text-indigo-400">
                  {event.maxParticipants || "Unlimited"}
                </span>
              </p>
              <p className="font-semibold text-gray-200">
                ⚖️ Rules / Guidelines:
              </p>
              <p className="text-gray-400 italic whitespace-pre-line">
                {event.rules || "No specific rules provided."}
              </p>
            </div>
          </div>

          {/* Button */}
          <div className="flex justify-center mt-10">
            <button
              onClick={() => navigate(-1)}
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetail;
