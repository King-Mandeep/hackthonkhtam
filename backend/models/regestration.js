import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // single participant
    qrToken: { type: String, required: true, unique: true },
    status: { type: String, enum: ["registered", "checked-in"], default: "registered" },
    checkInTime: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Registration", registrationSchema);
