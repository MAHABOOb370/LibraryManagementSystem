
import { Link } from "react-router-dom";
import Books from "../components/Books";
import "./Pages.css";

function Catalogue({ user, onBorrow, refreshKey, onBookUpdated}) {
  return (
    <div className="catalogue-page">
      <nav className="welcome-navbar">
        <Link to="/" className="brand-link">
          <h2>LibraryMS</h2>
        </Link>

        <div>
          <Link to="/" className="nav-link">Home</Link>

          {user ? (
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      <section className="catalogue-heading">
        <p className="welcome-label">EXPLORE OUR COLLECTION</p>
        <h1>Discover Your Next Favourite Book</h1>
        <p>
          Explore our collection of books and find something new to learn.
        </p>
      </section>

      <section className="catalogue-books">
        <Books
          refreshKey={refreshKey}
          onBookUpdated={onBookUpdated}
          isAdmin={!!user?.is_admin}
          isAuthenticated={!!user}
          onBorrow={onBorrow}
        />
      </section>

      <footer className="welcome-footer">
        © 2026 LibraryMS. Read, Learn and Grow.
      </footer>
    </div>
  );
}

export default Catalogue;
