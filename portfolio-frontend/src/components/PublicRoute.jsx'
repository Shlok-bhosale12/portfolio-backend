import { Navigate } from 'react-router-dom'
import { isAuthenticated } from '../services/authService'

// ✅ If already logged in → redirect to dashboard
// ✅ If not logged in → show login/register page
const PublicRoute = ({ children }) => {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

export default PublicRoute