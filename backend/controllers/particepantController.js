import crypto from "crypto";
import QRCode from "qrcode";
import Event from "../models/event.js";
import Registration from "../models/regestration.js";


export const eventRegister = async (req, res) => {
  try {
    console.log("started");
    
    const { eventId} = req.body;
    const userId=req.user.userId;
console.log(eventId,userId);

    // 1️⃣ Validate input
    if (!eventId || !userId) {
      return res.status(400).json({ message: "eventId and userId are required" });
    }

    // 2️⃣ Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // 3️⃣ Check if user already registered
    const existing = await Registration.findOne({ event: eventId, user: userId });
    if (existing) {
      return res.status(400).json({ message: "User already registered for this event" });
    }

    // 4️⃣ Create unique QR token
    const qrToken = crypto.randomBytes(10).toString("hex");

    // 5️⃣ Generate QR image
    const qrData = {
      eventId,
      userId,
      qrToken
    };
    const qrCodeImage = await QRCode.toDataURL(JSON.stringify(qrData));

    // 6️⃣ Save registration
    const registration = await Registration.create({
      event: eventId,
      user: userId,
      qrToken,
      qrCode: qrCodeImage,   // optional field in model
      status: "registered",
    });

    // 7️⃣ Return success response
    res.status(201).json({
      message: "Registration successful!",
      registration: {
        id: registration._id,
        event: event.title,
        user: userId,
        qrToken,
        qrCodeImage, // base64 image (can be shown in <img src="..." />)
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};





