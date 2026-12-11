
import { useState } from "react";
import api from "../api";

function BulkImportBooks({ onBooksImported }) {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImport = async () => {
    if (!file) {
      setMessage("Please select books_data.json first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const text = await file.text();
      const books = JSON.parse(text);

      if (!Array.isArray(books) || books.length === 0) {
        throw new Error("Please select a valid JSON book list.");
      }

      const response = await api.post("books/bulk-import/", books);
      const result = response.data;

      setMessage(
        `Import completed! Added: ${result.created_count}, Skipped: ${result.skipped_count}, Errors: ${result.error_count}.`
      );

      setFile(null);

      if (onBooksImported) {
        onBooksImported();
      }
    } catch (error) {
      console.log("Import error:", error);

      setMessage(
        error.response?.data?.error ||
        error.message ||
        "Unable to import books."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bulk-import-section">
      <h2>Import Books Collection</h2>
      <p>Select your JSON file to add multiple books at once.</p>

      <input
        type="file"
        accept=".json,application/json"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />

      {file && <p>Selected file: {file.name}</p>}

      <button onClick={handleImport} disabled={loading}>
        {loading ? "Importing..." : "Import Books"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}

export default BulkImportBooks;
