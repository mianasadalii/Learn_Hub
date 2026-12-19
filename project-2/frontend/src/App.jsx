// Main App layout with JWT user state stored in React + localStorage
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('learnhub_q2_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Save JWT token and user info after login/register
  const handleAuthSuccess = (token, userData) => {
    localStorage.setItem('learnhub_q2_token', token);
    localStorage.setItem('learnhub_q2_user', JSON.stringify(userData));
    setUser(userData);
  };

  // Clear JWT token and user info on logout
  const handleLogout = () => {
    localStorage.removeItem('learnhub_q2_token');
    localStorage.removeItem('learnhub_q2_user');
    setUser(null);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="container my-4 flex-grow-1">
        <AppRoutes user={user} onAuthSuccess={handleAuthSuccess} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
