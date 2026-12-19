// Reusable CourseCard component using props
import { Link } from 'react-router-dom';

function CourseCard({ course }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm course-card border-0">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className="badge bg-primary-subtle text-primary">
              {course.category}
            </span>
            <span className="fw-bold text-success">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </span>
          </div>

          <h5 className="card-title">{course.title}</h5>
          <p className="card-text text-muted small flex-grow-1">
            {course.description.length > 100
              ? course.description.slice(0, 100) + '...'
              : course.description}
          </p>

          <div className="small text-secondary mb-3">
            <div>Instructor: {course.instructor ? course.instructor.name : 'Unknown'}</div>
            <div>Lessons: {course.lessons ? course.lessons.length : 0}</div>
          </div>

          <Link to={`/courses/${course._id}`} className="btn btn-outline-primary btn-sm w-100">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
