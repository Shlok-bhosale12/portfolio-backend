import API from './api'

// Login
export const login = async (username, password) => {
  const response = await API.post('/auth/login', { username, password })
  return response.data
}

// Register
export const register = async (username, email, password) => {
  const response = await API.post('/auth/register', { username, email, password })
  return response.data
}

// Logout
export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  localStorage.removeItem('profileImage')
}

// ✅ Check authenticated + token expiry
export const isAuthenticated = () => {
  const token = localStorage.getItem('token')
  if (!token) return false

  try {
    // Decode token to check expiry
    const payload = JSON.parse(atob(token.split('.')[1]))
    const isExpired = payload.exp * 1000 < Date.now()

    if (isExpired) {
      // ✅ Auto logout if token expired
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('profileImage')
      return false
    }

    return true
  } catch (err) {
    // Invalid token
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('profileImage')
    return false
  }
}

// Get user
export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}