// Home page with hero banner and featured courses
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getCourses();
        setCourses(response.data.slice(0, 3)); // Show first 3 featured courses
      } catch (error) {
        console.error('Error loading featured courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section p-5 mb-5 text-center shadow-sm">
        <h1 className="display-5 fw-bold">Welcome to LearnHub</h1>
        <p className="lead mb-4">
          A simple MERN Stack Learning Management System to browse, add, and manage courses.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/courses" className="btn btn-light btn-lg fw-semibold text-success">
            Browse Courses
          </Link>
          <Link to="/register" className="btn btn-outline-light btn-lg">
            Get Started
          </Link>
        </div>
      </div>

      {/* Featured Courses */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Featured Courses</h2>
        <Link to="/courses" className="btn btn-link text-success text-decoration-none">
          View All &rarr;
        </Link>
      </div>

      {loading ? (
        <p className="text-muted">Loading courses...</p>
      ) : courses.length === 0 ? (
        <div className="alert alert-info">
          No courses yet. Go to the <Link to="/courses">Courses page</Link> to add your first course!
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
