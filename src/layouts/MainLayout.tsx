import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import type { AuthSession } from '../types/auth';

interface MainLayoutProps {
  session: AuthSession;
  onLogout: () => void;
}

export default function MainLayout({ session, onLogout }: MainLayoutProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onLogout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-semibold" to="/dashboard">
            PCMS
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#pcmsNavbar"
            aria-controls="pcmsNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="pcmsNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/dashboard">
                  Dashboard
                </NavLink>
              </li>

              {(session.role === 'DOCTOR' || session.role === 'NURSE') && (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/patients">
                      Patients
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/vitals">
                      Vital Signs
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/alerts">
                      Alerts
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/care">
                      Care Notes &amp; Tasks
                    </NavLink>
                  </li>
                </>
              )}

              {session.role === 'ADMIN' && (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/admin/users">
                      Staff Users
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/admin/rules">
                      Monitoring Rules
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/admin/audit-logs">
                      Audit Logs
                    </NavLink>
                  </li>
                </>
              )}
            </ul>

            <div className="d-flex align-items-center gap-3 text-light">
              <div className="small text-end">
                <div className="fw-semibold">{session.fullName}</div>
                <span className="badge bg-secondary">{session.role}</span>
              </div>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="container-fluid py-4 flex-grow-1">
        <Outlet />
      </main>
    </div>
  );
}