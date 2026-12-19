# LearnHub — Project 1 (Question 1: MERN Stack LMS)

A simple, beginner-friendly MERN Stack Learning Management System built for **Question 1**.

## Technologies Used
- **Frontend:** React 18, Vite, React Router DOM, Axios, Bootstrap 5
- **Backend:** Node.js, Express, Mongoose, CORS, dotenv
- **Database:** MongoDB (Local or MongoDB Atlas)

## Folder Structure
```text
project-1/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── courseController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Course.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── courseRoutes.js
│   ├── .env.example
│   └── server.js
└── frontend/
    └── src/
        ├── components/ (Navbar, Footer, CourseCard)
        ├── pages/ (Home, Courses, CourseDetail, Login, Register)
        ├── routes/ (AppRoutes)
        ├── services/ (api.js)
        ├── App.css
        ├── App.jsx
        └── main.jsx
```

## Setup & Installation

### 1. Backend
```bash
cd project-1/backend
npm install
# Update MONGO_URI in .env if using MongoDB Atlas
npm start
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
```bash
cd project-1/frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | API health check |
| POST | `/register` | Register a new user |
| POST | `/login` | Login user |
| GET | `/courses` | Get all courses |
| GET | `/courses/:id` | Get a single course by ID |
| POST | `/courses` | Create a new course |
| PUT | `/courses/:id` | Update a course |
| DELETE | `/courses/:id` | Delete a course |

## Note
Project 1 focuses on basic MERN CRUD, React fundamentals, and MongoDB integration. Security features (Bcrypt hashing, JWT tokens, role-based access, enrollment, and deployment) are implemented in **`../project-2`**.

## Screenshot Checklist (For PDF Report)
1. VS Code project structure (`frontend/` + `backend/`)
2. Terminal showing MongoDB connected & server running on port 5000
3. Postman responses for `POST /register`, `POST /login`, `GET /courses`, `POST /courses`
4. Browser screenshots of Home, Courses (with Add Course form), Course Detail, Login, Register
