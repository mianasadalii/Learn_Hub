// Instructor Dashboard: create/edit/delete own courses & upload lessons
import { useEffect, useState } from 'react';
import {
  addLesson,
  createCourse,
  deleteCourse,
  getCourses,
  updateCourse,
} from '../services/api';
import AlertMessage from '../components/AlertMessage';

function InstructorDashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Course form state (used for both Create and Edit)
  const [editingId, setEditingId] = useState(null);
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
  });

  // Add lesson form state
  const [lessonCourseId, setLessonCourseId] = useState(null);
  const [lessonForm, setLessonForm] = useState({
    title: '',
    content: '',
    videoUrl: '',
  });

  const loadMyCourses = async () => {
    try {
      setLoading(true);
      const res = await getCourses();
      // Filter to show only this instructor's courses
      const mine = res.data.filter(
        (c) => c.instructor && c.instructor._id === user._id
      );
      setCourses(mine);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyCourses();
  }, [user._id]);

  const resetCourseForm = () => {
    setEditingId(null);
    setCourseForm({ title: '', description: '', category: '', price: '' });
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (editingId) {
        await updateCourse(editingId, {
          ...courseForm,
          price: Number(courseForm.price),
        });
        setMessage('Course updated successfully!');
      } else {
        await createCourse({
          ...courseForm,
          price: Number(courseForm.price),
        });
        setMessage('Course created successfully!');
      }
      resetCourseForm();
      loadMyCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save course.');
    }
  };

  const handleEditClick = (course) => {
    setEditingId(course._id);
    setCourseForm({
      title: course.title,
      description: course.description,
      category: course.category,
      price: course.price,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    setError('');
    setMessage('');
    try {
      await deleteCourse(id);
      setMessage('Course deleted.');
      loadMyCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete course.');
    }
  };

  const handleLessonSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await addLesson(lessonCourseId, lessonForm);
      setMessage('Lesson uploaded successfully!');
      setLessonForm({ title: '', content: '', videoUrl: '' });
      setLessonCourseId(null);
      loadMyCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add lesson.');
    }
  };

  return (
    <div>
      <h1 className="h3 mb-1">Instructor Dashboard</h1>
      <p className="text-muted mb-4">
        Welcome, {user.name}! Create courses and upload lessons here.
      </p>

      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />
      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      {/* Create / Edit Course Form */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <h5 className="mb-3">{editingId ? 'Edit Course' : 'Create New Course'}</h5>
          <form onSubmit={handleCourseSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Course Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3 mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-control"
                  value={courseForm.category}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, category: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-md-3 mb-3">
                <label className="form-label">Price ($)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  value={courseForm.price}
                  onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="2"
                value={courseForm.description}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, description: e.target.value })
                }
                required
              ></textarea>
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Course' : 'Create Course'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetCourseForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Add Lesson Form (shown when Instructor clicks "+ Add Lesson") */}
      {lessonCourseId && (
        <div className="card shadow-sm border-primary mb-4">
          <div className="card-body">
            <h5 className="mb-3">Upload New Lesson</h5>
            <form onSubmit={handleLessonSubmit}>
              <div className="mb-3">
                <label className="form-label">Lesson Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={lessonForm.title}
                  onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Lesson Content / Notes</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={lessonForm.content}
                  onChange={(e) =>
                    setLessonForm({ ...lessonForm, content: e.target.value })
                  }
                  required
                ></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Video / Resource URL (optional)</label>
                <input
                  type="url"
                  className="form-control"
                  placeholder="https://..."
                  value={lessonForm.videoUrl}
                  onChange={(e) =>
                    setLessonForm({ ...lessonForm, videoUrl: e.target.value })
                  }
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  Save Lesson
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setLessonCourseId(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Instructor's Courses List */}
      <h4 className="mb-3">My Courses ({courses.length})</h4>

      {loading ? (
        <p className="text-muted">Loading your courses...</p>
      ) : courses.length === 0 ? (
        <div className="alert alert-info">
          You have not created any courses yet. Use the form above to add one!
        </div>
      ) : (
        <div className="table-responsive bg-white rounded shadow-sm">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Lessons</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course._id}>
                  <td className="fw-semibold">{course.title}</td>
                  <td>{course.category}</td>
                  <td>{course.price === 0 ? 'Free' : `$${course.price}`}</td>
                  <td>{course.lessons ? course.lessons.length : 0}</td>
                  <td>
                    <div className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => setLessonCourseId(course._id)}
                      >
                        + Add Lesson
                      </button>
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleEditClick(course)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCourse(course._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default InstructorDashboard;
