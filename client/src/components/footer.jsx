import React from "react";
import { Link } from "react-router-dom";
import "../style/footer.css";

const Footer = () => {
  return (
    <div id="rootfooter">
      <div className="footerpart1">
        <div className="footer1">
          <Link to="/">
            <h2>Home</h2>
          </Link>
          <Link to="/about">
            <h2>About</h2>
          </Link>
          <Link to="/contact">
            <h2>Contact</h2>
          </Link>
          <Link to="/calculator">
            <h2>Calculator</h2>
          </Link>
        </div>
        <div className="footer2">
          <Link to="/dashboard">
            <h2>Profile</h2>
          </Link>
          <Link to="/calculator">
            <h2>Salary</h2>
          </Link>
          <Link to="/journal">
            <h2>Expenses</h2>
          </Link>
          <Link to="/dashboard">
            <h2>Savings</h2>
          </Link>
        </div>
        <div className="footer3">
          <Link to="/about">
            <h2>Vision</h2>
          </Link>
          <Link to="/contact">
            <h2>Help</h2>
          </Link>
          <Link to="/register">
            <h2>Register</h2>
          </Link>
          <Link to="/login">
            <h2>Login</h2>
          </Link>
        </div>
      </div>
      <div className="footerpart2">
        <p>Created:Jagbirsingh@2026</p>
      </div>
    </div>
  );
};

export default Footer;
