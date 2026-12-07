import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import { getCurrentSession } from './services/authService';
import type { AuthSession, Role } from './types/auth';

function DashboardPlaceholder({ session }: { session: AuthSession }) {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h5 fw-bold mb-2">Welcome, {session.fullName}</h2>
        <p className="text-muted mb-0">
          Signed in as <strong>{session.username}</strong> ({session.role}). Module views for{' '}
          {session.role === 'ADMIN'
            ? 'staff accounts, monitoring rules, and audit logs'
            : 'assigned patients, vital signs, alerts, and care notes/tasks'}{' '}
          will be connected in the next steps.
        </p>
      </div>
    </div>
  );
}

function RoleGate({
  session,
  allowedRoles,
  children,
}: {
  session: AuthSession;
  allowedRoles: Role[];
  children: React.ReactNode;
}) {
  if (!allowedRoles.includes(session.role)) {
    return (
      <div className="alert alert-warning" role="alert">
        You do not have permission to view this section.
      </div>
    );
  }
  return <>{children}</>;
}

export function App() {
  const [session, setSession] = useState<AuthSession | null>(() => getCurrentSession());

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            session ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage onLoginSuccess={(nextSession) => setSession(nextSession)} />
            )
          }
        />

        <Route
          element={
            session ? (
              <MainLayout session={session} onLogout={() => setSession(null)} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route path="/dashboard" element={<DashboardPlaceholder session={session!} />} />
          <Route
            path="/patients"
            element={
              <RoleGate session={session!} allowedRoles={['DOCTOR', 'NURSE']}>
                <div className="alert alert-info mb-0">Patients module — coming in Step 3.</div>
              </RoleGate>
            }
          />
          <Route
            path="/vitals"
            element={
              <RoleGate session={session!} allowedRoles={['DOCTOR', 'NURSE']}>
                <div className="alert alert-info mb-0">Vital Signs module — coming in Step 4.</div>
              </RoleGate>
            }
          />
          <Route
            path="/alerts"
            element={
              <RoleGate session={session!} allowedRoles={['DOCTOR', 'NURSE']}>
                <div className="alert alert-info mb-0">Alerts module — coming in Step 4.</div>
              </RoleGate>
            }
          />
          <Route
            path="/care"
            element={
              <RoleGate session={session!} allowedRoles={['DOCTOR', 'NURSE']}>
                <div className="alert alert-info mb-0">Care Notes &amp; Tasks — coming in Step 5.</div>
              </RoleGate>
            }
          />
          <Route
            path="/admin/users"
            element={
              <RoleGate session={session!} allowedRoles={['ADMIN']}>
                <div className="alert alert-info mb-0">Staff Users management — coming next.</div>
              </RoleGate>
            }
          />
          <Route
            path="/admin/rules"
            element={
              <RoleGate session={session!} allowedRoles={['ADMIN']}>
                <div className="alert alert-info mb-0">Monitoring Rules — coming in Step 4.</div>
              </RoleGate>
            }
          />
          <Route
            path="/admin/audit-logs"
            element={
              <RoleGate session={session!} allowedRoles={['ADMIN']}>
                <div className="alert alert-info mb-0">Audit Logs — coming in Step 5.</div>
              </RoleGate>
            }
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to={session ? '/dashboard' : '/login'} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;