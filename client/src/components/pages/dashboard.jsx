import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import Navbar from "../navbar.jsx";
import Footer from "../footer.jsx";
import DateTimeDisplay from "./autodate.jsx";
import defaultPic from "../../assets/jagbirpic.JPG";
import { API_BASE_URL } from "../../config/api.js";
import "../../style/dashboard.css";

function Dashboard() {
  const [isEditing, setIsEditing] = useState(false);
  const [records, setRecords] = useState([]);
  const [journalEntries, setJournalEntries] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("All");

  // Profile Picture State
  const [profilePic, setProfilePic] = useState(() => {
    return localStorage.getItem("profilePic") || defaultPic;
  });
  const fileInputRef = useRef(null);

  // Profile State
  const [profile, setProfile] = useState(() => {
    const defaults = {
      fullname: "Jagbir Singh",
      dob: "1995-08-02",
      email: "jagbir@example.com",
      mobile: "9876543210",
      address: "Pune, India",
      city: "Pune",
    };

    try {
      const savedProfile = localStorage.getItem("profile");
      if (savedProfile) {
        Object.assign(defaults, JSON.parse(savedProfile));
      }
    } catch (error) {
      console.error("Error parsing profile data:", error);
    }

    try {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser.username) defaults.fullname = parsedUser.username;
        if (parsedUser.email) defaults.email = parsedUser.email;
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
    }

    return defaults;
  });

  const months = [
    "All",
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
        localStorage.setItem("profilePic", reader.result); // Temporary Local Storage Save
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (isEditing) {
      fileInputRef.current.click();
    }
  };

  const extractArrayData = (resData) => {
    if (Array.isArray(resData)) return resData;
    if (resData && typeof resData === "object") {
      if (Array.isArray(resData.data)) return resData.data;
      if (Array.isArray(resData.journal)) return resData.journal;
      if (Array.isArray(resData.journals)) return resData.journals;
      if (Array.isArray(resData.entries)) return resData.entries;
      if (Array.isArray(resData.records)) return resData.records;
    }
    return [];
  };

  const fetchDashboardData = useCallback(() => {
    axios
      .get(`${API_BASE_URL}/api/salary`)
      .then((res) => setRecords(extractArrayData(res.data)))
      .catch((err) => console.error("Error fetching salaries:", err));

    axios
      .get(`${API_BASE_URL}/api/journal`)
      .then((res) => setJournalEntries(extractArrayData(res.data)))
      .catch((err) => console.error("Error fetching journals:", err));
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const getItemMonth = (item) => {
    if (!item) return "";
    if (
      item.month &&
      typeof item.month === "string" &&
      item.month.trim() !== ""
    ) {
      return item.month.trim();
    }
    const rawDate = item.date || item.createdAt;
    if (rawDate) {
      const parts = String(rawDate).split("T")[0].split("-");
      if (parts.length >= 2) {
        const monthNum = parseInt(parts[1], 10);
        if (monthNum >= 1 && monthNum <= 12) {
          return months[monthNum];
        }
      }
    }
    return "";
  };

  const getItemYear = (item) => {
    if (!item) return new Date().getFullYear();
    if (item.year) return item.year;
    const rawDate = item.date || item.createdAt;
    if (rawDate) {
      const parts = String(rawDate).split("T")[0].split("-");
      if (parts.length >= 1) return parts[0];
    }
    return new Date().getFullYear();
  };

  const handleDeleteSalary = async (month, year) => {
    if (window.confirm(`Delete ${month} ${year} record?`)) {
      try {
        await axios.delete(
          `${API_BASE_URL}/api/salary?month=${encodeURIComponent(month)}&year=${encodeURIComponent(year)}`,
        );
        fetchDashboardData();
      } catch (error) {
        console.error("Error deleting salary:", error);
        alert("Failed to delete record.");
      }
    }
  };

  const handleSaveProfile = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.id]: e.target.value });
  };

  const getCombinedMonthlyRecords = () => {
    const monthlyMap = {};

    records.forEach((rec) => {
      const monthName = (rec.month || "").trim();
      if (!monthName) return;
      const year = rec.year || new Date().getFullYear();
      const mapKey = `${monthName.toLowerCase()}-${year}`;

      if (!monthlyMap[mapKey]) {
        monthlyMap[mapKey] = {
          month: monthName,
          year: year,
          salary: Number(rec.salary || 0),
          needs: Number(rec.needs || 0),
          wants: Number(rec.wants || 0),
          savings: Number(rec.savings || 0),
          isSalaryRecord: true,
        };
      } else {
        monthlyMap[mapKey].salary += Number(rec.salary || 0);
        monthlyMap[mapKey].needs += Number(rec.needs || 0);
        monthlyMap[mapKey].wants += Number(rec.wants || 0);
        monthlyMap[mapKey].savings += Number(rec.savings || 0);
      }
    });

    journalEntries.forEach((item) => {
      const monthName = getItemMonth(item);
      if (!monthName) return;

      const amt = Number(item.amount || 0);
      const type = (item.type || "").trim().toLowerCase();
      const year = getItemYear(item);
      const mapKey = `${monthName.toLowerCase()}-${year}`;

      if (!monthlyMap[mapKey]) {
        monthlyMap[mapKey] = {
          month: monthName,
          year: year,
          salary: 0,
          needs: 0,
          wants: 0,
          savings: 0,
          isSalaryRecord: false,
        };
      }

      if (type === "needs" || type === "need") {
        monthlyMap[mapKey].needs += amt;
      } else if (type === "wants" || type === "want") {
        monthlyMap[mapKey].wants += amt;
      } else if (type === "saving" || type === "savings") {
        monthlyMap[mapKey].savings += amt;
      }
    });

    return Object.values(monthlyMap);
  };

  const combinedRecords = getCombinedMonthlyRecords();

  const filteredCombinedRecords = combinedRecords.filter((rec) => {
    if (selectedMonth === "All") return true;
    return rec.month.toLowerCase() === selectedMonth.toLowerCase();
  });

  const calculateTotals = () => {
    let salary = 0;
    let savings = 0;
    let needs = 0;
    let wants = 0;

    filteredCombinedRecords.forEach((rec) => {
      salary += rec.salary;
      needs += rec.needs;
      wants += rec.wants;
      savings += rec.savings;
    });

    return { salary, savings, needs, wants };
  };

  const totals = calculateTotals();

  return (
    <div id="dashboards">
      <Navbar />
      <div className="dashboardContainer">
        {/* Profile Sidebar */}
        <div className="dashboard1">
          <div className="dashboardcover">
            <div className="dashboard1_1">
              <div
                className={`profilepic ${isEditing ? "editable" : ""}`}
                onClick={triggerFileInput}
                title={isEditing ? "Click to change photo" : ""}
              >
                <div className="circle1">
                  <div className="circle2">
                    <img src={profilePic} alt="Profile Picture" />
                    {isEditing && <div className="overlay">📷 Change</div>}
                  </div>
                </div>
              </div>

              {/* Hidden File Input */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: "none" }}
              />

              <div className="nametext">
                <h1>Hey! {profile.fullname} 😍</h1>
              </div>
            </div>

            <div className="dashboard1_2">
              <div className="inputarea">
                <div className="form_group">
                  <label htmlFor="fullname">Full Name:</label>
                  <input
                    id="fullname"
                    type="text"
                    value={profile.fullname}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form_group">
                  <label htmlFor="dob">Date of Birth:</label>
                  <input
                    id="dob"
                    type="date"
                    value={profile.dob}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form_group">
                  <label htmlFor="email">Email:</label>
                  <input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form_group">
                  <label htmlFor="mobile">Mobile Number:</label>
                  <input
                    id="mobile"
                    type="tel"
                    value={profile.mobile}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form_group">
                  <label htmlFor="address">Address:</label>
                  <input
                    id="address"
                    type="text"
                    value={profile.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form_group">
                  <label htmlFor="city">City:</label>
                  <input
                    id="city"
                    type="text"
                    value={profile.city}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>

            <div className="dashboard1_3">
              {!isEditing ? (
                <button className="editbtn" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
              ) : (
                <button
                  className="updatebtn"
                  onClick={handleSaveProfile}
                >
                  Save / Update
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dashboard Main Area */}
        <div className="dashboard2">
          <div className="dashboard2_1">
            <div className="welme">
              <h2>Here is your Dashboard!!</h2>
            </div>
            <div className="dateime">
              <DateTimeDisplay />
            </div>
          </div>

          <div className="dashboard2_2">
            <div className="monthsname">
              {months.map((m) => (
                <h4
                  key={m}
                  className={selectedMonth === m ? "activeMonth" : ""}
                  onClick={() => setSelectedMonth(m)}
                  style={{ cursor: "pointer" }}
                >
                  {m}
                </h4>
              ))}
            </div>

            <div className="salaryRecords">
              <h3>Monthly Financial Summary ({selectedMonth})</h3>
              <table>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Year</th>
                    <th>Salary</th>
                    <th>Needs</th>
                    <th>Wants</th>
                    <th>Savings</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCombinedRecords.length > 0 ? (
                    filteredCombinedRecords.map((r, i) => (
                      <tr key={i}>
                        <td>
                          <strong>{r.month}</strong>
                        </td>
                        <td>{r.year}</td>
                        <td>₹{r.salary}</td>
                        <td>₹{r.needs}</td>
                        <td>₹{r.wants}</td>
                        <td>₹{r.savings}</td>
                        <td>
                          {r.isSalaryRecord ? (
                            <button
                              className="deleteBtn"
                              onClick={() =>
                                handleDeleteSalary(r.month, r.year)
                              }
                            >
                              Delete
                            </button>
                          ) : (
                            <span style={{ fontSize: "12px", color: "#666" }}>
                              Journal Auto-Total
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center" }}>
                        No records found for {selectedMonth}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard2_3">
            <div>
              <h3>Total Salary</h3>
              <p>₹{totals.salary}</p>
            </div>
            <div>
              <h3>Total Needs</h3>
              <p>₹{totals.needs}</p>
            </div>
            <div>
              <h3>Total Wants</h3>
              <p>₹{totals.wants}</p>
            </div>
            <div>
              <h3>Total Savings</h3>
              <p>₹{totals.savings}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
