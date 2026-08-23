import React, { useState } from "react";
import axios from "axios";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import "../../style/register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      alert("⚠️ Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        },
      );

      if (response.data.success) {
        alert("🎉 Congratulations, you registered successfully!");
        setFormData({
          username: "",
          email: "",
          password: "",
          confirm_password: "",
        });
      }
    } catch (error) {
      alert(error.response?.data?.message || "❌ Registration failed!");
    }
  };

  return (
    <div id="register">
      <Navbar />
      <div className="register_container">
        <div className="register_left">
          <h1>Join SalarySutra Today!</h1>
          <p>
            Discover your true earning potential and take control of your
            financial future with SalarySutra. Join our community of
            professionals who are unlocking the secrets to salary transparency
            and career growth. Sign up now to access personalized salary
            insights, industry benchmarks, and a supportive network that will
            empower you to negotiate better salaries and make informed career
            decisions. Don't miss out on the opportunity to elevate your earning
            potential – register today and start your journey towards financial
            success with SalarySutra!
          </p>
        </div>
        <div className="register_right">
          <h2>Sign Up</h2>
          <form id="regi" className="register_form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
              required
            />
            <button type="submit">Register</button>
            <h4>
              Already have an account? <a href="/login">Login</a>
            </h4>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
