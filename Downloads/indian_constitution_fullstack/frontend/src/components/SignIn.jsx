import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

export default function SignIn({ setIsLoggedIn, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password");
      return;
    }

    // Try backend API first, fallback to local auth
    try {
      const response = await fetch("http://localhost:9090/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });

      if (response.ok) {
        const token = await response.text();
        const userData = { email, token };
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.removeItem("guestViews");
        setIsLoggedIn(true);
        if (setUser) setUser(userData);
        navigate("/");
        return;
      }
    } catch (err) {
      // Backend not available, use local auth
    }

    // Local fallback authentication
    const userData = { email, name: email.split("@")[0] };
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.removeItem("guestViews");
    setIsLoggedIn(true);
    if (setUser) setUser(userData);
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-logo">🇮🇳</div>
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Sign in to access all features</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="auth-btn">Sign In</button>
        </form>

        <div className="auth-features">
          <p>✅ Full access to all 395 Articles</p>
          <p>✅ AI Constitutional Assistant</p>
          <p>✅ Unlimited Quiz attempts</p>
        </div>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/signup" className="link-btn">Create free account</Link>
        </p>
      </div>
    </div>
  );
}
