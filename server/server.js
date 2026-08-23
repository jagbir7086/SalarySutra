import express from "express";
import cors from "cors";
import mongoose from "mongoose";

// Models
import Journal from "./models/Journal.js";
import Salary from "./models/salarymodel.js";

// External Routers
import salaryRouter from "./routes/salaryroutes.js";
import authRouter from "./routes/authRoutes.js"; // <--- Auth Router Import

const app = express();

/* ==================== MIDDLEWARES ==================== */
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

/* ==================== DATABASE CONNECTION ==================== */
mongoose
  .connect("mongodb://127.0.0.1:27017/salarysutra")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ==================== ROUTES MOUNTING ==================== */
// All /api/auth requests (register, login)
app.use("/api/auth", authRouter);

// All /api/salary requests
app.use("/api/salary", salaryRouter);

/* ==================== JOURNAL ROUTES ==================== */
app.post("/api/journal", async (req, res) => {
  try {
    const { date, type, category, amount, description } = req.body;

    if (!date || !type || !category || !amount) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const parts = date.split("-");
    const monthNames = [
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

    let month = "";
    let year = new Date().getFullYear();

    if (parts.length >= 2) {
      const mIdx = parseInt(parts[1], 10) - 1;
      month = monthNames[mIdx] || "";
      year = parseInt(parts[0], 10);
    }

    const newEntry = new Journal({
      date,
      month,
      year,
      type,
      category,
      amount: Number(amount),
      description,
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
    return res.status(500).json({ error: "Failed to fetch journal entries" });
  }
});

app.delete("/api/journal/:id", async (req, res) => {
  try {
    await Journal.findByIdAndDelete(req.params.id);
    return res.json({ message: "Deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete" });
  }
});

/* ==================== SERVER START ==================== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`),
);
