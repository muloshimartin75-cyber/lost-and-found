import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Register() {
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirm: '',
    department: '',
    student_id: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { loginUser } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setLoading(true)
    try {
      const res = await register({ 
        name: form.name, 
        email: form.email, 
        password: form.password,
        department: form.department,
        student_id: form.student_id
      })
      loginUser(res.data.token, res.data.user)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.')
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
            <p className="brand-tagline">Help reunite students with their lost belongings</p>
          </div>
          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">•</span>
              <div>
                <h4>Share Ideas</h4>
                <p>Connect with your peers and share knowledge</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">•</span>
              <div>
                <h4>Build Network</h4>
                <p>Expand your university network and friendships</p>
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
              <h1>Create Account</h1>
              <p>Join the ZUT Lost & Found</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {error && <div className="auth-error">
                <span className="error-icon">!</span>
                {error}
              </div>}

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <span className="input-icon">N</span>
                  <input 
                    className="form-input" 
                    type="text" 
                    name="name"
                    placeholder="Your full name"
                    value={form.name} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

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

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <div className="input-wrapper">
                    <span className="input-icon">D</span>
                    <input 
                      className="form-input" 
                      type="text" 
                      name="department"
                      placeholder="Your department"
                      value={form.department} 
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Student ID</label>
                  <div className="input-wrapper">
                    <span className="input-icon">ID</span>
                    <input 
                      className="form-input" 
                      type="text" 
                      name="student_id"
                      placeholder="Your ID"
                      value={form.student_id} 
                      onChange={handleChange}
                    />
                  </div>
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
                    placeholder="Min. 6 characters"
                    value={form.password} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">*</span>
                  <input 
                    className="form-input" 
                    type="password" 
                    name="confirm"
                    placeholder="••••••••"
                    value={form.confirm} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="loading-spinner" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            <p className="auth-footer">
              Already have an account? <Link to="/login" className="auth-link">Sign In</Link>
            </p>

            <div className="auth-footer-note">
              By creating an account, you agree to our Terms of Service and Privacy Policy
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}