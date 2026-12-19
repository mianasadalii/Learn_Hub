// Main App layout with Navbar, Routes, and Footer
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {
  // Keep track of logged-in user in React state + localStorage
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('learnhub_q1_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem('learnhub_q1_user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('learnhub_q1_user');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="container my-4 flex-grow-1">
        <AppRoutes user={user} onLogin={handleLogin} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
