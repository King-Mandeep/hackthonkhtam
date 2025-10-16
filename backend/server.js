import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authroutes from "./routes/authroutes.js";
import organizerroutes from "./routes/organizerroute.js";
import allroutes from "./routes/allroutes.js";
import participentsRoutes from "./routes/particepentRoute.js";
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB connection
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use("/auth",authroutes);
app.use("/organizer",organizerroutes);
app.use("/all",allroutes);
app.use("/participates",participentsRoutes);
// Example route import
// import eventRoutes from "./routes/eventRoutes.js";
// app.use("/api/events", eventRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
