import React, { useState } from "react";
import axios from "axios";
import { QrCode, CheckCircle, XCircle } from "lucide-react";

function CheckIn() {
  const [qrToken, setQrToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCheckIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
        const token = localStorage.getItem("token");
        
      const res = await axios.post("http://localhost:3000/organizer/checkIn", { qrToken },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600 flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl w-full max-w-md p-8 text-center text-white transition-all duration-300">
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-white/20 rounded-full mb-4">
            <QrCode className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-wide mb-2">
            Event Check-In
          </h1>
          <p className="text-gray-200 text-sm">
            Enter or scan participant's QR code to verify their check-in.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleCheckIn} className="space-y-5">
          <input
            type="text"
            value={qrToken}
            onChange={(e) => setQrToken(e.target.value)}
            placeholder="Enter QR token or scan code"
            className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 outline-none transition-all duration-300"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 font-semibold text-white shadow-lg hover:opacity-90 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Check-In Now"}
          </button>
        </form>

        {/* Result Section */}
        {result && (
          <div className="mt-8 bg-white/10 border border-white/20 rounded-2xl p-6 text-left animate-fadeIn">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="text-green-400 w-10 h-10" />
            </div>
            <h2 className="text-xl font-semibold text-center text-green-300 mb-2">
              ✅ {result.message}
            </h2>
            <p className="text-sm text-gray-200">
              <span className="font-semibold text-white">Participant:</span>{" "}
              {result.participant}
            </p>
            <p className="text-sm text-gray-200">
              <span className="font-semibold text-white">Event:</span>{" "}
              {result.event}
            </p>
            <p className="text-sm text-gray-200">
              <span className="font-semibold text-white">Checked-in At:</span>{" "}
              {new Date(result.checkInTime).toLocaleString()}
            </p>
          </div>
        )}

        {/* Error Section */}
        {error && (
          <div className="mt-8 bg-red-500/20 border border-red-400/30 rounded-2xl p-6 text-center animate-fadeIn">
            <div className="flex items-center justify-center mb-3">
              <XCircle className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-lg font-semibold text-red-300">
              ❌ {error}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckIn;
