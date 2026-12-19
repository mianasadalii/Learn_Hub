// Course Detail page with lessons list and Student Enroll button
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { enrollCourse, getCourseById, getMyCourses } from '../services/api';
import AlertMessage from '../components/AlertMessage';

function CourseDetail({ user }) {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getCourseById(id);
        setCourse(res.data);

        // If student is logged in, check if already enrolled
        if (user && user.role === 'student') {
          const myRes = await getMyCourses();
          const enrolled = myRes.data.some((item) => item.course?._id === id);
          setIsEnrolled(enrolled);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Course not found.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, user]);

  const handleEnroll = async () => {
    setError('');
    setMessage('');
    try {
      await enrollCourse(id);
      setIsEnrolled(true);
      setMessage('Successfully enrolled! View it in your Student Dashboard.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not enroll in course.');
    }
  };

  if (loading) return <p className="text-muted">Loading course...</p>;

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

      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />
      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <span className="badge bg-primary fs-6">{course.category}</span>
            <span className="fs-4 fw-bold text-success">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </span>
          </div>

          <h1 className="h2 mb-3">{course.title}</h1>
          <p className="mb-3">{course.description}</p>
          <p className="text-muted small mb-4">
            <strong>Instructor:</strong>{' '}
            {course.instructor ? course.instructor.name : 'Unknown'}
          </p>

          {/* Enroll button logic based on user state & role */}
          {!user && (
            <Link to="/login" className="btn btn-primary">
              Login as Student to Enroll
            </Link>
          )}

          {user && user.role === 'student' && (
            isEnrolled ? (
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <span className="badge bg-success fs-6 py-2 px-3">Already Enrolled</span>
                <Link to="/student" className="btn btn-outline-primary btn-sm">
                  Go to My Courses
                </Link>
              </div>
            ) : (
              <button className="btn btn-success" onClick={handleEnroll}>
                Enroll Now
              </button>
            )
          )}
        </div>
      </div>

      {/* Lessons List */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          <h4 className="mb-3">
            Course Lessons ({course.lessons ? course.lessons.length : 0})
          </h4>

          {!course.lessons || course.lessons.length === 0 ? (
            <p className="text-muted mb-0">No lessons uploaded yet.</p>
          ) : (
            <div className="list-group list-group-flush">
              {course.lessons.map((lesson, index) => (
                <div key={lesson._id || index} className="list-group-item px-0">
                  <h6 className="mb-1">
                    {index + 1}. {lesson.title}
                  </h6>
                  <p className="text-muted small mb-1">{lesson.content}</p>
                  {lesson.videoUrl && (
                    <a
                      href={lesson.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="small"
                    >
                      Open Lesson Video / Resource &rarr;
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
