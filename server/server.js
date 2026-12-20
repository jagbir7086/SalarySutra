import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

// Models
import Journal from "./models/journal.js";

// External Routers
import salaryRouter from "./routes/salaryroutes.js";
import authRouter from "./routes/authRoutes.js";

const app = express();

/* ==================== MIDDLEWARES ==================== */
const defaultOrigins = [
  "http://localhost:5173",
  "https://salary-sutra-dusky.vercel.app",
];
const envOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultOrigins, ...envOrigins])];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());

/* ==================== DATABASE CONNECTION ==================== */
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/salarysutra";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ==================== HEALTH CHECK ==================== */
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "SalarySutra API is running" });
});

/* ==================== ROUTES MOUNTING ==================== */
// All /api/auth requests (register, login)
app.use("/api/auth", authRouter);

// All /api/salary requests
app.use("/api/salary", salaryRouter);

/* ==================== JOURNAL ROUTES ==================== */
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const VALID_JOURNAL_TYPES = ["Needs", "Wants", "Saving"];

app.post("/api/journal", async (req, res) => {
  try {
    const { date, type, category, amount, description } = req.body;
    const numericAmount = Number(amount);

    if (!date || !type || !category || amount === undefined || amount === "") {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res
        .status(400)
        .json({ error: "Amount must be a positive number" });
    }

    if (!VALID_JOURNAL_TYPES.includes(type)) {
      return res
        .status(400)
        .json({ error: "Type must be Needs, Wants, or Saving" });
    }

    const parts = String(date).split("-");
    if (parts.length < 3) {
      return res
        .status(400)
        .json({ error: "Date must be in YYYY-MM-DD format" });
    }

    const year = parseInt(parts[0], 10);
    const mIdx = parseInt(parts[1], 10) - 1;
    const month = MONTH_NAMES[mIdx];

    if (!month || Number.isNaN(year)) {
      return res.status(400).json({ error: "Invalid date value" });
    }

    const newEntry = new Journal({
      date: String(date).trim(),
      month,
      year,
      type,
      category: String(category).trim(),
      amount: numericAmount,
      description: description ? String(description).trim() : "",
    });

    await newEntry.save();
    return res
      .status(201)
      .json({ message: "Saved successfully!", data: newEntry });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.get("/api/journal", async (req, res) => {
  try {
    const entries = await Journal.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: entries });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to fetch journal entries" });
  }
});

app.delete("/api/journal/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid journal entry ID" });
    }

    const deleted = await Journal.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Journal entry not found" });
    }

    return res.json({ message: "Deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to delete" });
  }
});

/* ==================== SERVER START ==================== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`),
);
