import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

export default function SignUp({ setIsLoggedIn, setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Try backend API
    try {
      const response = await fetch("http://localhost:9090/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (response.ok) {
        const token = await response.text();
        const userData = { email, name, token };
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.removeItem("guestViews");
        setIsLoggedIn(true);
        if (setUser) setUser(userData);
        navigate("/");
        return;
      }
    } catch (err) {
      // fallback to local
    }

    const userData = { email, name };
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
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join to explore the Indian Constitution</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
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
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="auth-btn">Create Account</button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/signin" className="link-btn">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
