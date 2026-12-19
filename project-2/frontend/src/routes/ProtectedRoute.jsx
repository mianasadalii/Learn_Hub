// ProtectedRoute component: blocks unauthenticated or wrong-role users
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ user, allowedRoles, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="alert alert-danger mt-4">
        <h4 className="alert-heading">Access Denied</h4>
        <p className="mb-0">
          Your role (<strong>{user.role}</strong>) does not have permission to view this page.
        </p>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
