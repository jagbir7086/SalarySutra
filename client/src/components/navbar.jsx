import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "../style/navbar.css";

const Navbar = () => {
  return (
    <div id="rootnav">
      <div className="nav1">
        <img src={logo} alt="SalarySutra logo" />
        <Link to="/">
          <h3>SalarySutra</h3>
        </Link>
      </div>
      <div className="nav2">
        <Link to="/">
          <h2>Home</h2>
        </Link>
        <Link to="/about">
          <h2>About</h2>
        </Link>
        <Link to="/calculator">
          <h2>Calculator</h2>
        </Link>
        <Link to="/dashboard">
          <h2>Dashboard</h2>
        </Link>
        <Link to="/journal">
          <h2>Journal</h2>
        </Link>
        <Link to="/contact">
          <h2>Contact</h2>
        </Link>
      </div>
      <div className="nav3">
        <Link to="/register">
          <h4>Register</h4>
        </Link>
        <Link to="/login">
          <h4>Login</h4>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;