
import { useEffect, useState } from "react";
import axios from "axios";

function ReturnBook({ refreshKey, onBookReturned }) {
  const [issues, setIssues] = useState([]);

  // Fetch issue records
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/issues/")
      .then((response) => {
        setIssues(response.data);
      })
      .catch((error) => {
        console.log("Error fetching issue records:", error);
      });
  }, [refreshKey]);

  // Return book
  const handleReturn = (issueId) => {
    const confirmReturn = window.confirm(
      "Are you sure you want to return this book?"
    );

    if (confirmReturn) {
      axios
        .post("http://127.0.0.1:8000/api/return/", {
          issue_id: issueId,
        })
        .then(() => {
          alert("Book returned successfully!");
          onBookReturned();
        })
        .catch((error) => {
          console.log(
            "Error returning book:",
            error.response?.data || error
          );

          alert(
            error.response?.data?.error || "Unable to return book."
          );
        });
    }
  };

  return (
    <div className="return-book-section" id="return">
      <h2>Return Book</h2>

      <table className="return-book-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Book Title</th>
            <th>Issue Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {issues.length > 0 ? (
            issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.id}</td>
                <td>{issue.student_name}</td>
                <td>{issue.book_title}</td>
                <td>{issue.issue_date}</td>
                <td>{issue.status}</td>
                <td>
                  {issue.status === "Issued" ? (
                    <button
                      onClick={() => handleReturn(issue.id)}
                    >
                      Return
                    </button>
                  ) : (
                    "Returned"
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No issue records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ReturnBook;
