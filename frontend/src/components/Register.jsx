
import { useState } from "react";
import axios from "axios";

const API_BASE_URL = "https://libraryms-backend-92l7.onrender.com/api/";

function Register({ onShowLogin }) {
  const [user, setUser] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [generatedUsername, setGeneratedUsername] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setGeneratedUsername("");

    if (user.password !== user.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}register/`,
        {
          full_name: user.full_name,
          email: user.email,
          phone: user.phone,
          password: user.password,
        }
      );

      setGeneratedUsername(response.data.username);
      setMessage("Registration successful! Your account has been created.");

      setUser({
        full_name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      const data = err.response?.data;

      if (data?.email) {
        setError("Email: " + data.email.join(", "));
      } else if (data?.full_name) {
        setError("Full Name: " + data.full_name.join(", "));
      } else if (data?.phone) {
        setError("Phone: " + data.phone.join(", "));
      } else if (data?.password) {
        setError("Password: " + data.password.join(", "));
      } else {
        setError(
          data?.detail || "Registration failed. Please try again."
        );
      }
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p>Register to access our library.</p>

        {message && (
          <div className="success-message">
            <p>{message}</p>
            <p>
              Your Login Username: <strong>{generatedUsername}</strong>
            </p>
            <p>Please remember this username for login.</p>
            <button type="button" onClick={onShowLogin}>
              Go to Login
            </button>
          </div>
        )}

        {error && <p className="error-message">{error}</p>}

        {!generatedUsername && (
          <>
            <label>Full Name</label>
            <input
              type="text"
              name="full_name"
              placeholder="Enter your full name"
              value={user.full_name}
              onChange={handleChange}
              maxLength={100}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={user.phone}
              onChange={handleChange}
              maxLength={15}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={user.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={user.confirmPassword}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button type="submit">Register</button>

            <p>
              Already have an account?{" "}
              <button type="button" onClick={onShowLogin}>
                Login here
              </button>
            </p>
          </>
        )}
      </form>
    </div>
  );
}

export default Register;
