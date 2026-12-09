
import { useState } from "react";
import axios from "axios";

function AddBook({ onBookAdded }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    quantity: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Step 1: Remove unnecessary spaces
    const title = book.title.trim();
    const author = book.author.trim();
    const category = book.category.trim();
    const quantity = Number(book.quantity);

    // Step 2: Validate fields
    if (!title || !author || !category || !book.quantity.trim()) {
      setError("All fields are required.");
      return;
    }

    // Step 3: Validate quantity
    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }

    // Step 4: Prepare data
    const bookData = {
      title,
      author,
      category,
      quantity,
      available_quantity: quantity,
    };

    // Step 5: Send data to Django API
    axios
      .post("http://127.0.0.1:8000/api/books/", bookData)
      .then(() => {
        alert("Book added successfully!");

        setBook({
          title: "",
          author: "",
          category: "",
          quantity: "",
        });

        setError("");
        onBookAdded();
      })
      .catch((error) => {
        console.log("Error adding book:", error.response?.data || error);
        setError("Unable to add book. Please check the details.");
      });
  };

  return (
    <div className="add-book-section">
      <h2>Add New Book</h2>

      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          min="1"
          step="1"
          value={book.quantity}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;
