# Library Management System

A full-stack Library Management System built using Python Django, Django REST Framework, React.js, and MySQL.

## Project Overview

This application helps manage library operations, including books, students, book issuing, and book returns through a user-friendly dashboard.

## Features

- Dashboard with total books, students, issued books, and returned books
- Add, view, update, and delete books
- Add, view, update, and delete students
- Search books by title, author, and category
- Search students by name, email, and phone number
- Issue books to students
- Return issued books
- Automatic available-book quantity updates
- Form validation and error handling
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Python
- Django
- Django REST Framework

### Database
- MySQL

## Project Structure

```text
LibraryManagementSystem/
│
├── backend/
│   ├── config/
│   ├── library/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Database Models

1. **Book** – Stores book title, author, category, total quantity, and available quantity.
2. **Student** – Stores student name, email, and phone number.
3. **IssueRecord** – Stores book issue details, student details, issue date, return date, and status.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET, POST | /api/books/ | List and add books |
| GET, PUT, DELETE | /api/books/{id}/ | Retrieve, update, and delete a book |
| GET, POST | /api/students/ | List and add students |
| GET, PUT, DELETE | /api/students/{id}/ | Retrieve, update, and delete a student |
| POST | /api/issue/ | Issue a book |
| POST | /api/return/ | Return a book |
| GET | /api/issues/ | View issue records |

## Installation and Setup

### 1. Clone the