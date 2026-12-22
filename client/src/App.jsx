
import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useLocation
} from 'react-router-dom';

import './App.css';

// Public pages
import Resources from './pages/Resources';
import ResourceDetails from './pages/ResourceDetails';
import Contact from './Contact';

// Additional feature pages
import {
  SOSPage,
  ChatbotPage,
  ComplaintsPage,
  QuizPage,
  HelpCentersPage,
  LanguagePage
} from './pages/FeaturePages';

// Admin pages
import { AdminProvider, useAdmin } from './context/AdminContext';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ManageResources from './pages/ManageResources';

// User pages
import { UserProvider, useUser } from './context/UserContext';
import UserRegister from './pages/UserRegister';
import UserLogin from './pages/UserLogin';
import UserDashboard from './pages/UserDashboard';

// Navigation bar
function Navbar() {
  return (
    <nav className="main-navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-symbol">♡</span>
        Women Support Portal
      </Link>

      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/resources">Resources</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/user/register">Register</NavLink>
        <NavLink to="/user/login">User Login</NavLink>
        <NavLink to="/admin/login" className="admin-nav-link">
          Admin Login
        </NavLink>
      </div>
    </nav>
  );
}

// Homepage
function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            SAFETY • SUPPORT • EMPOWERMENT
          </span>

          <h1>
            Empowering Women.
            <br />
            <span>Creating a Safer Tomorrow.</span>
          </h1>

          <p>
            Every woman deserves safety, dignity and equal opportunities.
            Our portal provides useful information, awareness and access
            to support resources to help women make informed decisions.
          </p>

          <div className="hero-buttons">
            <Link to="/resources" className="primary-btn">
              Explore Resources
            </Link>

            <Link to="/contact" className="secondary-btn">
              Get Support
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=85"
            alt="Confident woman"
          />
        </div>
      </section>

      <section className="about-section">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900"
            alt="Women empowerment"
          />
        </div>

        <div className="about-content">
          <span className="section-label">ABOUT OUR PORTAL</span>

          <h2>
            Supporting Women Through Awareness and Information
          </h2>

          <p>
            The Women Support and Awareness Portal provides women with
            access to important information about their rights, safety,
            government schemes and support organizations.
          </p>

          <p>
            Our goal is to create awareness, encourage independence
            and connect women with helpful resources.
          </p>

          <Link to="/resources" className="primary-btn">
            Learn More
          </Link>
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <span className="section-label">WHAT WE PROVIDE</span>
          <h2>Explore Our Support Services</h2>
          <p>
            Information and resources to help women feel informed and supported.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🛡️</div>
            <h3>Women Safety</h3>
            <p>
              Learn about safety awareness, emergency assistance and
              available support services.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">⚖️</div>
            <h3>Women's Rights</h3>
            <p>
              Understand important rights, legal awareness and protection
              available to women.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">📚</div>
            <h3>Government Schemes</h3>
            <p>
              Discover government initiatives and opportunities designed
              to support women.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">🤝</div>
            <h3>Support Organizations</h3>
            <p>
              Find organizations and services that provide assistance
              and guidance.
            </p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <h2>You Are Not Alone. Support Is Available.</h2>
        <p>
          Explore helpful resources and learn about the support available
          to women.
        </p>
        <Link to="/resources" className="cta-button">
          View All Resources
        </Link>
      </section>

    </div>
  );
}

// Admin route protection
function ProtectedAdmin({ children }) {
  const { token } = useAdmin();

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

// User route protection
function ProtectedUser({ children }) {
  const { token } = useUser();

  if (!token) {
    return <Navigate to="/user/login" replace />;
  }

  return children;
}

// Footer
function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <h3>Women Support Portal</h3>

        <p>
          Promoting awareness, safety, equality and empowerment.
        </p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin/login">Admin Login</Link>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Women Support and Awareness Portal.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Application routes
function AppContent() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith('/admin');
  const isUserPage = location.pathname.startsWith('/user');

  return (
    <>
      {!isAdminPage && !isUserPage && <Navbar />}

      <Routes>

        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/:id" element={<ResourceDetails />} />
        <Route path="/contact" element={<Contact />} />

        {/* Additional feature pages */}
        <Route path="/sos" element={<SOSPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
        <Route path="/complaints" element={<ComplaintsPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/help-centers" element={<HelpCentersPage />} />
        <Route path="/language" element={<LanguagePage />} />

        {/* Admin pages */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdmin>
              <AdminDashboard />
            </ProtectedAdmin>
          }
        />

        <Route
          path="/admin/resources"
          element={
            <ProtectedAdmin>
              <ManageResources />
            </ProtectedAdmin>
          }
        />

        {/* User pages */}
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />

        <Route
          path="/user/dashboard"
          element={
            <ProtectedUser>
              <UserDashboard />
            </ProtectedUser>
          }
        />

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

      {!isAdminPage && !isUserPage && <Footer />}
    </>
  );
}

// Main App
export default function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <UserProvider>
          <AppContent />
        </UserProvider>
      </AdminProvider>
    </BrowserRouter>
  );
}
