# LibraryMS – Library Management System

A full-stack Library Management System built using **Python, Django REST Framework, React.js, and MySQL**.

LibraryMS provides a digital platform for managing books, students, borrowing, returns, and library records with separate access for administrators and students.

## Features

### Authentication and User Management
- Student registration and login using email and password.
- Separate Admin and Student roles.
- JWT-based authentication.
- Public access to browse the book catalogue without logging in.

### Book Management (Admin)
- Add new books.
- Edit existing book details.
- Archive books.
- Search books by title, author, and category.
- Bulk import books.
- Track total and available book quantities.

### Student Features
- Browse the public book catalogue.
- Search and filter books by category.
- Borrow available books after login.
- View personal borrowing history in My Books.
- View issued and returned book records.
- Track issue dates and return dates.

### Library Dashboard
- Total books.
- Total registered students.
- Currently issued books.
- Returned books.

### Additional Features
- Automatic book availability updates.
- Borrowing and return history.
- Responsive user interface.
- Form validation and error handling.
- Role-based access control.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
- Vite

**Backend**
- Python
- Django
- Django REST Framework
- Simple JWT

**Database**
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
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── api.js
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Database Models

1. **Book:** Stores book title, author, category, total quantity, and available quantity.
2. **Student:** Stores student name, email, and phone number.
3. **IssueRecord:** Stores borrowing details, student information, issue date, return date, and borrowing status.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | Register a student |
| POST | `/api/login/` | Login using email and password |
| POST | `/api/token/refresh/` | Refresh access token |
| GET, POST | `/api/books/` | List and add books |
| GET, PUT, DELETE | `/api/books/{id}/` | Retrieve, update, or archive a book |
| GET, POST | `/api/students/` | List and add students |
| GET, PUT, DELETE | `/api/students/{id}/` | Manage student records |
| POST | `/api/issue/` | Borrow a book |
| POST | `/api/return/` | Return a book |
| GET | `/api/issues/` | View borrowing records |
| GET | `/api/profile/` | Retrieve logged-in user profile |

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd LibraryManagementSystem
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Configure MySQL

Create a database:

```sql
CREATE DATABASE library_management;
```

Configure your MySQL database credentials in the Django `settings.py` file.

### 3. Set Up the Backend

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply migrations:

```bash
python manage.py migrate
```

Create an admin account:

```bash
python manage.py createsuperuser
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

### 4. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173/`

## How to Use

1. Open the LibraryMS website.
2. Browse books without logging in.
3. Register a student account.
4. Log in using email and password.
5. Borrow available books.
6. View borrowing history in My Books.
7. Return borrowed books.
8. Administrators can manage books, students, and library records through the dashboard.

## Future Improvements

- Deploy the application online.
- Implement automatic JWT token refreshing.
- Add email notifications.
- Add advanced reporting and analytics.

## Author

**Mulla Mahaboob Basha**

GitHub: [MAHABOOb370](https://github.com/MAHABOOb370)

---

**LibraryMS – Read, Learn and Grow.**