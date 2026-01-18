import { useState, useEffect } from "react";
import API from "../api/axios.js";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import { useAuth } from "../hooks/AuthContext.js";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { user, login, loading, initialCheckDone } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if user is already logged in (after initial check)
  useEffect(() => {
    if (initialCheckDone && user) {
      navigate("/dashboard");
    }
  }, [user, initialCheckDone, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // Call login function from context
      login(res.data.user, res.data.token);
      
      // Navigate to dashboard
      navigate("/dashboard");
      
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading while checking auth state
  if (loading || !initialCheckDone) {
    return (
      <div className="login-container">
        <div className="loading">Checking authentication...</div>
      </div>
    );
  }

  // Don't render login form if user is already logged in
  if (user) {
    return (
      <div className="login-container">
        <div className="loading">Redirecting to dashboard...</div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-header">
        <h2>Sign In</h2>
        <p>Welcome back to your account</p>
      </div>

      <form onSubmit={handleLogin}>
        <div className="input-group">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <button type="submit" className="login-button" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign In"}
        </button>

        {error && <div className="error-message">{error}</div>}

        <div className="register-link">
          <p>
            Don't have an account? <a href="/register">Sign up</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;