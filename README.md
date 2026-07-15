# Student Management API

# Project Description

Student Management API is a RESTful Backend API developed using Node.js and Express.js. It allows users to perform CRUD (Create, Read, Update, Delete) operations on student records through HTTP requests. The project demonstrates the fundamentals of backend development, routing, controllers, and API design.

# Features

- RESTful API architecture
- Get all student records
- Get a student by ID
- Add a new student
- Update existing student details
- Delete student records
- Modular folder structure (Routes, Controllers, Data)
- JSON-based data handling
- Tested using Postman

# Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

# Project Structure

```
Student-Management-API/
│── controllers/
│── data/
│── routes/
│── server.js
│── package.json
│── package-lock.json
│── .gitignore
```

# ▶️ How to Run

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

Or, if using Nodemon:

```bash
npm run dev
```

5. Open Postman and test the API using:

```
http://localhost:3000/students
```

# 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

## 👨‍💻 Developed By

**R. Surya Pradha**

Backend Internship Project - DecodeLabs (2026)