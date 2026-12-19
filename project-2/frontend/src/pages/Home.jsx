// Home page
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';

function Home({ user }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await getCourses();
        setCourses(res.data.slice(0, 3));
      } catch (err) {
        console.error('Could not load courses:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const getDashboardPath = () => {
    if (!user) return '/register';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'instructor') return '/instructor';
    return '/student';
  };

  return (
    <div>
      <div className="hero-section p-5 mb-5 text-center shadow-sm">
        <h1 className="display-5 fw-bold">LearnHub Pro</h1>
        <p className="lead mb-4">
          Secure Learning Management System with JWT authentication, role-based dashboards, and course enrollment.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/courses" className="btn btn-light btn-lg fw-semibold text-primary">
            Browse Courses
          </Link>
          <Link to={getDashboardPath()} className="btn btn-outline-light btn-lg">
            {user ? 'Go to Dashboard' : 'Create Account'}
          </Link>
        </div>
      </div>

      {/* Role Overview */}
      <div className="row mb-5 text-center">
        <div className="col-md-4 mb-3">
          <div className="card h-100 border-0 shadow-sm p-3">
            <h5>Students</h5>
            <p className="text-muted small mb-0">
              Browse courses, enroll with one click, read lessons, and track your progress.
            </p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card h-100 border-0 shadow-sm p-3">
            <h5>Instructors</h5>
            <p className="text-muted small mb-0">
              Create, edit, and delete your courses, and upload lessons for students.
            </p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card h-100 border-0 shadow-sm p-3">
            <h5>Admins</h5>
            <p className="text-muted small mb-0">
              View platform analytics and manage all registered users and courses.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Courses */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Featured Courses</h2>
        <Link to="/courses" className="btn btn-link text-decoration-none">
          View All &rarr;
        </Link>
      </div>

      {loading ? (
        <p className="text-muted">Loading courses...</p>
      ) : courses.length === 0 ? (
        <div className="alert alert-info">
          No courses available yet. Instructors can sign in to add courses!
        </div>
      ) : (
        <div className="row">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
