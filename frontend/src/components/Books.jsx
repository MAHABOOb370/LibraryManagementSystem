
import { useEffect, useState } from "react";
import axios from "axios";

function Books({ refreshKey, onBookUpdated }) {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all books
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/books/")
      .then((response) => {
        setBooks(response.data);
      })
      .catch((error) => {
        console.log("Error fetching books:", error);
      });
  }, [refreshKey]);

  // Edit book
  const handleEdit = (book) => {
  setEditBook({
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category,
    quantity: book.quantity,
    available_quantity: book.available_quantity,
    originalQuantity: book.quantity,
  });
};

  // Handle input changes
  const handleChange = (e) => {
    setEditBook({
      ...editBook,
      [e.target.name]: e.target.value,
    });
  };

  // Update book
  const handleUpdate = (e) => {
  e.preventDefault();

  const newQuantity = Number(editBook.quantity);

  if (!Number.isInteger(newQuantity) || newQuantity < 0) {
    alert("Quantity must be a non-negative whole number.");
    return;
  }

  // Calculate how many books are currently issued
  const issuedBooks =
    editBook.originalQuantity - editBook.available_quantity;

  if (newQuantity < issuedBooks) {
    alert(`Quantity cannot be less than ${issuedBooks} because those books are issued.`);
    return;
  }

  // Adjust available quantity
  const newAvailableQuantity =
    newQuantity - issuedBooks;

  const updatedBook = {
    id: editBook.id,
    title: editBook.title,
    author: editBook.author,
    category: editBook.category,
    quantity: newQuantity,
    available_quantity: newAvailableQuantity,
  };

  axios
    .put(
      `http://127.0.0.1:8000/api/books/${editBook.id}/`,
      updatedBook
    )
    .then(() => {
      alert("Book updated successfully!");
      setEditBook(null);
      onBookUpdated();
    })
    .catch((error) => {
      console.log("Error updating book:", error.response?.data || error);
      alert("Unable to update book.");
    });
};
  // Delete book
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (confirmDelete) {
      axios
        .delete(`http://127.0.0.1:8000/api/books/${id}/`)
        .then(() => {
          alert("Book deleted successfully!");
          onBookUpdated();
        })
        .catch((error) => {
          console.log("Error deleting book:", error.response?.data || error);
          alert("Unable to delete book.");
        });
    }
  };

  const filteredBooks = books.filter((book) =>
  book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
  book.category.toLowerCase().includes(searchTerm.toLowerCase())
);

  

  return (
    <div className="books-section" id="books">
      <h2>Books Management</h2>
      <input
  type="text"
  placeholder="Search by title, author or category..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="search-input"
/>

      {/* Edit Book Form */}
      {editBook && (
        <div className="edit-book-section">
          <h3>Edit Book</h3>

          <form onSubmit={handleUpdate}>
            <input
              type="text"
              name="title"
              value={editBook.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="author"
              value={editBook.author}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              value={editBook.category}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="quantity"
              min="0"
              value={editBook.quantity}
              onChange={handleChange}
              required
            />

            <button type="submit">Update Book</button>

            <button
              type="button"
              onClick={() => setEditBook(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Books Table */}
      <table className="books-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Available</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
  {filteredBooks.length > 0 ? (
    filteredBooks.map((book) => (
      <tr key={book.id}>
        <td>{book.id}</td>
        <td>{book.title}</td>
        <td>{book.author}</td>
        <td>{book.category}</td>
        <td>{book.quantity}</td>
        <td>{book.available_quantity}</td>

        <td>
          <button onClick={() => handleEdit(book)}>
            Edit
          </button>

          <button
            onClick={() => handleDelete(book.id)}
            className="delete-btn"
          >
            Delete
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="7">No books found</td>
    </tr>
  )}
        </tbody>
      </table>
    </div>
  );
}

export default Books;