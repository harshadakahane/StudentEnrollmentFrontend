import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./LoginSignup.css";

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Invalid credentials");

      onLogin();
      navigate("/add-student");
    } catch (err) {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1 className="app-title">Student Enrollment System</h1>

        <form onSubmit={handleSubmit}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          {error && <div className="error">{error}</div>}
        </form>

        <div className="switch-link">
          Don&apos;t have an account? <Link to="/signup">Signup</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
