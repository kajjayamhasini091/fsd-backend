import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Articles from "./components/Articles";
import FundamentalRights from "./components/FundamentalRights";
import Quiz from "./components/Quiz";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import AIAssistant from "./components/AIAssistant";
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [guestPageViews, setGuestPageViews] = useState(0);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const navigate = useNavigate();

  // Free access limit for guests
  const GUEST_PAGE_LIMIT = 3;

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setIsLoggedIn(true);
      setUser(JSON.parse(stored));
    }
    const views = parseInt(localStorage.getItem("guestViews") || "0");
    setGuestPageViews(views);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    navigate("/");
  };

  const handleGuestNavigation = () => {
    if (!isLoggedIn) {
      const newViews = guestPageViews + 1;
      setGuestPageViews(newViews);
      localStorage.setItem("guestViews", newViews.toString());
      if (newViews >= GUEST_PAGE_LIMIT) {
        setShowLoginPrompt(true);
      }
    }
  };

  return (
    <div className="app-root">
      <Navbar
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
        user={user}
        onNavigate={handleGuestNavigation}
      />

      {showLoginPrompt && !isLoggedIn && (
        <div className="login-prompt-banner">
          <span>🔒 You've used your free preview. Sign in for unlimited access to all features.</span>
          <div className="prompt-actions">
            <button onClick={() => navigate("/signin")} className="btn-signin-prompt">Sign In</button>
            <button onClick={() => navigate("/signup")} className="btn-signup-prompt">Create Account</button>
            <button onClick={() => setShowLoginPrompt(false)} className="btn-dismiss">✕</button>
          </div>
        </div>
      )}

      <div className="page-wrapper">
        <Routes>
          {/* Public routes - accessible to all */}
          <Route path="/" element={<Home isLoggedIn={isLoggedIn} onNavigate={handleGuestNavigation} />} />
          <Route path="/signin" element={<SignIn setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
          <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />

          {/* Semi-restricted: visible but prompts login after limit */}
          <Route
            path="/articles"
            element={
              <Articles
                isLoggedIn={isLoggedIn}
                onNavigate={handleGuestNavigation}
                guestViews={guestPageViews}
                guestLimit={GUEST_PAGE_LIMIT}
              />
            }
          />
          <Route
            path="/rights"
            element={
              <FundamentalRights
                isLoggedIn={isLoggedIn}
                onNavigate={handleGuestNavigation}
                guestViews={guestPageViews}
                guestLimit={GUEST_PAGE_LIMIT}
              />
            }
          />

          {/* Login required for AI and Quiz */}
          <Route
            path="/quiz"
            element={
              isLoggedIn
                ? <Quiz />
                : <GuestGate navigate={navigate} feature="Constitution Quiz" />
            }
          />
          <Route
            path="/ai-assistant"
            element={
              isLoggedIn
                ? <AIAssistant user={user} />
                : <GuestGate navigate={navigate} feature="AI Constitutional Assistant" />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {isLoggedIn && <AIAssistantFab navigate={navigate} />}
      <Footer />
    </div>
  );
}

function GuestGate({ navigate, feature }) {
  return (
    <div className="guest-gate">
      <div className="guest-gate-box">
        <div className="gate-icon">🔐</div>
        <h2>Login Required</h2>
        <p>The <strong>{feature}</strong> is available to registered members.</p>
        <p>Sign in or create a free account to access all features.</p>
        <div className="gate-actions">
          <button onClick={() => navigate("/signin")} className="btn-primary">Sign In</button>
          <button onClick={() => navigate("/signup")} className="btn-secondary">Create Free Account</button>
        </div>
      </div>
    </div>
  );
}

function AIAssistantFab({ navigate }) {
  return (
    <button className="ai-fab" onClick={() => navigate("/ai-assistant")} title="Ask AI about the Constitution">
      <span className="ai-fab-icon">🤖</span>
      <span className="ai-fab-label">AI Assistant</span>
    </button>
  );
}
