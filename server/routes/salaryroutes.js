import express from "express";
import Salary from "../models/salarymodel.js";

const router = express.Router();

const NUMERIC_FIELDS = [
  "needs",
  "wants",
  "savings",
  "housing",
  "food",
  "transport",
  "healthcare",
  "emergencyFund",
  "investments",
  "insurance",
  "lifestyle",
  "travel",
  "entertainment",
];

// GET /api/salary
router.get("/", async (req, res) => {
  try {
    const salaries = await Salary.find().sort({ year: -1, createdAt: -1 });
    res.status(200).json({ success: true, data: salaries });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, error: error.message || "Failed to fetch salaries" });
  }
});

// POST /api/salary
router.post("/", async (req, res) => {
  try {
    const { month, year, salary } = req.body;
    const cleanMonth = String(month || "").trim();
    const cleanYear = String(year || "").trim();
    const numericSalary = Number(salary);

    if (!cleanMonth || !cleanYear || salary === undefined || salary === "") {
      return res.status(400).json({
        success: false,
        error: "Month, year, and salary are required",
      });
    }

    if (!Number.isFinite(numericSalary) || numericSalary <= 0) {
      return res.status(400).json({
        success: false,
        error: "Salary must be a positive number",
      });
    }

    const updateDoc = {
      month: cleanMonth,
      year: cleanYear,
      salary: numericSalary,
    };

    for (const field of NUMERIC_FIELDS) {
      const value = Number(req.body[field]);
      updateDoc[field] = Number.isFinite(value) ? value : 0;
    }

    const updatedSalary = await Salary.findOneAndUpdate(
      { month: cleanMonth, year: cleanYear },
      updateDoc,
      { new: true, upsert: true, runValidators: true },
    );

    res.status(200).json({ success: true, data: updatedSalary });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/salary
router.delete("/", async (req, res) => {
  try {
    const cleanMonth = String(req.query.month || "").trim();
    const cleanYear = String(req.query.year || "").trim();

    if (!cleanMonth || !cleanYear) {
      return res.status(400).json({
        success: false,
        error: "Month and year query parameters are required",
      });
    }

    const deleted = await Salary.findOneAndDelete({
      month: cleanMonth,
      year: cleanYear,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: "Salary record not found",
      });
    }

    res
      .status(200)
      .json({ success: true, message: "Salary record deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Failed to delete salary record",
    });
  }
});

export default router;
