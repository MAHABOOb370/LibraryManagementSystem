
import { useEffect, useState } from "react";
import api from "../api";
import "./ReturnBook.css";

function ReturnBook({ refreshKey, onBookReturned }) {
  const [issues, setIssues] = useState([]);
  const [books, setBooks] = useState([]);
  const [bookCovers, setBookCovers] = useState({});

  // Fetch borrowing history and books
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [issuesResponse, booksResponse] = await Promise.all([
          api.get("issues/"),
          api.get("books/"),
        ]);

        const issueData = issuesResponse.data;
        const bookData = booksResponse.data;

        console.log("Borrowing History API:", issueData);

        // Support both normal and paginated API responses
        setIssues(
          Array.isArray(issueData)
            ? issueData
            : issueData.results || []
        );

        setBooks(
          Array.isArray(bookData)
            ? bookData
            : bookData.results || []
        );
      } catch (error) {
        console.log(
          "Error fetching borrowing history:",
          error.response?.data || error
        );
      }
    };

    fetchData();
  }, [refreshKey]);

  // Load book covers from Google Books and Open Library
  useEffect(() => {
    let cancelled = false;

    const loadCovers = async () => {
      for (const book of books) {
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

        // Open Library fallback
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

    if (books.length > 0) {
      loadCovers();
    }

    return () => {
      cancelled = true;
    };
  }, [books]);

  // Return book
  const handleReturn = async (issueId) => {
    if (!window.confirm("Are you sure you want to return this book?")) {
      return;
    }

    try {
      await api.post("return/", {
        issue_id: issueId,
      });

      alert("Book returned successfully!");

      onBookReturned();
    } catch (error) {
      console.log("Return error:", error.response?.data || error);

      alert(
        error.response?.data?.error ||
        error.response?.data?.detail ||
        "Unable to return book."
      );
    }
  };

  // Find book details
  const getBook = (bookId) =>
    books.find((book) => book.id === bookId);

  return (
    <div className="return-section" id="return-book">
      <h2>Borrowing History</h2>

      {issues.length > 0 ? (
        <div className="return-books-grid">
          {issues.map((issue) => {
            const book = getBook(issue.book);

            return (
              <div className="return-book-card" key={issue.id}>
                <div className="return-book-cover">
                  {bookCovers[issue.book] ? (
                    <img
                      src={bookCovers[issue.book]}
                      alt={issue.book_title}
                      loading="lazy"
                      onError={() => {
                        setBookCovers((previous) => {
                          const updated = { ...previous };
                          delete updated[issue.book];
                          return updated;
                        });
                      }}
                    />
                  ) : (
                    <div className="return-cover-placeholder">
                      <span>MY LIBRARY</span>
                      <h3>{issue.book_title}</h3>
                      <p>{book?.author || ""}</p>
                    </div>
                  )}
                </div>

                <div className="return-book-details">
                  <span className="return-book-category">
                    {book?.category || "Library Book"}
                  </span>

                  <h3>{issue.book_title}</h3>

                  <p>
                    <strong>Author:</strong>{" "}
                    {book?.author || "Not available"}
                  </p>

                  <p>
                    <strong>Issue Date:</strong> {issue.issue_date}
                  </p>

                  <p>
                    <strong>Return Date:</strong>{" "}
                    {issue.return_date || "Not returned"}
                  </p>

                  <span
                    className={`return-status ${
                      issue.status === "Returned"
                        ? "returned"
                        : "issued"
                    }`}
                  >
                    {issue.status}
                  </span>

                  {issue.status === "Issued" ? (
                    <button
                      className="return-action-btn"
                      onClick={() => handleReturn(issue.id)}
                    >
                      Return Book
                    </button>
                  ) : (
                    <button
                      className="returned-action-btn"
                      disabled
                    >
                      ✓ Returned
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="return-empty">
          You have no borrowing records yet.
        </p>
      )}
    </div>
  );
}

export default ReturnBook;
