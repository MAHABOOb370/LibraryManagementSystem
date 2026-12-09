
import { useEffect, useState } from "react";
import axios from "axios";

function Students({ refreshKey, onStudentUpdated }) {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch students from Django API
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/students/")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log("Error fetching students:", error);
      });
  }, [refreshKey]);

  // Edit student
  const handleEdit = (student) => {
    setEditStudent({ ...student });
  };

  // Delete student
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      axios
        .delete(`http://127.0.0.1:8000/api/students/${id}/`)
        .then(() => {
          alert("Student deleted successfully!");
          onStudentUpdated();
        })
        .catch((error) => {
          console.log(
            "Error deleting student:",
            error.response?.data || error
          );
          alert("Unable to delete student.");
        });
    }
  };

  // Update form values
  const handleChange = (e) => {
    setEditStudent({
      ...editStudent,
      [e.target.name]: e.target.value,
    });
  };

  // Update student
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(
        `http://127.0.0.1:8000/api/students/${editStudent.id}/`,
        editStudent
      )
      .then(() => {
        alert("Student updated successfully!");
        setEditStudent(null);
        onStudentUpdated();
      })
      .catch((error) => {
        console.log(
          "Error updating student:",
          error.response?.data || error
        );
        alert("Unable to update student. Please check the details.");
      });
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.phone.includes(searchTerm)
  );

  return (
    <div className="students-section" id="students">
      <h2>Students Management</h2>

      {/* Search Student */}
      <input
        type="text"
        placeholder="Search by name, email or phone..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Edit Student Form */}
      {editStudent && (
        <div className="edit-student-section">
          <h3>Edit Student</h3>

          <form onSubmit={handleUpdate}>
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={editStudent.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={editStudent.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={editStudent.phone}
              onChange={handleChange}
              required
            />

            <button type="submit">Update Student</button>

            <button
              type="button"
              onClick={() => setEditStudent(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Students Table */}
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>

                <td>
                  <button onClick={() => handleEdit(student)}>
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(student.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
