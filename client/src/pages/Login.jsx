import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { loginUser } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await login(form)
      loginUser(res.data.token, res.data.user)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-left">
          <div className="auth-branding">
            <div className="brand-logo">ZUT</div>
            <h2 className="brand-title">ZUT Lost & Found</h2>
            <p className="brand-subtitle">Report & Recover Lost Items</p>
            <p className="brand-tagline">The official lost and found platform for ZUT students</p>
          </div>
          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">•</span>
              <div>
                <h4>Report Items</h4>
                <p>Post lost or found items quickly</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <div>
                <h4>Find Your Items</h4>
                <p>Browse the board and reunite with your belongings</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <div>
                <h4>Grow Together</h4>
                <p>Collaborate on projects and grow academically</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-card fade-in">
            <div className="auth-header">
              <h1>Welcome Back</h1>
              <p>Sign in to your account</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {error && <div className="auth-error">
                <span className="error-icon">!</span>
                {error}
              </div>}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <span className="input-icon">@</span>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">*</span>
                  <input
                    className="form-input"
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="loading-spinner" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="auth-divider">OR</div>

            <p className="auth-footer">
              Don't have an account? <Link to="/register" className="auth-link">Create one</Link>
            </p>

            <div className="auth-footer-note">
              By signing in, you agree to our Terms of Service and Privacy Policy
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}