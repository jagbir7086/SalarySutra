
const Salary = require("../models/salaryModel");

exports.saveSalary = async (req, res) => {
  const { month, year, salary, ...distribution } = req.body;

  try {
    // check if salary for same month/year already exists
    let existing = await Salary.findOne({ month, year });

    if (existing) {
      // update existing record
      existing.salary = salary;
      Object.assign(existing, distribution);
      await existing.save();
      return res.json({ message: "Salary updated successfully!" });
    } else {
      // create new record
      const newSalary = new Salary({ month, year, salary, ...distribution });
      await newSalary.save();
      return res.json({ message: "Salary saved successfully!" });
    }
  } catch (err) {
    res.status(500).json({ error: "Error saving salary" });
  }
};
