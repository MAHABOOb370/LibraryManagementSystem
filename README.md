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

<!-- BOOK-GALLERY-START -->
## Book Cover Gallery

A selection of the first 100 active books in the LibraryMS catalogue.

<table>
<tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8065615-M.jpg" width="100" alt="Clean Code"><br><strong>Clean Code</strong><br><sub>Robert C. Martin</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7318893-M.jpg" width="100" alt="The Clean Coder"><br><strong>The Clean Coder</strong><br><sub>Robert C. Martin</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8605114-M.jpg" width="100" alt="Clean Architecture"><br><strong>Clean Architecture</strong><br><sub>Robert C. Martin</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/13750918-M.jpg" width="100" alt="Design Patterns"><br><strong>Design Patterns</strong><br><sub>Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7087623-M.jpg" width="100" alt="Refactoring"><br><strong>Refactoring</strong><br><sub>Martin Fowler</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/461500-M.jpg" width="100" alt="Code Complete"><br><strong>Code Complete</strong><br><sub>Steve McConnell</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/245565-M.jpg" width="100" alt="The Algorithm Design Manual"><br><strong>The Algorithm Design Manual</strong><br><sub>Steven S. Skiena</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7276811-M.jpg" width="100" alt="Cracking the Coding Interview"><br><strong>Cracking the Coding Interview</strong><br><sub>Gayle Laakmann McDowell</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7082166-M.jpg" width="100" alt="Eloquent JavaScript"><br><strong>Eloquent JavaScript</strong><br><sub>Marijn Haverbeke</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/12539693-M.jpg" width="100" alt="You Don't Know JS Yet"><br><strong>You Don't Know JS Yet</strong><br><sub>Kyle Simpson</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/1312568-M.jpg" width="100" alt="Learning Python"><br><strong>Learning Python</strong><br><sub>Mark Lutz</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8743408-M.jpg" width="100" alt="Fluent Python"><br><strong>Fluent Python</strong><br><sub>Luciano Ramalho</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8245395-M.jpg" width="100" alt="Python Crash Course"><br><strong>Python Crash Course</strong><br><sub>Eric Matthes</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7363640-M.jpg" width="100" alt="Automate the Boring Stuff with Python"><br><strong>Automate the Boring Stuff with Python</strong><br><sub>Al Sweigart</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7363706-M.jpg" width="100" alt="Effective Python"><br><strong>Effective Python</strong><br><sub>Brett Slatkin</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/15626024-M.jpg" width="100" alt="Python Cookbook"><br><strong>Python Cookbook</strong><br><sub>David Beazley and Brian K. Jones</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/11413084-M.jpg" width="100" alt="Django for APIs"><br><strong>Django for APIs</strong><br><sub>William S. Vincent</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9383710-M.jpg" width="100" alt="The Road to React"><br><strong>The Road to React</strong><br><sub>Robin Wieruch</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8763750-M.jpg" width="100" alt="CSS Secrets"><br><strong>CSS Secrets</strong><br><sub>Lea Verou</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8507957-M.jpg" width="100" alt="Java: The Complete Reference"><br><strong>Java: The Complete Reference</strong><br><sub>Herbert Schildt</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/1176573-M.jpg" width="100" alt="Effective Java"><br><strong>Effective Java</strong><br><sub>Joshua Bloch</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/136583-M.jpg" width="100" alt="The C++ Programming Language"><br><strong>The C++ Programming Language</strong><br><sub>Bjarne Stroustrup</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/193724-M.jpg" width="100" alt="Effective C++"><br><strong>Effective C++</strong><br><sub>Scott Meyers</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9264557-M.jpg" width="100" alt="SQL in 10 Minutes a Day"><br><strong>SQL in 10 Minutes a Day</strong><br><sub>Ben Forta</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8686154-M.jpg" width="100" alt="Learning SQL"><br><strong>Learning SQL</strong><br><sub>Alan Beaulieu</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8434671-M.jpg" width="100" alt="Designing Data-Intensive Applications"><br><strong>Designing Data-Intensive Applications</strong><br><sub>Martin Kleppmann</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9388208-M.jpg" width="100" alt="Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow"><br><strong>Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow</strong><br><sub>Aurélien Géron</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/245089-M.jpg" width="100" alt="Pattern Recognition and Machine Learning"><br><strong>Pattern Recognition and Machine Learning</strong><br><sub>Christopher M. Bishop</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/10390246-M.jpg" width="100" alt="The Hundred-Page Machine Learning Book"><br><strong>The Hundred-Page Machine Learning Book</strong><br><sub>Andriy Burkov</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/12672936-M.jpg" width="100" alt="Data Science from Scratch"><br><strong>Data Science from Scratch</strong><br><sub>Joel Grus</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7548132-M.jpg" width="100" alt="Python for Data Analysis"><br><strong>Python for Data Analysis</strong><br><sub>Wes McKinney</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7932707-M.jpg" width="100" alt="Storytelling with Data"><br><strong>Storytelling with Data</strong><br><sub>Cole Nussbaumer Knaflic</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/11556106-M.jpg" width="100" alt="The Alchemist"><br><strong>The Alchemist</strong><br><sub>Paulo Coelho</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/14351077-M.jpg" width="100" alt="To Kill a Mockingbird"><br><strong>To Kill a Mockingbird</strong><br><sub>Harper Lee</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9267242-M.jpg" width="100" alt="1984"><br><strong>1984</strong><br><sub>George Orwell</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/11261770-M.jpg" width="100" alt="Animal Farm"><br><strong>Animal Farm</strong><br><sub>George Orwell</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/14348537-M.jpg" width="100" alt="Pride and Prejudice"><br><strong>Pride and Prejudice</strong><br><sub>Jane Austen</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9278292-M.jpg" width="100" alt="Sense and Sensibility"><br><strong>Sense and Sensibility</strong><br><sub>Jane Austen</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9278312-M.jpg" width="100" alt="Emma"><br><strong>Emma</strong><br><sub>Jane Austen</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/13322313-M.jpg" width="100" alt="Great Expectations"><br><strong>Great Expectations</strong><br><sub>Charles Dickens</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/13301713-M.jpg" width="100" alt="A Tale of Two Cities"><br><strong>A Tale of Two Cities</strong><br><sub>Charles Dickens</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/13300802-M.jpg" width="100" alt="Oliver Twist"><br><strong>Oliver Twist</strong><br><sub>Charles Dickens</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/1048892-M.jpg" width="100" alt="David Copperfield"><br><strong>David Copperfield</strong><br><sub>Charles Dickens</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/10590366-M.jpg" width="100" alt="The Great Gatsby"><br><strong>The Great Gatsby</strong><br><sub>F. Scott Fitzgerald</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/9273490-M.jpg" width="100" alt="The Catcher in the Rye"><br><strong>The Catcher in the Rye</strong><br><sub>J. D. Salinger</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/463307-M.jpg" width="100" alt="The Old Man and the Sea"><br><strong>The Old Man and the Sea</strong><br><sub>Ernest Hemingway</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/2560810-M.jpg" width="100" alt="For Whom the Bell Tolls"><br><strong>For Whom the Bell Tolls</strong><br><sub>Ernest Hemingway</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/12715902-M.jpg" width="100" alt="The Grapes of Wrath"><br><strong>The Grapes of Wrath</strong><br><sub>John Steinbeck</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/14319003-M.jpg" width="100" alt="Of Mice and Men"><br><strong>Of Mice and Men</strong><br><sub>John Steinbeck</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/11386937-M.jpg" width="100" alt="East of Eden"><br><strong>East of Eden</strong><br><sub>John Steinbeck</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/12043351-M.jpg" width="100" alt="The Adventures of Tom Sawyer"><br><strong>The Adventures of Tom Sawyer</strong><br><sub>Mark Twain</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8157718-M.jpg" width="100" alt="Adventures of Huckleberry Finn"><br><strong>Adventures of Huckleberry Finn</strong><br><sub>Mark Twain</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8851690-M.jpg" width="100" alt="The Count of Monte Cristo"><br><strong>The Count of Monte Cristo</strong><br><sub>Alexandre Dumas</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/14564075-M.jpg" width="100" alt="The Three Musketeers"><br><strong>The Three Musketeers</strong><br><sub>Alexandre Dumas</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/12721865-M.jpg" width="100" alt="Les Misérables"><br><strong>Les Misérables</strong><br><sub>Victor Hugo</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/15183762-M.jpg" width="100" alt="Crime and Punishment"><br><strong>Crime and Punishment</strong><br><sub>Fyodor Dostoevsky</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/12621906-M.jpg" width="100" alt="War and Peace"><br><strong>War and Peace</strong><br><sub>Leo Tolstoy</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/15310602-M.jpg" width="100" alt="Anna Karenina"><br><strong>Anna Karenina</strong><br><sub>Leo Tolstoy</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/14846827-M.jpg" width="100" alt="The Kite Runner"><br><strong>The Kite Runner</strong><br><sub>Khaled Hosseini</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8579790-M.jpg" width="100" alt="A Thousand Splendid Suns"><br><strong>A Thousand Splendid Suns</strong><br><sub>Khaled Hosseini</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/7258558-M.jpg" width="100" alt="And the Mountains Echoed"><br><strong>And the Mountains Echoed</strong><br><sub>Khaled Hosseini</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/15267110-M.jpg" width="100" alt="The Book Thief"><br><strong>The Book Thief</strong><br><sub>Markus Zusak</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8314147-M.jpg" width="100" alt="The Nightingale"><br><strong>The Nightingale</strong><br><sub>Kristin Hannah</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/14559680-M.jpg" width="100" alt="All the Light We Cannot See"><br><strong>All the Light We Cannot See</strong><br><sub>Anthony Doerr</sub></td>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/10313767-M.jpg" width="100" alt="The Midnight Library"><br><strong>The Midnight Library</strong><br><sub>Matt Haig</sub></td>
</tr><tr>
<td width="20%" align="center"><img src="https://covers.openlibrary.org/b/id/8354226-M.jpg" width="100" alt="The Seven Husbands of Evelyn Hugo"><br><strong>The Seven Husbands of Evelyn Hugo</strong><br><sub>Taylor Jenkins Reid</sub></td>
</tr>
</table>

<!-- BOOK-GALLERY-END -->
