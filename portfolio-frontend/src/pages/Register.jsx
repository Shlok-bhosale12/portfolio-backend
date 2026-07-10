import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register } from '../services/authService'
import toast from 'react-hot-toast'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  setError('')
  setSuccess('')

  if (formData.password !== formData.confirmPassword) {
    toast.error('Passwords do not match!')
    return
  }
  if (formData.password.length < 6) {
    toast.error('Password must be at least 6 characters')
    return
  }

  setLoading(true)
  try {
    await register(formData.username, formData.email, formData.password)
    toast.success('🎉 Account created! Redirecting...')
    setTimeout(() => navigate('/login'), 2000)
  } catch (err) {
    toast.error(err.response?.data?.message || 'Registration failed')
  } finally {
    setLoading(false)
  }
}

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>🚀 Create Account</h1>
          <p style={styles.subtitle}>Join Portfolio Management System</p>
        </div>

        {error && <div style={styles.errorBox}>⚠️ {error}</div>}
        {success && <div style={styles.successBox}>{success}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min 6 characters"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              style={styles.input}
              required
            />
          </div>

          <button
            type="submit"
            style={loading ? styles.buttonDisabled : styles.button}
            disabled={loading}
          >
            {loading ? '⏳ Creating account...' : '✨ Create Account'}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{' '}
          <Link to="/login" style={styles.link}>Login here</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f0f0f, #1a1a2e)',
    padding: '20px',
  },
  card: {
    background: '#1e1e2e',
    border: '1px solid #333',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
  },
  header: { textAlign: 'center', marginBottom: '30px' },
  title: { color: '#fff', fontSize: '28px', margin: '0 0 8px 0' },
  subtitle: { color: '#888', fontSize: '14px', margin: 0 },
  errorBox: {
    background: '#ff000020',
    border: '1px solid #ff4444',
    color: '#ff4444',
    padding: '12px 16px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  successBox: {
    background: '#00ff0020',
    border: '1px solid #44ff44',
    color: '#44ff44',
    padding: '12px 16px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { color: '#aaa', fontSize: '14px', fontWeight: '600' },
  input: {
    background: '#2a2a3e',
    border: '1px solid #444',
    borderRadius: '8px',
    padding: '12px 16px',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
  },
  button: {
    background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '14px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '10px',
  },
  buttonDisabled: {
    background: '#444',
    color: '#888',
    border: 'none',
    borderRadius: '8px',
    padding: '14px',
    fontSize: '16px',
    cursor: 'not-allowed',
    marginTop: '10px',
  },
  footerText: {
    color: '#888',
    textAlign: 'center',
    marginTop: '24px',
    fontSize: '14px',
  },
  link: {
    color: '#3ecfcf',
    textDecoration: 'none',
    fontWeight: '600',
  },
}

export default Register