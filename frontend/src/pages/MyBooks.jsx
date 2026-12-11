
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "./MyBooks.css";

function MyBooks({ user, onLogout, refreshKey, onRefresh }) {
  const [books, setBooks] = useState([]);
  const [bookCovers, setBookCovers] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);

  // Fetch logged-in user's borrowing history
  const fetchMyBooks = useCallback(async () => {
    try {
      const [issuesResponse, booksResponse] = await Promise.all([
        api.get("issues/"),
        api.get("books/"),
      ]);

      const allBooks = booksResponse.data;

      const myBooks = issuesResponse.data.map((issue) => {
        const bookDetails = allBooks.find(
          (book) => book.id === issue.book
        );

        return {
          ...issue,
          author: bookDetails?.author || "Unknown Author",
          category: bookDetails?.category || "General",
        };
      });

      setBooks(myBooks);
    } catch (error) {
      console.log("My Books error:", error);
      alert("Unable to load your borrowed books.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch books whenever refreshKey changes
  // Fetch books whenever refreshKey changes
useEffect(() => {
  let cancelled = false;

  Promise.resolve().then(() => {
    if (!cancelled) {
      fetchMyBooks();
    }
  });

  return () => {
    cancelled = true;
  };
}, [refreshKey, fetchMyBooks]);
  // Load book covers
  useEffect(() => {
    let cancelled = false;

    const loadCovers = async () => {
      for (const book of books) {
        if (bookCovers[book.id]) continue;

        let image = null;

        try {
          const googleUrl =
            `https://www.googleapis.com/books/v1/volumes?q=` +
            `intitle:${encodeURIComponent(book.book_title)}+` +
            `inauthor:${encodeURIComponent(book.author)}&maxResults=1`;

          const response = await fetch(googleUrl);
          const data = await response.json();

          image =
            data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail ||
            data.items?.[0]?.volumeInfo?.imageLinks?.smallThumbnail;

          if (image) {
            image = image.replace("http://", "https://");
          }
        } catch {
          console.log("Google Books cover unavailable");
        }

        if (!image) {
          try {
            const url =
              `https://openlibrary.org/search.json?title=` +
              `${encodeURIComponent(book.book_title)}&limit=1&fields=cover_i`;

            const response = await fetch(url);
            const data = await response.json();

            const coverId = data.docs?.[0]?.cover_i;

            if (coverId) {
              image =
                `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
            }
          } catch {
            console.log("Open Library cover unavailable");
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

  // Return book
  const handleReturn = async (issueId) => {
    if (!window.confirm("Are you sure you want to return this book?")) {
      return;
    }

    try {
      setReturningId(issueId);

      await api.post("return/", {
        issue_id: issueId,
      });

      alert("Book returned successfully!");

      await fetchMyBooks();

      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.log("Return error:", error.response?.data || error);

      alert(
        error.response?.data?.error ||
        "Unable to return book."
      );
    } finally {
      setReturningId(null);
    }
  };

  const filteredBooks = books.filter((book) =>
    book.book_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeBooks = books.filter(
    (book) => book.status === "Issued"
  );

  const returnedBooks = books.filter(
    (book) => book.status === "Returned"
  );

  return (
    <div className="mybooks-page">

      <nav className="mybooks-navbar">
        <Link to="/catalogue" className="mybooks-brand">
          LibraryMS
        </Link>

        <div className="mybooks-nav-links">
          <Link to="/catalogue">Catalogue</Link>
          <Link to="/dashboard">Dashboard</Link>

          <span className="mybooks-username">
            {user?.username}
          </span>

          <button onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <main className="mybooks-container">

        <div className="mybooks-heading">
          <h1>My Borrowed Books</h1>
          <p>
            Manage your borrowed books and track your reading history.
          </p>
        </div>

        <div className="mybooks-stats">

          <div className="mybooks-stat-card">
            <h3>{books.length}</h3>
            <p>Total Borrowed</p>
          </div>

          <div className="mybooks-stat-card">
            <h3>{activeBooks.length}</h3>
            <p>Currently Borrowed</p>
          </div>

          <div className="mybooks-stat-card">
            <h3>{returnedBooks.length}</h3>
            <p>Returned Books</p>
          </div>

        </div>

        <div className="books-section">

          <div className="books-heading">
            <h2>My Books Collection</h2>
            <p>Books you have borrowed from our library.</p>
          </div>

          <input
            type="text"
            placeholder="Search your books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          {loading ? (
            <p className="no-books">Loading your books...</p>
          ) : (
            <div className="books-grid">

              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  <div className="book-card" key={book.id}>

                    <div className="book-cover">
                      {bookCovers[book.id] ? (
                        <img
                          src={bookCovers[book.id]}
                          alt={book.book_title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="cover-placeholder">
                          <span>MY LIBRARY</span>
                          <h3>{book.book_title}</h3>
                          <p>{book.author}</p>
                        </div>
                      )}
                    </div>

                    <div className="book-details">

                      <span className="book-category">
                        {book.category}
                      </span>

                      <h3>{book.book_title}</h3>

                      <p className="book-author">
                        Author: {book.author}
                      </p>

                      <p className="book-availability">
                        Issue Date: {book.issue_date || "—"}
                      </p>

                      <p className="book-availability">
                        Return Date: {book.return_date || "Not returned"}
                      </p>

                      <span
                        className={
                          book.status === "Issued"
                            ? "mybooks-status issued"
                            : "mybooks-status returned"
                        }
                      >
                        {book.status}
                      </span>

                      {book.status === "Issued" ? (
                        <button
                          className="mybooks-return-btn"
                          disabled={returningId === book.id}
                          onClick={() => handleReturn(book.id)}
                        >
                          {returningId === book.id
                            ? "Returning..."
                            : "Return Book"}
                        </button>
                      ) : (
                        <button
                          className="mybooks-returned-btn"
                          disabled
                        >
                          Returned
                        </button>
                      )}

                    </div>
                  </div>
                ))
              ) : (
                <p className="no-books">
                  {books.length === 0
                    ? "You haven't borrowed any books yet."
                    : "No matching books found."}
                </p>
              )}

            </div>
          )}

        </div>

      </main>
    </div>
  );
}

export default MyBooks;
