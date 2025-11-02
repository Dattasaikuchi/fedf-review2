import "./NavBar.css"; // optional if you want separate css
import { useState } from "react";

export default function NavBar() {
  return (
    <header>
      <div className="container header-container">
        <div className="logo">
          <i className="fas fa-heartbeat"></i>
          <span>MediConnect</span>
        </div>

        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#doctors">Doctors</a></li>
            <li><a href="#howitworks">How It Works</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="auth-buttons">
          <button className="btn btn-outline">Login</button>
          <button className="btn btn-primary">Sign Up</button>
        </div>
      </div>
    </header>
  );
}
