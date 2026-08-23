import React from "react";
import "../style/footer.css";

const Footer = () => {
  return (
    <div id="rootfooter">
      <div className="footerpart1">
        <div className="footer1">
          <a href="/">
            <h2>Home</h2>
          </a>
          <a href="about">
            <h2>About</h2>
          </a>
          <a href="contact">
            <h2>Contact</h2>
          </a>
          <a href="calculator">
            <h2>Calculator</h2>
          </a>
        </div>
        <div className="footer2">
          <a href="">
            <h2>Profile</h2>
          </a>
          <a href="">
            <h2>salary</h2>
          </a>
          <a href="">
            <h2>Expenses</h2>
          </a>
          <a href="">
            <h2>Savings</h2>
          </a>
        </div>
        <div className="footer3">
          <a href="vision">
            <h2>Vision</h2>
          </a>
          <a href="help">
            <h2>Help</h2>
          </a>
          <a href="register">
            <h2>Register</h2>
          </a>
          <a href="login">
            <h2>Login</h2>
          </a>
        </div>
      </div>
      <div className="footerpart2">
        <p>Created:Jagbirsingh@2026</p>
      </div>
    </div>
  );
};

export default Footer;
