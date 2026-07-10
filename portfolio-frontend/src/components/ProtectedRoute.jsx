import { Navigate } from 'react-router-dom'
import { isAuthenticated } from '../services/authService'

const ProtectedRoute = ({ children }) => {
  // ✅ If not authenticated or token expired → redirect to login
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default ProtectedRoute