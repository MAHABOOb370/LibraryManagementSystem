
import { Link, useNavigate } from "react-router-dom";
import Register from "../components/Register";
import "./Pages.css";

function RegisterPage() {
  const navigate = useNavigate();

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
            <h2>Join LibraryMS</h2>
            <p>Create your account and start exploring our library.</p>
          </div>
        </div>

        <div className="auth-form-area">
          <Register
            onRegisterSuccess={() => navigate("/login")}
            onShowLogin={() => navigate("/login")}
          />
        </div>
      </div>

      <footer className="welcome-footer">
        © 2026 LibraryMS. Read, Learn and Grow.
      </footer>
    </div>
  );
}

export default RegisterPage;
