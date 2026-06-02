import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-text">ZUT <em>Lost & Found</em></span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            All Items
          </Link>
          {user && (
            <>
              <Link to="/report" className={`nav-link ${isActive('/report') ? 'active' : ''}`}>
                Report Item
              </Link>
              <Link to="/my-items" className={`nav-link ${isActive('/my-items') ? 'active' : ''}`}>
                My Reports
              </Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <div className="nav-user">
                <span className="user-avatar">{user.name?.[0]?.toUpperCase()}</span>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className="user-dept">{user.department || 'ZUT Student'}</span>
                </div>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Sign in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
