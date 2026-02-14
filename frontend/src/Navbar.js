import React from 'react'
import './index.css';


function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-5 py-2">
      <div className="container-fluid">
        
        {/* Logo */}
        <a className="navbar-brand fw-bold text-warning" href="/">
          <img
            src="/media/logo.png"
            alt="Logo"
            width="50"
            className="me-2"
          />
          BeComfort
        </a>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav" >
          <ul className="navbar-nav align-items-center gap-4">
            <li className="nav-item">
              <a className="nav-link active text-warning" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/services">Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/industrial-training">Industrial Training</a>
            </li>
            <li className="nav-item ms-3">
              <a className="btn btn-warning text-white px-4" href="/contact">
                Contact
              </a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;