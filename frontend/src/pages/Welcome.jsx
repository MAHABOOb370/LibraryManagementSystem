
import { Link } from "react-router-dom";
import "./Pages.css";

function Welcome() {
  return (
    <div className="welcome-page">
      <nav className="welcome-navbar">
        <h2>LibraryMS</h2>

        <div>
          <Link to="/login" className="nav-link">
            Login
          </Link>

          <Link to="/register" className="nav-link">
            Register
          </Link>
        </div>
      </nav>

      <section className="welcome-content">
        <div className="welcome-text">
          <p className="welcome-label">YOUR DIGITAL LIBRARY</p>

          <h1>
            Discover a World
            <br />
            of Knowledge
          </h1>

          <p>
            Explore books, learn new skills and discover
            your next favourite story with LibraryMS.
          </p>

          <div className="welcome-buttons">
            <Link to="/login" className="primary-btn">
              Get Started
            </Link>

            <Link to="/catalogue" className="secondary-btn">
              Explore Books
            </Link>
          </div>
        </div>

        <div className="welcome-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000"
            alt="Beautiful library with bookshelves"
          />
        </div>
      </section>

      <footer className="welcome-footer">
        © 2026 LibraryMS. Read, Learn and Grow.
      </footer>
    </div>
  );
}

export default Welcome;
