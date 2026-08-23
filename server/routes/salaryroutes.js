import express from "express";
import Salary from "../models/salarymodel.js";

const router = express.Router();

// GET /api/salary
router.get("/", async (req, res) => {
  try {
    const salaries = await Salary.find().sort({ year: -1, createdAt: -1 });
    res.status(200).json({ success: true, data: salaries });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch salaries" });
  }
});

// POST /api/salary
router.post("/", async (req, res) => {
  try {
    const { month, year, salary, ...rest } = req.body;

    const updatedSalary = await Salary.findOneAndUpdate(
      { month: String(month).trim(), year: String(year) },
      {
        month: String(month).trim(),
        year: String(year),
        salary: Number(salary),
        ...rest,
      },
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
    const { month, year } = req.query;
    await Salary.findOneAndDelete({ month, year });
    res
      .status(200)
      .json({ success: true, message: "Salary record deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, error: "Failed to delete salary record" });
  }
});

export default router;
