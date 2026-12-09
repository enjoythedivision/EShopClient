import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { API_BASE_URL } from "../api/client";

export default function Login({ setUser }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/login?useCookies=false`,
        {
          method: "POST",
          body: JSON.stringify(formData),
          headers: { "Content-Type": "application/json" },
        },
      );

      if (response.status === 401) {
        throw new Error("Invalid email or password.");
      }

      if (!response.ok) {
        throw new Error("Login failed. Please try again later.");
      }
      
      const data = await response.json();
      const userResponse = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${data.accessToken}`,
        },
      });

      if (!userResponse.ok) {
        throw new Error("Could not load user information. Please try again.");
      }

      const userData = await userResponse.json();
      sessionStorage.setItem("accessToken", data.accessToken);
      setUser({ email: userData.email, isAdmin: userData.isAdmin });
      navigate("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page container" id="main" tabIndex={-1}>
      <section className="auth-panel" aria-labelledby="login-title">
        <h1 id="login-title">Welcome back.</h1>
        <p className="auth-description">Sign in to your E-shop account.</p>

        {location.state?.registrationSuccess && (
          <p className="auth-message auth-success" role="status">
            Ο λογαριασμός δημιουργήθηκε. Κάνε login για να συνδεθείς.
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
          {error && (
            <p className="auth-message auth-error" role="alert">
              {error}
            </p>
          )}
          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Περίμενε…" : "Login"}
          </button>
        </form>

        <p className="auth-switch">
          Δεν έχεις λογαριασμό; <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}
