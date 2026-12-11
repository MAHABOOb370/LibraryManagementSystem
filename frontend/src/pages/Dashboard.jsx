
import { useState } from "react";
import BulkImportBooks from "../components/BulkImportBooks";
import { Link } from "react-router-dom";
import AddBook from "../components/Addbook";
import ReturnBook from "../components/ReturnBook";
import "./Pages.css";

function Dashboard({
  user,
  onLogout,
  refreshKey,
  onRefresh,
  totalBooks,
  totalStudents,
  issuedBooks,
  returnedBooks,
}) {
  const [showAddBook, setShowAddBook] = useState(false);

  const handleBookAdded = () => {
    onRefresh();
    setShowAddBook(false);
  };

  return (
    <div className="dashboard-page">
      <nav className="welcome-navbar">
        <Link to="/" className="brand-link">
          <h2>LibraryMS</h2>
        </Link>

        <div>
          <Link to="/catalogue" className="nav-link">
            Books
          </Link>

          <button className="dashboard-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="dashboard-heading">
          <h1>Welcome, {user.username}!</h1>
          <p>
            {user.is_admin
              ? "Administrator Dashboard"
              : "Your Library Dashboard"}
          </p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card books-card">
            <h3>Total Books</h3>
            <p>{totalBooks}</p>
          </div>

          {user.is_admin && (
            <div className="dashboard-card students-card">
              <h3>Total Students</h3>
              <p>{totalStudents}</p>
            </div>
          )}

          <div className="dashboard-card issued-card">
            <h3>Currently Issued</h3>
            <p>{issuedBooks}</p>
          </div>

          <div className="dashboard-card returned-card">
            <h3>Returned Books</h3>
            <p>{returnedBooks}</p>
          </div>
        </div>

        {user.is_admin && (
          <section className="management-section">

            <div className="add-book-panel">
              <div>
                <h2>Add New Book</h2>
                <p>Add a new book to your library collection.</p>
              </div>

              <button
                className="add-book-toggle-btn"
                onClick={() => setShowAddBook(!showAddBook)}
              >
                {showAddBook ? "Close Form" : "+ Add Book"}
              </button>
            </div>

            {showAddBook && (
              <div className="add-book-form-panel">
                <AddBook onBookAdded={handleBookAdded} />
              </div>
            )}

            <BulkImportBooks onBooksImported={onRefresh} />

            <h2>Student Management</h2>

            <div className="registered-students-link">
              <div>
                <h3>Registered Students</h3>
                <p>
                  View and manage students who have registered in LibraryMS.
                </p>
              </div>

              <Link to="/students" className="view-students-btn">
                View Registered Students
              </Link>
            </div>
          </section>
        )}

        <section className="history-section">
          <ReturnBook
            refreshKey={refreshKey}
            onBookReturned={onRefresh}
          />
        </section>
      </main>

      <footer className="welcome-footer">
        © 2026 LibraryMS. Read, Learn and Grow.
      </footer>
    </div>
  );
}

export default Dashboard;
