import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // Step 1: Email, Step 2: New Password
  const [email, setEmail] = useState('')
  const [userId, setUserId] = useState(null)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // ✅ Step 1 - Verify Email
  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await API.post('/auth/forgot-password', { email })
      setUserId(res.data.userId)
      setSuccess(res.data.message)
      setStep(2)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  // ✅ Step 2 - Reset Password
  const handleResetSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (newPassword !== confirmPassword) {
      return setError('❌ Passwords do not match')
    }

    if (newPassword.length < 6) {
      return setError('❌ Password must be at least 6 characters')
    }

    setLoading(true)

    try {
      const res = await API.post('/auth/reset-password', { userId, newPassword })
      setSuccess(res.data.message)
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>
            {step === 1 ? '🔑 Forgot Password' : '🔐 Reset Password'}
          </h1>
          <p style={styles.subtitle}>
            {step === 1
              ? 'Enter your email to reset your password'
              : 'Enter your new password'}
          </p>
        </div>

        {/* Step Indicator */}
        <div style={styles.stepContainer}>
          <div style={{ ...styles.step, ...(step >= 1 ? styles.stepActive : {}) }}>
            1
          </div>
          <div style={styles.stepLine} />
          <div style={{ ...styles.step, ...(step >= 2 ? styles.stepActive : {}) }}>
            2
          </div>
        </div>

        {/* Error */}
        {error && <div style={styles.errorBox}>⚠️ {error}</div>}

        {/* Success */}
        {success && step === 1 && (
          <div style={styles.successBox}>✅ {success}</div>
        )}

        {/* Step 1 - Email Form */}
        {step === 1 && (
          <form onSubmit={handleEmailSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
                style={styles.input}
                required
              />
            </div>

            <button
              type="submit"
              style={loading ? styles.buttonDisabled : styles.button}
              disabled={loading}
            >
              {loading ? '⏳ Verifying...' : '✅ Verify Email'}
            </button>
          </form>
        )}

        {/* Step 2 - New Password Form */}
        {step === 2 && (
          <form onSubmit={handleResetSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>New Password</label>
              <div style={styles.passwordWrapper}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value)
                    setError('')
                  }}
                  style={{ ...styles.input, paddingRight: '50px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  setError('')
                }}
                style={styles.input}
                required
              />
            </div>

            {/* Password strength indicator */}
            {newPassword && (
              <div style={styles.strengthContainer}>
                <div style={styles.strengthBar}>
                  <div style={{
                    ...styles.strengthFill,
                    width: newPassword.length >= 10 ? '100%' : newPassword.length >= 8 ? '66%' : newPassword.length >= 6 ? '33%' : '10%',
                    background: newPassword.length >= 10 ? '#4dff91' : newPassword.length >= 8 ? '#ffb84d' : '#ff4757',
                  }} />
                </div>
                <span style={{ color: '#888', fontSize: '12px' }}>
                  {newPassword.length >= 10 ? '💪 Strong' : newPassword.length >= 8 ? '👍 Medium' : newPassword.length >= 6 ? '⚠️ Weak' : '❌ Too short'}
                </span>
              </div>
            )}

            <button
              type="submit"
              style={loading ? styles.buttonDisabled : styles.button}
              disabled={loading}
            >
              {loading ? '⏳ Resetting...' : '🔐 Reset Password'}
            </button>

            {success && (
              <div style={styles.successBox}>
                ✅ {success} Redirecting to login...
              </div>
            )}
          </form>
        )}

        {/* Back to Login */}
        <p style={styles.footerText}>
          Remember your password?{' '}
          <Link to="/login" style={styles.link}>Back to Login</Link>
        </p>

      </div>
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f0f0f, #1a1a2e)', padding: '20px' },
  card: { background: '#1e1e2e', border: '1px solid #333', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' },
  header: { textAlign: 'center', marginBottom: '24px' },
  title: { color: '#fff', fontSize: '28px', margin: '0 0 8px 0' },
  subtitle: { color: '#888', fontSize: '14px', margin: 0 },
  // Step indicator
  stepContainer: { display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px', gap: '8px' },
  step: { width: '32px', height: '32px', borderRadius: '50%', background: '#2a2a3e', color: '#888', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '14px' },
  stepActive: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff' },
  stepLine: { flex: 1, height: '2px', background: '#2a2a3e', maxWidth: '60px' },
  // Form
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { color: '#aaa', fontSize: '14px', fontWeight: '600' },
  input: { background: '#2a2a3e', border: '1px solid #444', borderRadius: '8px', padding: '12px 16px', color: '#fff', fontSize: '15px', outline: 'none', width: '100%', boxSizing: 'border-box' },
  passwordWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
  eyeBtn: { position: 'absolute', right: '12px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', padding: 0 },
  // Password strength
  strengthContainer: { display: 'flex', alignItems: 'center', gap: '10px' },
  strengthBar: { flex: 1, height: '6px', background: '#2a2a3e', borderRadius: '3px', overflow: 'hidden' },
  strengthFill: { height: '100%', borderRadius: '3px', transition: 'all 0.3s ease' },
  // Buttons
  button: { background: 'linear-gradient(135deg, #6c63ff, #3ecfcf)', color: '#fff', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '10px' },
  buttonDisabled: { background: '#444', color: '#888', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '16px', cursor: 'not-allowed', marginTop: '10px' },
  // Messages
  errorBox: { background: '#ff000020', border: '1px solid #ff4444', color: '#ff4444', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' },
  successBox: { background: '#4dff9120', border: '1px solid #4dff91', color: '#4dff91', padding: '12px 16px', borderRadius: '8px', fontSize: '14px' },
  footerText: { color: '#888', textAlign: 'center', marginTop: '24px', fontSize: '14px' },
  link: { color: '#3ecfcf', textDecoration: 'none', fontWeight: '600' },
}

export default ForgotPassword