
import MyBooks from "./pages/MyBooks";
import StudentsPage from "./pages/StudentsPage";

import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import "./App.css";
import api from "./api";

import Welcome from "./pages/Welcome";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Catalogue from "./pages/Catalogue";
import Dashboard from "./pages/Dashboard";

// Protect pages that require login
function ProtectedRoute({ user, authReady, children }) {
  if (!authReady) {
    return <div className="container">Loading LibraryMS...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
 const [authReady, setAuthReady] = useState(
  () => !localStorage.getItem("accessToken")
);
  const [refreshKey, setRefreshKey] = useState(0);

  const [totalBooks, setTotalBooks] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);
  const [issuedBooks, setIssuedBooks] = useState(0);
  const [returnedBooks, setReturnedBooks] = useState(0);

  // Check existing login
  // Check existing login
useEffect(() => {
  const token = localStorage.getItem("accessToken");

  if (!token) return;

  api.get("profile/")
    .then((response) => {
      setUser(response.data);
    })
    .catch((error) => {
      console.log("Profile error:", error);

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    })
    .finally(() => {
      setAuthReady(true);
    });
}, []);

  // Load library information
  useEffect(() => {
    if (!authReady) return;

    api.get("books/")
      .then((response) => {
        const books = response.data.results || response.data;
        setTotalBooks(books.length);
      })
      .catch((error) => {
        console.log("Books error:", error);
      });

    if (user?.is_admin) {
      api.get("students/")
        .then((response) => {
          const students = response.data.results || response.data;
          setTotalStudents(students.length);
        })
        .catch((error) => {
          console.log("Students error:", error);
        });
    } 

    if (user) {
      api.get("issues/")
        .then((response) => {
          const issues = response.data.results || response.data;

          setIssuedBooks(
            issues.filter((item) => item.status === "Issued").length
          );

          setReturnedBooks(
            issues.filter((item) => item.status === "Returned").length
          );
        })
        .catch((error) => {
          console.log("Issues error:", error);
        });
      }
  }, [refreshKey, user, authReady]);

  // Refresh dashboard data
  const handleRefresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  // Login and load user profile
  const handleLoginSuccess = async (access, refresh) => {
    localStorage.setItem("accessToken", access);
    localStorage.setItem("refreshToken", refresh);

    try {
      const response = await api.get("profile/");

      setUser(response.data);
      setAuthReady(true);

      return true;
    } catch (error) {
      console.log("Profile error:", error);

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      alert("Unable to load your profile. Please log in again.");

      return false;
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    setUser(null);
    setIssuedBooks(0);
    setReturnedBooks(0);
    setTotalStudents(0);

    navigate("/");
  };

  // Borrow a book
  const handleBorrow = async (bookId) => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await api.post("issue/", { book: bookId });

      alert("Book borrowed successfully!");

      handleRefresh();
    } catch (error) {
      console.log("Borrow error:", error.response?.data || error);

      alert(
        error.response?.data?.error ||
        error.response?.data?.detail ||
        "Unable to borrow this book."
      );
    }
  };

  if (!authReady) {
    return <div className="container">Loading LibraryMS...</div>;
  }

  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={<Welcome />}
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
            />
          )
        }
      />

      {/* Registration */}
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <RegisterPage />
          )
        }
      />

      {/* Public Catalogue */}
      <Route
        path="/catalogue"
        element={
          <Catalogue
            user={user}
            onBorrow={handleBorrow}
            refreshKey={refreshKey}
            onBookUpdated={handleRefresh}
          />
        }
      />

      {/* Student My Books */}
      <Route
        path="/my-books"
        element={
          <ProtectedRoute
            user={user}
            authReady={authReady}
          >
            <MyBooks
              user={user}
              onLogout={handleLogout}
              refreshKey={refreshKey}
              onRefresh={handleRefresh}
            />
          </ProtectedRoute>
        }
      />

      {/* Admin and Student Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute
            user={user}
            authReady={authReady}
          >
            <Dashboard
              user={user}
              onLogout={handleLogout}
              refreshKey={refreshKey}
              onRefresh={handleRefresh}
              totalBooks={totalBooks}
              totalStudents={totalStudents}
              issuedBooks={issuedBooks}
              returnedBooks={returnedBooks}
            />
          </ProtectedRoute>
        }
      />

      {/* Registered Students - Admin Only */}
      <Route
        path="/students"
        element={
          <ProtectedRoute
            user={user}
            authReady={authReady}
          >
            {user?.is_admin ? (
              <StudentsPage
                refreshKey={refreshKey}
                onRefresh={handleRefresh}
                onLogout={handleLogout}
                totalStudents={totalStudents}
              />
            ) : (
              <Navigate to="/dashboard" replace />
            )}
          </ProtectedRoute>
        }
      />

      {/* Invalid URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
