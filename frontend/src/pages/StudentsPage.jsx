
import { Link } from "react-router-dom";
import Students from "../components/Students";
import "./Pages.css";

function StudentsPage({
  refreshKey,
  onRefresh,
  onLogout,
  totalStudents,
}) {
  return (
    <div className="dashboard-page">
      <nav className="welcome-navbar">
        <Link to="/" className="brand-link">
          <h2>LibraryMS</h2>
        </Link>

        <div>
          <Link to="/dashboard" className="nav-link">
            Dashboard
          </Link>

          <button className="dashboard-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content students-page-content">
        <div className="dashboard-heading">
          <h1>Registered Students</h1>
          <p>View and manage all registered student details.</p>
        </div>

        <div className="students-page-count">
          <h3>Total Registered Students: {totalStudents}</h3>
        </div>

        <section className="management-section">
          <Students
            refreshKey={refreshKey}
            onStudentUpdated={onRefresh}
          />
        </section>

        <Link to="/dashboard" className="back-dashboard-btn">
          Back to Dashboard
        </Link>
      </main>

      <footer className="welcome-footer">
        © 2026 LibraryMS. Read, Learn and Grow.
      </footer>
    </div>
  );
}

export default StudentsPage;
