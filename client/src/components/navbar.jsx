import React from 'react';
import "../style/navbar.css"

const Navbar = () => {
  return (
    <div id="rootnav">
          <div className="nav1">
              <img src="./src/assets/logo.png" alt="logo" />
        <a href="/">
          <h3>SalarySutra</h3>
        </a>
      </div>
      <div className="nav2">
        <a href="/">
          <h2>Home</h2>
        </a>
        <a href="about">
          <h2>About</h2>
        </a>
        <a href="calculator">
          <h2>Calculator</h2>
        </a>
        <a href="dashboard"><h2>Dashboard</h2></a>
        <a href="journal"><h2>Journal</h2></a>
        <a href="contact"><h2>Contact</h2></a>
      </div>
          <div className="nav3">
              <a href="register"><h4>Register</h4></a>
              <a href="login"><h4>Login</h4></a>
      </div>
    </div>
  );
}

export default Navbar