import Salary from "../models/salarymodel.js";

export const saveSalary = async (req, res) => {
  const { month, year, salary, ...distribution } = req.body;

  try {
    const cleanMonth = String(month || "").trim();
    const cleanYear = String(year || "").trim();
    const numericSalary = Number(salary);

    if (!cleanMonth || !cleanYear || !Number.isFinite(numericSalary) || numericSalary <= 0) {
      return res.status(400).json({ error: "Valid month, year, and salary are required" });
    }

    const existing = await Salary.findOne({ month: cleanMonth, year: cleanYear });

    if (existing) {
      existing.salary = numericSalary;
      Object.assign(existing, distribution);
      await existing.save();
      return res.json({ message: "Salary updated successfully!" });
    }

    const newSalary = new Salary({
      month: cleanMonth,
      year: cleanYear,
      salary: numericSalary,
      ...distribution,
    });
    await newSalary.save();
    return res.json({ message: "Salary saved successfully!" });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Error saving salary" });
  }
};
