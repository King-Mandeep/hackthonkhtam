import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { OrganizerFeature } from "./organizerFeatures";

function Home() {
  
  const token = localStorage.getItem("token");
  const decodedToken = token ? jwtDecode(token) : null;

  const [events, setEvents] = useState([]);
  const [popup, setPopup] = useState({
    visible: false,
    type: "",
    message: "",
    qrImage: "",
  });
  const [confirmPopup, setConfirmPopup] = useState({
    visible: false,
    eventId: null,
    eventName: "",
  });

  const navigate = useNavigate();

  // Fetch all events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:3000/all/getEvent");
        setEvents(res.data.events || []);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchEvents();
  }, []);

  // Handle event participation
  const handleParticipate = async (id) => {
    const token = localStorage.getItem("token");
    const API = `http://localhost:3000/participates/registerEvent`;

    try {
      const res = await axios.post(
        API,
        { eventId: id },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Participation response:", res.data);

      // ✅ Show QR code on success
      setPopup({
        visible: true,
        type: "success",
        message: res.data.message || "Registration successful!",
        qrImage: res.data.registration?.qrCodeImage || "",
      });
    } catch (err) {
      console.error(err);
      setPopup({
        visible: true,
        type: "error",
        message:
          err.response?.data?.message ||
          "Failed to participate. Please try again.",
        qrImage: "",
      });
    } finally {
      setConfirmPopup({ visible: false, eventId: null, eventName: "" });
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-500">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10 backdrop-blur-sm"></div>

      {/* Main Content */}
      <div className="relative z-20">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 py-28 md:py-36">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-xl text-white tracking-tight">
            Explore Exciting Events
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-200 mb-12 leading-relaxed">
            Participate solo or in teams. Stay ahead with upcoming events around you!
          </p>
          <button
            onClick={() => window.scrollTo({ top: 700, behavior: "smooth" })}
            className="px-7 py-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-xl hover:shadow-indigo-500/40 hover:scale-105 transition-transform duration-300"
          >
            See Events
          </button>
        </section>

        {/* Events Section */}
        <section className="max-w-7xl mx-auto px-6 pb-20 fade-page">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 text-white drop-shadow-lg">
            Upcoming Events
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {events.length > 0 ? (
              events.map((event) => (
                <div
                  key={event._id}
                  className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-lg overflow-visible transform transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-indigo-400/40 min-h-[460px]"
                >
                  {/* Event Image */}
                  <div className="relative w-full h-56 overflow-hidden rounded-t-3xl">
                    <img
                      src={
                        event.img ||
                        "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>

                  {/* Event Info */}
                  <div className="p-6 flex flex-col justify-between min-h-[300px] text-white">
                    <div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-sm opacity-90 mb-4 line-clamp-3">
                        {event.description}
                      </p>
                      <div className="text-sm opacity-80 space-y-1">
                        <p>📅 {new Date(event.date).toLocaleDateString()}</p>
                        <p>👤 Organizer: {event.organizer?.name || "Unknown"}</p>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={() =>
                          setConfirmPopup({
                            visible: true,
                            eventId: event._id,
                            eventName: event.title,
                          })
                        }
                        className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                      >
                        Participate
                      </button>
                      <button
                        onClick={() => navigate(`eventDetail/${event._id}`)}
                        className="flex-1 px-4 py-2 border border-white/30 text-white rounded-lg hover:bg-white/10 hover:border-indigo-400 transition-all duration-300"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center opacity-70 col-span-full text-gray-300">
                No upcoming events found.
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Organizer Floating Widget */}
      {decodedToken?.role === "organizer" && (
        <div className="fixed bottom-5 right-5 z-[60] w-[400px]">
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-5 border border-gray-200">
            <OrganizerFeature />
          </div>
          <button onClick={()=>navigate("/checkIn")} class="
  bg-gradient-to-r from-purple-600 to-indigo-600 
  hover:from-purple-700 hover:to-indigo-700 
  text-white font-bold py-3 px-6 
  rounded-full shadow-lg 
  transform transition-all duration-300 
  hover:scale-105 hover:shadow-xl 
  focus:outline-none focus:ring-4 focus:ring-purple-300 focus:ring-opacity-75
  flex items-center justify-center space-x-2
">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
  </svg>
  <span>Go to Check In page</span>
</button>
        </div>
      )}

      {/* Confirm Popup */}
      {confirmPopup.visible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-[70]">
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 w-[90%] max-w-md text-center animate-fadeIn">
            <h2 className="text-2xl font-semibold mb-4">
              Participate in {confirmPopup.eventName}?
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to join this event?
            </p>
            <div className="flex justify-center gap-6">
              <button
                onClick={() => handleParticipate(confirmPopup.eventId)}
                className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-300"
              >
                Yes
              </button>
              <button
                onClick={() =>
                  setConfirmPopup({ visible: false, eventId: null, eventName: "" })
                }
                className="px-6 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success / Error Popup */}
      {popup.visible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-[80]">
          <div
            className={`${
              popup.type === "success" ? "bg-white text-gray-800" : "bg-red-600 text-white"
            } rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center animate-fadeIn`}
          >
            {popup.type === "success" ? (
              <>
                <h3 className="text-2xl font-bold mb-3 text-green-600">🎉 Success!</h3>
                <p className="mb-4 font-medium">{popup.message}</p>

                {/* ✅ QR Code */}
                {popup.qrImage && (
                  <div className="flex flex-col items-center mt-4">
                    <img
                      src={popup.qrImage}
                      alt="QR Code"
                      className="w-48 h-48 border-2 border-gray-300 rounded-xl shadow-lg"
                    />
                    <p className="mt-3 text-sm text-gray-600">
                      Scan or screenshot this QR code to check in at the event.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-3">❌ Error!</h3>
                <p>{popup.message}</p>
              </>
            )}

            <div className="mt-6">
              <button
                onClick={() =>
                  setPopup({ visible: false, type: "", message: "", qrImage: "" })
                }
                className={`px-6 py-2 font-semibold rounded-lg ${
                  popup.type === "success"
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-white text-gray-800 hover:bg-gray-200"
                } transition-all duration-300`}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
