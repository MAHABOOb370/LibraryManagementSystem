
import { Link, useNavigate } from "react-router-dom";
import Login from "../components/Login";
import "./Pages.css";

function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();

  const handleLogin = async (access, refresh) => {
    await onLoginSuccess(access, refresh);
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <nav className="welcome-navbar">
        <Link to="/" className="brand-link">
          <h2>LibraryMS</h2>
        </Link>

        <Link to="/" className="nav-link">
          Back to Home
        </Link>
      </nav>

      <div className="auth-page-content">
        <div className="auth-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000"
            alt="Library bookshelves"
          />

          <div className="auth-image-text">
            <h2>Welcome to LibraryMS</h2>
            <p>Your journey of knowledge starts here.</p>
          </div>
        </div>

        <div className="auth-form-area">
          <Login
            onLoginSuccess={handleLogin}
            onShowRegister={() => navigate("/register")}
          />
        </div>
      </div>

      <footer className="welcome-footer">
        © 2026 LibraryMS. Read, Learn and Grow.
      </footer>
    </div>
  );
}

export default LoginPage;
