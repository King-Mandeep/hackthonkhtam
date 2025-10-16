import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    type: { type: String, enum: ["solo", "team"], default: "solo" },
    date: { type: Date, required: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    maxParticipants: { type: Number },
    rules: { type: String },
    img:{type:String,default:""},
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
