// Admin Dashboard: view analytics, manage users, and manage all courses
import { useEffect, useState } from 'react';
import {
  deleteCourse,
  deleteUser,
  getAllUsers,
  getAnalytics,
  getCourses,
} from '../services/api';
import AlertMessage from '../components/AlertMessage';

function AdminDashboard({ user }) {
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, coursesRes] = await Promise.all([
        getAnalytics(),
        getAllUsers(),
        getCourses(),
      ]);
      setAnalytics(statsRes.data);
      setUsers(usersRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    setError('');
    setMessage('');
    try {
      await deleteUser(id);
      setMessage('User deleted successfully.');
      loadAdminData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    setError('');
    setMessage('');
    try {
      await deleteCourse(id);
      setMessage('Course deleted successfully.');
      loadAdminData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete course.');
    }
  };

  return (
    <div>
      <h1 className="h3 mb-1">Admin Dashboard</h1>
      <p className="text-muted mb-4">Welcome, {user.name}! Manage platform data below.</p>

      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />
      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      {loading ? (
        <p className="text-muted">Loading analytics and records...</p>
      ) : (
        <>
          {/* Analytics Cards */}
          {analytics && (
            <div className="row mb-4">
              <div className="col-6 col-md-3 mb-3">
                <div className="card shadow-sm border-0 stat-card p-3">
                  <div className="small text-muted">Total Users</div>
                  <div className="fs-3 fw-bold">{analytics.totalUsers}</div>
                </div>
              </div>
              <div className="col-6 col-md-3 mb-3">
                <div className="card shadow-sm border-0 stat-card p-3">
                  <div className="small text-muted">Students</div>
                  <div className="fs-3 fw-bold">{analytics.totalStudents}</div>
                </div>
              </div>
              <div className="col-6 col-md-3 mb-3">
                <div className="card shadow-sm border-0 stat-card p-3">
                  <div className="small text-muted">Courses</div>
                  <div className="fs-3 fw-bold">{analytics.totalCourses}</div>
                </div>
              </div>
              <div className="col-6 col-md-3 mb-3">
                <div className="card shadow-sm border-0 stat-card p-3">
                  <div className="small text-muted">Enrollments</div>
                  <div className="fs-3 fw-bold">{analytics.totalEnrollments}</div>
                </div>
              </div>
            </div>
          )}

          {/* Manage Users Table */}
          <h4 className="mb-3">Manage Users ({users.length})</h4>
          <div className="table-responsive bg-white rounded shadow-sm mb-5">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className="badge bg-secondary text-capitalize">{u.role}</span>
                    </td>
                    <td>
                      {u._id !== user._id ? (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteUser(u._id)}
                        >
                          Delete
                        </button>
                      ) : (
                        <span className="small text-muted">You</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Manage Courses Table */}
          <h4 className="mb-3">Manage All Courses ({courses.length})</h4>
          <div className="table-responsive bg-white rounded shadow-sm">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Instructor</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id}>
                    <td className="fw-semibold">{course.title}</td>
                    <td>{course.instructor ? course.instructor.name : 'Unknown'}</td>
                    <td>{course.category}</td>
                    <td>{course.price === 0 ? 'Free' : `$${course.price}`}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCourse(course._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
