import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { API_BASE_URL } from "../api/client";

export default function Login({ setUser }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/login?useCookies=false`,
        {
          method: "POST",
          body: JSON.stringify(formData),
          headers: { "Content-Type": "application/json" },
        },
      );

      if (!response.ok) {
        throw new Error("Connection failed. Try again.");
      }
      const data = await response.json();
      sessionStorage.setItem("accessToken", data.accessToken);
      setUser({ email: formData.email });
      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        {location.state?.registrationSuccess && (
          <p>Ο λογαριασμός δημιουργήθηκε. Κάνε login για να συνδεθείς.</p>
        )}
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <button type="submit">Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </>
  );
}
