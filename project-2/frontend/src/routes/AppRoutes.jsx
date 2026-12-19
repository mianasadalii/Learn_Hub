// App routes including role-protected dashboards
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Courses from '../pages/Courses';
import CourseDetail from '../pages/CourseDetail';
import Login from '../pages/Login';
import Register from '../pages/Register';
import StudentDashboard from '../pages/StudentDashboard';
import InstructorDashboard from '../pages/InstructorDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import ProtectedRoute from './ProtectedRoute';

function AppRoutes({ user, onAuthSuccess }) {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home user={user} />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/courses/:id" element={<CourseDetail user={user} />} />
      <Route path="/login" element={<Login onAuthSuccess={onAuthSuccess} />} />
      <Route path="/register" element={<Register onAuthSuccess={onAuthSuccess} />} />

      {/* Protected role-based dashboards */}
      <Route
        path="/student"
        element={
          <ProtectedRoute user={user} allowedRoles={['student']}>
            <StudentDashboard user={user} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/instructor"
        element={
          <ProtectedRoute user={user} allowedRoles={['instructor']}>
            <InstructorDashboard user={user} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute user={user} allowedRoles={['admin']}>
            <AdminDashboard user={user} />
          </ProtectedRoute>
        }
      />

      {/* Fallback route */}
      <Route
        path="*"
        element={
          <div className="alert alert-warning">
            Page not found. Please use the navigation bar to continue.
          </div>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
