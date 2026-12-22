
import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function AdminDashboard() {
  const { admin, token, logout } = useAdmin();
  const [resources, setResources] = useState([]);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/admin/profile',
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        if (!response.ok) {
          logout();
          return;
        }

        setVerified(true);
      } catch {
        setError('Cannot connect to the backend server.');
      }
    };

    if (token) verifyAdmin();
  }, [token]);

  useEffect(() => {
    fetch('http://localhost:5000/api/resources')
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setResources(data);
      })
      .catch(() => setError('Unable to load resources.'));
  }, []);

  if (!token) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>Women Support</h2>
        <p>ADMIN PANEL</p>

        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/resources">Manage Resources</Link>
        <Link to="/">View Website</Link>

        <button onClick={() => {
          logout();
          window.location.href = '/admin/login';
        }}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome, {admin?.name || 'Administrator'}</p>
          </div>
        </header>

        {error && <div className="admin-error">{error}</div>}

        {verified && (
          <div className="admin-stats">
            <div className="admin-stat-card">
              <h3>Total Resources</h3>
              <strong>{resources.length}</strong>
            </div>

            <div className="admin-stat-card">
              <h3>Admin Status</h3>
              <strong>Active</strong>
            </div>

            <div className="admin-stat-card">
              <h3>Resource Categories</h3>
              <strong>4</strong>
            </div>
          </div>
        )}

        <section className="admin-welcome">
          <h2>Welcome to your Admin Panel</h2>
          <p>
            Manage awareness resources and keep important support
            information updated for visitors.
          </p>

          <Link to="/admin/resources">
            Manage Resources
          </Link>
        </section>
      </main>
    </div>
  );
}
