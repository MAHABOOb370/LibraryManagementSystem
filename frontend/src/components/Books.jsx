
import { useEffect, useState } from "react";
import api from "../api";
import "./Books.css";

function Books({
  refreshKey,
  onBookUpdated,
  isAdmin,
  isAuthenticated,
  onBorrow,
}) {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [bookCovers, setBookCovers] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const booksPerPage = 8;

  // Fetch books from Django API
  useEffect(() => {
    api.get("books/")
      .then((response) => {
        const data = response.data;
        setBooks(Array.isArray(data) ? data : data.results || []);
      })
      .catch((error) => {
        console.log("Error fetching books:", error);
      });
  }, [refreshKey]);

  // Get unique categories dynamically
  const categories = [
    ...new Set(
      books
        .map((book) => book.category?.trim())
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  // Find book covers using Google Books and Open Library
  useEffect(() => {
    let cancelled = false;

    const loadCovers = async () => {
      for (const book of books) {
        if (bookCovers[book.id]) continue;

        let image = null;

        try {
          const googleUrl =
            `https://www.googleapis.com/books/v1/volumes?q=` +
            `intitle:${encodeURIComponent(book.title)}+` +
            `inauthor:${encodeURIComponent(book.author)}&maxResults=1`;

          const googleResponse = await fetch(googleUrl);
          const googleData = await googleResponse.json();

          image =
            googleData.items?.[0]?.volumeInfo?.imageLinks?.thumbnail ||
            googleData.items?.[0]?.volumeInfo?.imageLinks?.smallThumbnail;

          if (image) {
            image = image.replace("http://", "https://");
          }
        } catch {
          console.log("Google Books cover unavailable:", book.title);
        }

        if (!image) {
          try {
            const openLibraryUrl =
              `https://openlibrary.org/search.json?title=` +
              `${encodeURIComponent(book.title)}&author=` +
              `${encodeURIComponent(book.author)}&limit=1&fields=cover_i`;

            const response = await fetch(openLibraryUrl);
            const data = await response.json();

            const coverId = data.docs?.[0]?.cover_i;

            if (coverId) {
              image =
                `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
            }
          } catch {
            console.log("Open Library cover unavailable:", book.title);
          }
        }

        if (image && !cancelled) {
          setBookCovers((previous) => ({
            ...previous,
            [book.id]: image,
          }));
        }
      }
    };

    loadCovers();

    return () => {
      cancelled = true;
    };
  }, [books, bookCovers]);

  // Edit book
  const handleEdit = (book) => {
    setEditBook({
      ...book,
      originalQuantity: book.quantity,
    });
  };

  // Handle edit form changes
  const handleChange = (e) => {
    setEditBook({
      ...editBook,
      [e.target.name]: e.target.value,
    });
  };

  // Update book
  const handleUpdate = async (e) => {
    e.preventDefault();

    const newQuantity = Number(editBook.quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 0) {
      alert("Quantity must be a non-negative whole number.");
      return;
    }

    const issuedBooks =
      editBook.originalQuantity - editBook.available_quantity;

    if (newQuantity < issuedBooks) {
      alert(
        `Quantity cannot be less than ${issuedBooks} because those books are issued.`
      );
      return;
    }

    const updatedBook = {
      title: editBook.title,
      author: editBook.author,
      category: editBook.category,
      quantity: newQuantity,
      available_quantity: newQuantity - issuedBooks,
    };

    try {
      await api.put(`books/${editBook.id}/`, updatedBook);

      alert("Book updated successfully!");

      setEditBook(null);
      onBookUpdated();
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Unable to update book.");
    }
  };

  // Delete book
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }

    try {
      await api.delete(`books/${id}/`);

      alert("Book deleted successfully!");

      onBookUpdated();
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Unable to delete book.");
    }
  };

  // Search and category filtering
  const filteredBooks = books.filter((book) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (book.title || "").toLowerCase().includes(search) ||
      (book.author || "").toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "all" ||
      (book.category || "").trim().toLowerCase() ===
        selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safeCurrentPage - 1) * booksPerPage;

  const currentBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  );

  return (
    <div className="books-section" id="books">

      <div className="books-heading">
        <h2>Available Books</h2>
        <p>Discover your next favourite book.</p>
      </div>

      {/* Search and Category Filter */}
      <div className="books-filter-section">

        <input
          type="text"
          placeholder="Search by book title or author..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />

        <select
          className="category-filter"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

      </div>

      {/* Edit Book Form */}
      {isAdmin && editBook && (
        <div className="edit-book-section">
          <h3>Edit Book</h3>

          <form onSubmit={handleUpdate}>
            <input
              name="title"
              value={editBook.title}
              onChange={handleChange}
              required
            />

            <input
              name="author"
              value={editBook.author}
              onChange={handleChange}
              required
            />

            <input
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

      {/* Books Collection */}
      <div className="books-grid">

        {currentBooks.length > 0 ? (
          currentBooks.map((book) => (
            <div className="book-card" key={book.id}>

              <div className="book-cover">
                {bookCovers[book.id] ? (
                  <img
                    src={bookCovers[book.id]}
                    alt={book.title}
                    loading="lazy"
                    onError={() => {
                      setBookCovers((previous) => {
                        const updated = { ...previous };
                        delete updated[book.id];
                        return updated;
                      });
                    }}
                  />
                ) : (
                  <div className="cover-placeholder">
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                  </div>
                )}
              </div>

              <div className="book-details">

                <span className="book-category">
                  {book.category}
                </span>

                <h3>{book.title}</h3>

                <p className="book-author">
                  Author: {book.author}
                </p>

                <p className="book-availability">
                  Available Copies: {book.available_quantity}
                </p>

                <span
                  className={
                    book.available_quantity > 0
                      ? "availability-status available"
                      : "availability-status unavailable"
                  }
                >
                  {book.available_quantity > 0
                    ? "Available"
                    : "Unavailable"}
                </span>

                {/* Admin Actions */}
                {isAdmin && (
                  <div className="admin-book-actions">
                    <button onClick={() => handleEdit(book)}>
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(book.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}

                {/* Borrow Action */}
                {!isAdmin && (
                  <button
                    className="borrow-btn"
                    disabled={book.available_quantity <= 0}
                    onClick={() => onBorrow(book.id)}
                  >
                    {isAuthenticated
                      ? book.available_quantity > 0
                        ? "Borrow Book"
                        : "Unavailable"
                      : "Login to Borrow"}
                  </button>
                )}

              </div>
            </div>
          ))
        ) : (
          <p className="no-books">
            No books found in this category.
          </p>
        )}

      </div>

      {/* Previous and Next Buttons */}
      {totalPages > 1 && (
        <div className="books-pagination">

          <button
            onClick={() => setCurrentPage(safeCurrentPage - 1)}
            disabled={safeCurrentPage === 1}
          >
            Previous
          </button>

          <button
            onClick={() => setCurrentPage(safeCurrentPage + 1)}
            disabled={safeCurrentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}

      {/* Book Count */}
      <p className="books-page-info">
        Showing {filteredBooks.length === 0 ? 0 : startIndex + 1}
        {" - "}
        {Math.min(startIndex + booksPerPage, filteredBooks.length)}
        {" of "}
        {filteredBooks.length} books
      </p>

    </div>
  );
}

export default Books;
