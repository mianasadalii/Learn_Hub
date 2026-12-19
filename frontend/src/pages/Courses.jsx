// Course Listing page with search filter and Add Course form
import { useEffect, useState } from 'react';
import { getCourses, createCourse } from '../services/api';
import CourseCard from '../components/CourseCard';

function Courses({ user }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Add Course form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
  });

  // Load all courses from backend
  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await getCourses();
      setCourses(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not fetch courses from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit new course
  const handleAddCourse = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await createCourse({
        ...formData,
        price: Number(formData.price),
        instructor: user ? user._id : null,
      });

      setMessage('Course added successfully!');
      setFormData({ title: '', description: '', category: '', price: '' });
      setShowForm(false);
      loadCourses(); // Refresh course list from backend
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add course.');
    }
  };

  // Filter courses by title or category
  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h1 className="h3 mb-0">All Courses</h1>
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close Form' : '+ Add Course'}
        </button>
      </div>

      {/* Feedback alerts */}
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Add Course Form (conditional rendering) */}
      {showForm && (
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h5 className="card-title mb-3">Add a New Course</h5>
            <form onSubmit={handleAddCourse}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Course Title</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="e.g. React Basics"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label className="form-label">Category</label>
                  <input
                    type="text"
                    name="category"
                    className="form-control"
                    placeholder="e.g. Web Development"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label className="form-label">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    placeholder="0"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  placeholder="Write a short description about this course..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-success">
                Save Course
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Search bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search courses by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Course list */}
      {loading ? (
        <p className="text-muted">Loading courses...</p>
      ) : filteredCourses.length === 0 ? (
        <div className="alert alert-secondary">No courses found.</div>
      ) : (
        <div className="row">
          {filteredCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;
