import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getItems, deleteItem } from '../api/items'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import './MyItems.css'

const PLACEHOLDER = 'https://placehold.co/400x260/1a1916/4a4845?text=No+Image'

export default function MyItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    getItems()
      .then((res) => {
        const mine = res.data.filter((item) => item.user_id === user.id)
        setItems(mine)
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [user])

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return
    try {
      await deleteItem(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
      showToast('Item deleted successfully!', 'success')
    } catch {
      showToast('Failed to delete item.', 'error')
    }
  }

  return (
    <div className="page-wrapper">
      <div className="main-content">
        <div className="myitems-header fade-up">
          <div>
            <h1>My Reported Items</h1>
            <p>Items you have reported on the Lost &amp; Found board.</p>
          </div>
          <Link to="/report" className="btn btn-primary">+ Report New Item</Link>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}>
            <div className="loading-spinner" />
          </div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <h3>No items reported yet</h3>
            <p>Start by reporting a lost or found item.</p>
            <Link to="/report" className="btn btn-primary" style={{ marginTop: '12px' }}>
              Report an Item
            </Link>
          </div>
        ) : (
          <div className="myitems-list">
            {items.map((item) => (
              <div key={item.id} className="myitem-row fade-up">
                <img
                  src={item.image_url ? `http://localhost:5000${item.image_url}` : PLACEHOLDER}
                  alt={item.title}
                  className="myitem-image"
                  onError={(e) => (e.target.src = PLACEHOLDER)}
                />
                <div className="myitem-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="myitem-meta">
                    <span className={`badge ${item.status}`}>{item.status}</span>
                    <span className="meta-location">{item.location || 'No location'}</span>
                    <span className="meta-date">
                      {new Date(item.created_at).toLocaleDateString('en-GB', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
                <div className="myitem-actions">
                  <Link to={`/items/${item.id}`} className="btn btn-ghost">View</Link>
                  <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}