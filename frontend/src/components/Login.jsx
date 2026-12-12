
import { useState } from "react";
import axios from "axios";

const API_BASE_URL = "https://libraryms-backend-92l7.onrender.com/api/";

function Login({ onLoginSuccess, onShowRegister }) {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        `${API_BASE_URL}login/`,
        credentials
      );

      onLoginSuccess(response.data.access, response.data.refresh);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Invalid email address or password."
      );
    }
  };

  return (
    <div className="auth-container">
      <form
        className="auth-form"
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <h2>Welcome Back</h2>
        <p>Login to your library account.</p>

        {error && (
          <p className="error-message">{error}</p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={credentials.email}
          onChange={handleChange}
          autoComplete="off"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={credentials.password}
          onChange={handleChange}
          autoComplete="off"
          required
        />

        <button type="submit">Login</button>

        <p>
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onShowRegister}
          >
            Register here
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
