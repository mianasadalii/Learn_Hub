// Public Course Listing page with search filter
import { useEffect, useState } from 'react';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import AlertMessage from '../components/AlertMessage';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const res = await getCourses();
        setCourses(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load courses.');
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  const filtered = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="h3 mb-4">Browse Courses</h1>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search courses by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-muted">Loading courses...</p>
      ) : filtered.length === 0 ? (
        <div className="alert alert-secondary">No courses found.</div>
      ) : (
        <div className="row">
          {filtered.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;
