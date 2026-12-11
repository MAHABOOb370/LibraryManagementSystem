
import { useEffect, useState } from "react";
import api from "../api";

function Students({ refreshKey, onStudentUpdated }) {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    api.get("students/")
      .then((response) => setStudents(response.data))
      .catch((error) => {
        console.log("Error fetching students:", error.response?.data || error);
      });
  }, [refreshKey]);

  const handleEdit = (student) => {
    setEditStudent({ ...student });
  };

  const handleChange = (e) => {
    setEditStudent({
      ...editStudent,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await api.put(`students/${editStudent.id}/`, {
        name: editStudent.name,
        email: editStudent.email,
        phone: editStudent.phone,
      });

      alert("Student updated successfully!");
      setEditStudent(null);
      onStudentUpdated();
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Unable to update student.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await api.delete(`students/${id}/`);
      alert("Student deleted successfully!");
      onStudentUpdated();
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Unable to delete student.");
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.phone.includes(searchTerm)
  );

  return (
    <div className="students-section" id="students">
      <h2>Student Management</h2>

      <input
        type="text"
        placeholder="Search by name, email or phone..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {editStudent && (
        <form onSubmit={handleUpdate}>
          <input
            name="name"
            value={editStudent.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            value={editStudent.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            value={editStudent.phone}
            onChange={handleChange}
            required
          />

          <button type="submit">Save Changes</button>
          <button type="button" onClick={() => setEditStudent(null)}>
            Cancel
          </button>
        </form>
      )}

      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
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

                  <button onClick={() => handleDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No students found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
