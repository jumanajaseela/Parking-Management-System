// ================= SERVER SETUP =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const slotRoutes = require("./routes/slots");


dotenv.config();

const app = express();

// ================= MIDDLEWARE =================

app.use(cors({
  origin: "*", // ✅ allow all (safe for dev)
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// ================= ROUTES =================

// ✅ TEST ROUTES
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend OK 🚀" });
});

// ✅ AUTH ROUTES (IMPORTANT)
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);

app.use("/api/slots", slotRoutes); 

const locationRoutes = require("./routes/locationRoutes"); // ✅ ADD THIS
app.use("/api/locations", locationRoutes);

const reportRoutes = require("./routes/reportRoutes");
app.use("/api/reports", reportRoutes);

// ================= DATABASE =================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

