import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import "../../style/login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Login Handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        },
      );

      if (response.data.success) {
        alert(`Welcome back, ${response.data.user.username}! 🎉`);

        // 1. User details ko LocalStorage me Save karein
        localStorage.setItem("user", JSON.stringify(response.data.user));

        // 2. Direct Dashboard / Home page par navigate karein
        navigate("/dashboard"); // Agar aapka route "/" hai toh navigate('/') kar lijiye
      }
    } catch (error) {
      alert(error.response?.data?.message || "❌ Invalid Email or Password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div id="login">
        <Navbar />
        <div className="login_container">
          <div className="login_left">
            <h1>About Us</h1>
            <p>
              SalarySutra is a modern fintech-inspired initiative designed to
              help salaried individuals manage, save, and grow their income
              effectively. It blends traditional wisdom with modern financial
              planning, offering practical tools for budgeting, expense
              tracking, and wealth-building.
            </p>
          </div>

          <div className="login_right">
            <h2>Login</h2>
            <form className="login_form" onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
              <h4>
                Don't have an account? <a href="/register">Register</a>
              </h4>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
