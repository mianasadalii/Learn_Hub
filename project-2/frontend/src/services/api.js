// Axios instance with automatic JWT Bearer token header
import axios from 'axios';

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5001' : '/api');

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach token from localStorage to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('learnhub_q2_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const registerUser = (data) => api.post('/register', data);
export const loginUser = (data) => api.post('/login', data);
export const getMe = () => api.get('/me');

// Course APIs
export const getCourses = () => api.get('/courses');
export const getCourseById = (id) => api.get(`/courses/${id}`);
export const createCourse = (data) => api.post('/courses', data);
export const updateCourse = (id, data) => api.put(`/courses/${id}`, data);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
export const addLesson = (courseId, data) => api.post(`/courses/${courseId}/lessons`, data);

// Enrollment APIs (Student)
export const enrollCourse = (courseId) => api.post('/enroll', { courseId });
export const getMyCourses = () => api.get('/my-courses');
export const updateProgress = (enrollmentId, progress) =>
  api.put(`/enrollments/${enrollmentId}/progress`, { progress });

// Admin APIs
export const getAllUsers = () => api.get('/admin/users');
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);
export const getAnalytics = () => api.get('/admin/analytics');

export default api;
