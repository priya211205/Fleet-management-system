import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <div className="logo">
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 4L16 20L30 4H2Z" fill="#2563eb" />
            <path d="M6 4L16 16L26 4H6Z" fill="#1e293b" />
          </svg>
          <span className="logo-text">VDart</span>
        </div>

        <div className="nav-links">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">Guide</a>
          <button className="btn btn-primary">History Tracking</button>
          <button className="btn btn-primary">Admin Login</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
