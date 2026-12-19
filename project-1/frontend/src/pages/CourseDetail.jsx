// Course Detail page with Edit and Delete support
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getCourseById, updateCourse, deleteCourse } from '../services/api';

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
  });

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await getCourseById(id);
        setCourse(response.data);
        setFormData({
          title: response.data.title,
          description: response.data.description,
          category: response.data.category,
          price: response.data.price,
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Course not found.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await updateCourse(id, {
        ...formData,
        price: Number(formData.price),
      });
      setCourse(response.data);
      setIsEditing(false);
      setMessage('Course updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update course.');
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this course?');
    if (!confirmed) return;

    try {
      await deleteCourse(id);
      navigate('/courses');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete course.');
    }
  };

  if (loading) {
    return <p className="text-muted">Loading course details...</p>;
  }

  if (!course) {
    return (
      <div className="alert alert-danger">
        {error || 'Course not found.'} <Link to="/courses">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/courses" className="btn btn-outline-secondary btn-sm mb-3">
        &larr; Back to Courses
      </Link>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          {!isEditing ? (
            <>
              <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <span className="badge bg-success fs-6">{course.category}</span>
                <span className="fs-4 fw-bold text-primary">
                  {course.price === 0 ? 'Free' : `$${course.price}`}
                </span>
              </div>

              <h1 className="h2 mb-3">{course.title}</h1>
              <p className="lead fs-6">{course.description}</p>

              <hr />

              <p className="text-muted mb-4">
                <strong>Instructor:</strong>{' '}
                {course.instructor ? course.instructor.name : 'LearnHub Staff'}
              </p>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-warning"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Course
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  Delete Course
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleUpdate}>
              <h4 className="mb-3">Edit Course</h4>

              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Category</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Price ($)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="form-control"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                ></textarea>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
