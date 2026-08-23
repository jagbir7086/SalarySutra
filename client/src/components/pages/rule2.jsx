import React, { useState } from "react";
import "../../style/rule2.css";
import { calculateDistribution2 } from "../../script/salaryUtils2.js";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import axios from "axios";

// Vite URL Fallback
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/salary";

function Rule2() {
  const [salary, setSalary] = useState("");
  const [distribution, setDistribution] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);

  // Month Extraction Logic (e.g. "August")
  const getMonthAndYear = () => {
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
    const date = new Date();
    return {
      currentMonth: monthNames[date.getMonth()], // Ensures exact month name string
      currentYear: date.getFullYear(),
    };
  };

  const handleToggle = async () => {
    const { currentMonth, currentYear } = getMonthAndYear();

    // 1. CLEAR / RE-ENTER LOGIC
    if (expanded) {
      const confirmClear = window.confirm(
        "Purana salary data overwrite ho jayega. Kya aap sure ho?",
      );

      if (confirmClear) {
        setLoading(true);
        try {
          await axios.delete(API_URL, {
            params: {
              month: currentMonth,
              year: currentYear.toString(),
            },
          });
          console.log("Salary data deleted successfully from backend!");
        } catch (error) {
          console.warn(
            "Backend server connection failed, resetting UI locally:",
            error,
          );
        } finally {
          setSalary("");
          setDistribution(null);
          setExpanded(false);
          setLoading(false);
        }
      }
      return;
    }

    // 2. INPUT VALIDATION
    const numSalary = Number(salary);
    if (!salary || isNaN(numSalary) || numSalary <= 0) {
      alert("Please enter a valid salary amount.");
      return;
    }

    // 3. CALCULATE DISTRIBUTION (80-20 Rule)
    const result = calculateDistribution2(numSalary);

    setDistribution(result);
    setExpanded(true);

    // 4. SAVE TO BACKEND IN BACKGROUND
    setLoading(true);
    try {
      await axios.post(API_URL, {
        month: currentMonth, // Exact current month e.g., "August"
        year: currentYear.toString(),
        salary: numSalary,
        needs: result.needs || 0,
        wants: 0,
        savings: result.savings || 0,
        housing: result.housing || 0,
        food: result.food || 0,
        transport: result.transport || 0,
        healthcare: result.healthcare || 0,
        lifestyle: result.lifestyle || 0,
        travel: result.travel || 0,
        entertainment: result.entertainment || 0,
        emergencyFund: result.emergencyFund || 0,
        investments: result.investments || 0,
        insurance: result.insurance || 0,
      });
      console.log(`Salary data saved for ${currentMonth} ${currentYear}!`);
    } catch (error) {
      console.error("Backend offline, calculated locally:", error);
      alert(
        "Calculation ready! (Note: Server disconnect hone ki waja se DB me save nahi ho paaya).",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="rule2">
      <Navbar />
      <div className={`boxen ${expanded ? "expanded" : ""}`}>
        <h2>80-20 Salary Rule</h2>
        <input
          type="number"
          placeholder="Enter Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          disabled={expanded || loading}
          min="1"
        />
        <button onClick={handleToggle} disabled={loading}>
          {loading
            ? "Processing..."
            : expanded
              ? "Clear & Re-enter"
              : "Calculate"}
        </button>

        {/* Breakdown Output Area */}
        {distribution && (
          <div className="result">
            <p>
              <strong>Expenses (80%):</strong> ₹{distribution.needs}
            </p>
            <p>
              <strong>Savings (20%):</strong> ₹{distribution.savings}
            </p>

            <hr />

            <h4>Expenses Breakdown:</h4>
            <p>Housing: ₹{distribution.housing}</p>
            <p>Food: ₹{distribution.food}</p>
            <p>Transport: ₹{distribution.transport}</p>
            <p>Healthcare: ₹{distribution.healthcare}</p>
            <p>Lifestyle: ₹{distribution.lifestyle}</p>
            <p>Travel: ₹{distribution.travel}</p>
            <p>Entertainment: ₹{distribution.entertainment}</p>

            <h4>Savings Breakdown:</h4>
            <p>Emergency Fund: ₹{distribution.emergencyFund}</p>
            <p>Investments: ₹{distribution.investments}</p>
            <p>Insurance: ₹{distribution.insurance}</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Rule2;
