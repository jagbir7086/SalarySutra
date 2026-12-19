import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../navbar.jsx";
import Footer from "../footer.jsx";
import { API_BASE_URL } from "../../config/api.js";
import "../../style/journal.css";

function Journal() {
  const [entries, setEntries] = useState([]);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    type: "Needs",
    category: "Food",
    amount: "",
    description: "",
  });

  const fetchEntries = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/journal`);
      if (res.data && res.data.data) {
        setEntries(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching journal entries:", err);
    }
  };

  useEffect(() => {
    let ignore = false;
    axios
      .get(`${API_BASE_URL}/api/journal`)
      .then((res) => {
        if (!ignore && res.data && res.data.data) {
          setEntries(res.data.data);
        }
      })
      .catch((err) => console.error("Error fetching journal entries:", err));
    return () => {
      ignore = true;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
   e.preventDefault();
   if (!formData.amount || Number(formData.amount) <= 0) {
     alert("Please enter a valid amount");
     return;
   }

   // 1. Exact Month Name Calculate Karein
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
   const dateParts = formData.date.split("-"); // YYYY-MM-DD
   const monthIndex = parseInt(dateParts[1], 10) - 1;
   const selectedMonthName = monthNames[monthIndex];

   // 2. Dashboard Mapping
   let mappedType = formData.type;
   if (formData.type === "Udhaar Given") mappedType = "Wants";
   if (formData.type === "Udhaar Received") mappedType = "Saving";

   const payload = {
     ...formData,
     type: mappedType,
     month: selectedMonthName, // DB me explicit month bhej rahe hain
     year: parseInt(dateParts[0], 10),
   };

   try {
     await axios.post(`${API_BASE_URL}/api/journal`, payload);
     alert("Journal entry added successfully!");
     setFormData({
       date: new Date().toISOString().split("T")[0],
       type: "Needs",
       category: "Food",
       amount: "",
       description: "",
     });
     fetchEntries();
   } catch (err) {
     console.error("Error saving entry:", err);
     alert(err.response?.data?.error || "Error saving entry");
   }
 };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this transaction?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/journal/${id}`);
        fetchEntries();
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  return (
    <div id="journalPage">
      <Navbar />
      <div className="journalContainer">
        <h2>Daily Expense & Journal Tracker 📝</h2>

        <form onSubmit={handleSubmit} className="journalForm">
          <div className="formGroup">
            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Type:</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="Needs">Needs (Zaroorat)</option>
              <option value="Wants">Wants (Shauk)</option>
              <option value="Saving">Saving (Jama / Income)</option>
              <option value="Udhaar Given">
                Udhaar Given (Wants me jayega)
              </option>
              <option value="Udhaar Received">
                Udhaar Received (Saving me jayega)
              </option>
            </select>
          </div>

          <div className="formGroup">
            <label>Category:</label>
            <input
              type="text"
              name="category"
              placeholder="e.g. Food, Rent, Petrol"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Amount (₹):</label>
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Notes:</label>
            <input
              type="text"
              name="description"
              placeholder="Optional details"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="saveJournalBtn">
            Save Entry
          </button>
        </form>

        <div className="journalTableSection">
          <h3>Recent Journal Records</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {entries.length > 0 ? (
                entries.map((item) => (
                  <tr key={item._id}>
                    <td>{item.date}</td>
                    <td>{item.type}</td>
                    <td>{item.category}</td>
                    <td>₹{item.amount}</td>
                    <td>{item.description || "-"}</td>
                    <td>
                      <button
                        className="delBtn"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No entries added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Journal;
