# LearnHub Pro — Project 2 (Question 2: Auth, RBAC, Enrollment & Deployment)

An extension of Question 1 adding **JWT authentication**, **Bcrypt password hashing**, **role-based access control (Admin, Instructor, Student)**, **course enrollment with progress tracking**, **lesson uploads**, and **deployment readiness**.

## Technologies Used
- **Frontend:** React 18, Vite, React Router DOM, Axios (with JWT interceptor), Bootstrap 5
- **Backend:** Node.js, Express, Mongoose, bcryptjs, jsonwebtoken, CORS, dotenv
- **Database:** MongoDB (Local or MongoDB Atlas)

## Folder Structure
```text
project-2/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   └── enrollmentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   └── enrollmentRoutes.js
│   ├── seed.js
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── public/_redirects
    ├── vercel.json
    └── src/
        ├── components/ (Navbar, Footer, CourseCard, AlertMessage)
        ├── pages/ (Home, Courses, CourseDetail, Login, Register, StudentDashboard, InstructorDashboard, AdminDashboard)
        ├── routes/ (AppRoutes, ProtectedRoute)
        ├── services/ (api.js)
        ├── App.css
        ├── App.jsx
        └── main.jsx
```

## Setup & Installation

### 1. Backend
```bash
cd project-2/backend
npm install
# Edit .env with your MongoDB URI (local or MongoDB Atlas) and a strong JWT_SECRET
npm run seed   # Optional: creates demo Admin, Instructor, Student & sample courses
npm start
```
Backend runs at `http://localhost:5001`.

### 2. Frontend
```bash
cd project-2/frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5174`.

## Demo Accounts (after running `npm run seed`)
Password for all demo accounts: **`password123`**
- **Admin:** `admin@learnhub.com`
- **Instructor:** `instructor@learnhub.com`
- **Student:** `student@learnhub.com`

> For security, public registration only allows **student** or **instructor** roles. Admin accounts are created via `seed.js` or directly in MongoDB.

## Roles & Permissions

| Role | Capabilities | Dashboard |
| --- | --- | --- |
| **Student** | Browse courses, enroll, view enrolled courses & update progress | `/student` |
| **Instructor** | Create, edit, delete own courses & upload lessons | `/instructor` |
| **Admin** | View analytics, manage all users & manage all courses | `/admin` |

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/` | Public | Health check |
| POST | `/register` | Public | Register user (hashes password, returns JWT) |
| POST | `/login` | Public | Login user (verifies password, returns JWT) |
| GET | `/me` | Protected | Current logged-in user |
| GET | `/courses` | Public | List all courses |
| GET | `/courses/:id` | Public | Course details + lessons |
| POST | `/courses` | Instructor / Admin | Create course |
| PUT | `/courses/:id` | Owner / Admin | Update course |
| DELETE | `/courses/:id` | Owner / Admin | Delete course |
| POST | `/courses/:id/lessons` | Owner / Admin | Add/upload lesson to course |
| POST | `/enroll` | Student | Enroll in a course |
| GET | `/my-courses` | Student | Get student's enrolled courses |
| PUT | `/enrollments/:id/progress` | Student (Owner) | Update progress (0–100) |
| GET | `/admin/users` | Admin | List all users |
| DELETE | `/admin/users/:id` | Admin | Delete a user |
| GET | `/admin/analytics` | Admin | Counts of users, students, courses, enrollments |

## Deployment Guide

### Backend (Render / Railway)
1. Push repository to GitHub.
2. Create a Web Service pointing to `project-2/backend`.
3. Build command: `npm install` | Start command: `npm start`.
4. Set environment variables: `PORT`, `MONGO_URI` (MongoDB Atlas), `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL).

### Frontend (Vercel / Netlify)
1. Import repository and set root directory to `project-2/frontend`.
2. Build command: `npm run build` | Output directory: `dist`.
3. Set environment variable: `VITE_API_URL` (your deployed backend URL).
4. `vercel.json` and `public/_redirects` are already included so React Router routes work on refresh.

## Screenshot Checklist (For PDF Report)
1. Login & Register pages (plus Postman showing JWT token returned)
2. Student Dashboard showing enrolled courses & progress bar
3. Instructor Dashboard creating a course & uploading a lesson
4. Admin Dashboard showing analytics cards & user management
5. Protected route behavior (401/403 in Postman + "Access Denied" / redirect in browser)
6. Enrollment flow working end-to-end
7. Production build (`npm run build`) succeeding / live deployed link
