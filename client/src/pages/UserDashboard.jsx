
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import './UserAuth.css';

export default function UserDashboard() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/user/login');
  };

  if (!user) {
    return (
      <div className="user-auth-page">
        <div className="user-auth-card">
          <h2>Please sign in to continue.</h2>
          <Link to="/user/login">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard-page">
      <header className="user-dashboard-header">
        <h2>Women Support Portal</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="user-dashboard-content">
        <div className="user-welcome-card">
          <span className="user-dashboard-heart">♡</span>
          <h1>Welcome, {user.name}!</h1>
          <p>
            You are part of a community that supports women's safety,
            awareness, rights and empowerment.
          </p>
        </div>

        <h2>Your Support Resources</h2>

        <div className="user-dashboard-grid">
          <Link to="/resources" className="user-dashboard-tile">
            <span>📚</span>
            <h3>Explore Resources</h3>
            <p>Find useful information and support services.</p>
          </Link>

          <Link to="/contact" className="user-dashboard-tile">
            <span>☎</span>
            <h3>Contact Us</h3>
            <p>Reach out to the portal team for assistance.</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
