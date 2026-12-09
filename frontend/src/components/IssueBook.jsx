
import { useEffect, useState } from "react";
import axios from "axios";

function IssueBook({ onBookIssued }) {
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);

  const [issueData, setIssueData] = useState({
    student: "",
    book: "",
  });

  // Fetch students and books
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/students/")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log("Error fetching students:", error);
      });

    axios
      .get("http://127.0.0.1:8000/api/books/")
      .then((response) => {
        setBooks(response.data);
      })
      .catch((error) => {
        console.log("Error fetching books:", error);
      });
  }, []);

  // Handle dropdown changes
  const handleChange = (e) => {
    setIssueData({
      ...issueData,
      [e.target.name]: e.target.value,
    });
  };

  // Issue book
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/api/issue/", {
        student: Number(issueData.student),
        book: Number(issueData.book),
      })
      .then(() => {
        alert("Book issued successfully!");

        setIssueData({
          student: "",
          book: "",
        });

        onBookIssued();
      })
      .catch((error) => {
        console.log("Error issuing book:", error.response?.data || error);
        alert(
          error.response?.data?.error || "Unable to issue book."
        );
      });
  };

  return (
    <div className="issue-book-section" id="issue">
      <h2>Issue Book</h2>

      <form onSubmit={handleSubmit}>
        <select
          name="student"
          value={issueData.student}
          onChange={handleChange}
          required
        >
          <option value="">Select Student</option>

          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>

        <select
          name="book"
          value={issueData.book}
          onChange={handleChange}
          required
        >
          <option value="">Select Book</option>

          {books.map((book) => (
            <option
              key={book.id}
              value={book.id}
              disabled={book.available_quantity <= 0}
            >
              {book.title} (Available: {book.available_quantity})
            </option>
          ))}
        </select>

        <button type="submit">Issue Book</button>
      </form>
    </div>
  );
}

export default IssueBook;
