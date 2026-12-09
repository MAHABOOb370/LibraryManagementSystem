
import { useState } from "react";
import axios from "axios";

function AddStudent({ onStudentAdded }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = student.name.trim();
    const email = student.email.trim();
    const phone = student.phone.trim();

    // Validate empty fields
    if (!name || !email || !phone) {
      setError("All fields are required.");
      return;
    }

    // Validate student name
    if (!/^[a-zA-Z ]+$/.test(name)) {
      setError("Name should contain only letters and spaces.");
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    // Prepare student data
    const studentData = {
      name,
      email,
      phone,
    };

    // Send data to Django API
    axios
      .post("http://127.0.0.1:8000/api/students/", studentData)
      .then(() => {
        alert("Student added successfully!");

        setStudent({
          name: "",
          email: "",
          phone: "",
        });

        setError("");
        onStudentAdded();
      })
      .catch((error) => {
        console.log(
          "Error adding student:",
          error.response?.data || error
        );

        if (error.response?.status === 400) {
          setError("Invalid details or email already exists.");
        } else {
          setError("Unable to add student. Please try again.");
        }
      });
  };

  return (
    <div className="add-student-section">
      <h2>Add New Student</h2>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={student.phone}
          onChange={handleChange}
          maxLength="10"
          required
        />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent;
