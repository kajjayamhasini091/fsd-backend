import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ onLogout, isLoggedIn, user, onNavigate }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    if (!isLoggedIn && onNavigate) onNavigate();
    setMenuOpen(false);
  };

  return (
    <header className="nav-wrap">
      <div className="nav-left">
        <Link to="/" className="site-title-link" onClick={() => setMenuOpen(false)}>
          <span className="site-emblem">🇮🇳</span>
          <div>
            <h1 className="site-title">Indian Constitution Portal</h1>
            <span className="site-sub">Satyameva Jayate</span>
          </div>
        </Link>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav-center ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={handleNavClick}>Home</Link>
        <Link to="/articles" onClick={handleNavClick}>Articles</Link>
        <Link to="/rights" onClick={handleNavClick}>Rights</Link>
        <Link to="/quiz" onClick={handleNavClick}>
          Quiz {!isLoggedIn && <span className="nav-lock">🔒</span>}
        </Link>
        {isLoggedIn && (
          <Link to="/ai-assistant" onClick={() => setMenuOpen(false)} className="nav-ai-link">
            ⚖️ AI Assistant
          </Link>
        )}
      </nav>

      <div className="nav-right">
        {isLoggedIn ? (
          <>
            <span className="nav-user">👤 {user?.name || user?.email?.split("@")[0] || "User"}</span>
            <button className="btn-logout" onClick={() => { onLogout(); setMenuOpen(false); }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="btn-nav-signin" onClick={() => { navigate("/signin"); setMenuOpen(false); }}>
              Sign In
            </button>
            <button className="btn-nav-signup" onClick={() => { navigate("/signup"); setMenuOpen(false); }}>
              Sign Up
            </button>
          </>
        )}
      </div>
    </header>
  );
}
