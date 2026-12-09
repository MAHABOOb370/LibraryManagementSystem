
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import Books from "./components/Books";
import AddBook from "./components/Addbook";
import Students from "./components/Students";
import AddStudent from "./components/AddStudent";
import IssueBook from "./components/IssueBook";
import ReturnBook from "./components/ReturnBook";

function App() {
  const [totalBooks, setTotalBooks] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);
  const [issuedBooks, setIssuedBooks] = useState(0);
  const [returnedBooks, setReturnedBooks] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Fetch total books
    axios
      .get("http://127.0.0.1:8000/api/books/")
      .then((response) => {
        setTotalBooks(response.data.length);
      })
      .catch((error) => console.log("Error fetching books:", error));

    // Fetch total students
    axios
      .get("http://127.0.0.1:8000/api/students/")
      .then((response) => {
        setTotalStudents(response.data.length);
      })
      .catch((error) => console.log("Error fetching students:", error));

    // Fetch issued and returned books
    axios
      .get("http://127.0.0.1:8000/api/issues/")
      .then((response) => {
        const issues = response.data;

        setIssuedBooks(
          issues.filter((issue) => issue.status === "Issued").length
        );

        setReturnedBooks(
          issues.filter((issue) => issue.status === "Returned").length
        );
      })
      .catch((error) => console.log("Error fetching issues:", error));
  }, [refreshKey]);

  const handleBookAdded = () => {
    setRefreshKey((previousKey) => previousKey + 1);
  };

  const handleStudentAdded = () => {
    setRefreshKey((previousKey) => previousKey + 1);
  };

  // Navigation scroll function
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="container">
      <div className="dashboard">

        {/* Navigation Bar */}
        <nav className="navbar">
          <h2>LibraryMS</h2>

          <div className="nav-links">
            <button onClick={() => scrollToSection("dashboard")}>
              Dashboard
            </button>

            <button onClick={() => scrollToSection("books")}>
              Books
            </button>

            <button onClick={() => scrollToSection("students")}>
              Students
            </button>

            <button onClick={() => scrollToSection("issue")}>
              Issue Book
            </button>

            <button onClick={() => scrollToSection("return")}>
              Return Book
            </button>
          </div>
        </nav>

        {/* Header */}
        <div className="header">
          <h1>Library Management System</h1>
          <p>Welcome to our Library Management System</p>
        </div>

        {/* Dashboard */}
        <h2 id="dashboard">Dashboard</h2>

        <div className="dashboard-cards">
          <div className="dashboard-card books-card">
            <h3>Total Books</h3>
            <p>{totalBooks}</p>
          </div>

          <div className="dashboard-card students-card">
            <h3>Total Students</h3>
            <p>{totalStudents}</p>
          </div>

          <div className="dashboard-card issued-card">
            <h3>Currently Issued</h3>
            <p>{issuedBooks}</p>
          </div>

          <div className="dashboard-card returned-card">
            <h3>Returned Books</h3>
            <p>{returnedBooks}</p>
          </div>
        </div>

        {/* Books Management */}
        <AddBook onBookAdded={handleBookAdded} />

        <Books
          refreshKey={refreshKey}
          onBookUpdated={handleBookAdded}
        />

        {/* Students Management */}
        <AddStudent onStudentAdded={handleStudentAdded} />

        <Students
          refreshKey={refreshKey}
          onStudentUpdated={handleStudentAdded}
        />

        {/* Issue Book */}
        <IssueBook onBookIssued={handleBookAdded} />

        {/* Return Book */}
        <ReturnBook
          refreshKey={refreshKey}
          onBookReturned={handleBookAdded}
        />

      </div>
    </div>
  );
}

export default App;
