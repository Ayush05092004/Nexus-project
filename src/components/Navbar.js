import React, { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import "../App.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (menuOpen) setShowFeedback(false);
  };

  const openFeedback = () => {
    setShowFeedback(true);
    setMenuOpen(true);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
  <img className="nexus-logo" src="/nexuslogo.jpg" alt="Nexus Logo" />
  <h2 className="logo-text">Nexus BLR</h2>
</div>


        <div className="nav-center">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#events" className="nav-link">Events</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        <div className="nav-right">
          <button className="cta-btn" onClick={() => window.location.hash = "#events"}>
            Explore Events
          </button>

          <div className="menu-icon" onClick={toggleMenu} aria-label="menu">
            <div className={`hamb ${menuOpen ? "open" : ""}`} />
          </div>
        </div>
      </nav>

      {/* Side sliding menu */}
      <aside className={`side-menu ${menuOpen ? "open" : ""}`}>
        <div className="side-header">
          <strong>Nexus Menu</strong>
          <button className="close-btn" onClick={toggleMenu}>✕</button>
        </div>

        <nav className="side-links">
          <a href="#home" onClick={toggleMenu}>Home</a>
          <a href="#about" onClick={toggleMenu}>About</a>
          <a href="#events" onClick={toggleMenu}>Events</a>
          <a href="#older" onClick={toggleMenu}>Older Events</a>
          <a href="#contact" onClick={toggleMenu}>Contact</a>
          <button className="side-feedback" onClick={openFeedback}>Leave Feedback</button>
        </nav>

        {showFeedback && <div className="feedback-wrap"><FeedbackForm onClose={() => setShowFeedback(false)} /></div>}
      </aside>
    </>
  );
};

export default Navbar;
