import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
    leader: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        role: { type: String, enum: ["member", "co-leader"], default: "member" },
      },
    ],
    qrToken: { type: String, required: true, unique: true },
    status: { type: String, enum: ["registered", "checked-in"], default: "registered" },
    checkInTime: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Team", teamSchema);
