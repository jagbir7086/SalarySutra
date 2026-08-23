const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema({
  month: String, // e.g. "August 2026"
  year: Number,
  salary: Number,
  needs: Number,
  wants: Number,
  savings: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Salary", salarySchema);
