
import { useState } from "react";
import api from "../api";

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const title = book.title.trim();
    const author = book.author.trim();
    const category = book.category.trim();
    const quantity = Number(book.quantity);

    if (!title || !author || !category || !book.quantity.trim()) {
      setError("All fields are required.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }

    const bookData = {
      title,
      author,
      category,
      quantity,
      available_quantity: quantity,
    };

    try {
      await api.post("books/", bookData);

      alert("Book added successfully!");

      setBook({
        title: "",
        author: "",
        category: "",
        quantity: "",
      });

      setError("");
      onBookAdded();
    } catch (error) {
      console.log(error.response?.data || error);
      setError(
        error.response?.data?.error ||
        "Unable to add book. Please check your administrator login."
      );
    }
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
