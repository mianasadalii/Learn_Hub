// Student Dashboard: shows enrolled courses and progress tracking
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyCourses, updateProgress } from '../services/api';
import AlertMessage from '../components/AlertMessage';

function StudentDashboard({ user }) {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadMyCourses = async () => {
    try {
      setLoading(true);
      const res = await getMyCourses();
      setEnrollments(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load enrolled courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyCourses();
  }, []);

  const handleProgressChange = async (enrollmentId, newProgress) => {
    setError('');
    setMessage('');
    try {
      await updateProgress(enrollmentId, Math.min(100, newProgress));
      setMessage('Progress updated!');
      loadMyCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update progress.');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h1 className="h3 mb-1">Student Dashboard</h1>
          <p className="text-muted mb-0">Welcome back, {user.name}!</p>
        </div>
        <Link to="/courses" className="btn btn-primary">
          Browse More Courses
        </Link>
      </div>

      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />
      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <h4 className="mb-3">My Enrolled Courses ({enrollments.length})</h4>

      {loading ? (
        <p className="text-muted">Loading your courses...</p>
      ) : enrollments.length === 0 ? (
        <div className="alert alert-info">
          You have not enrolled in any courses yet.{' '}
          <Link to="/courses">Browse courses</Link> to get started!
        </div>
      ) : (
        <div className="row">
          {enrollments.map((item) => (
            <div className="col-md-6 mb-4" key={item._id}>
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className="badge bg-primary-subtle text-primary">
                      {item.course.category}
                    </span>
                    <span className="small text-muted">
                      {item.progress}% complete
                    </span>
                  </div>

                  <h5 className="card-title">{item.course.title}</h5>
                  <p className="small text-muted mb-3">
                    Instructor: {item.course.instructor ? item.course.instructor.name : 'Unknown'}
                  </p>

                  {/* Progress Bar */}
                  <div className="progress mb-3" style={{ height: '10px' }}>
                    <div
                      className={`progress-bar ${item.progress === 100 ? 'bg-success' : ''}`}
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>

                  <div className="d-flex gap-2 flex-wrap mt-auto">
                    <Link
                      to={`/courses/${item.course._id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Open Course
                    </Link>
                    {item.progress < 100 && (
                      <>
                        <button
                          className="btn btn-outline-success btn-sm"
                          onClick={() => handleProgressChange(item._id, item.progress + 25)}
                        >
                          +25% Progress
                        </button>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleProgressChange(item._id, 100)}
                        >
                          Mark Complete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
