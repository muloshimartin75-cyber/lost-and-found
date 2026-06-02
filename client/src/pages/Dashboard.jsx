import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getItems } from '../api/items'
import ItemCard from '../components/ItemCard'
import './Dashboard.css'

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Documents', 'Accessories', 'Books', 'Other']
const STATUSES = ['All', 'lost', 'found', 'claimed']

export default function Dashboard() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterCategory, setFilterCategory] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadItems()
  }, [filterStatus, filterCategory])

  const loadItems = async () => {
    try {
      setLoading(true)
      const params = {}
      if (filterStatus !== 'All') params.status = filterStatus
      if (filterCategory !== 'All') params.category = filterCategory
      const res = await getItems(params)
      setItems(res.data)
    } catch (err) {
      setError('Failed to load items')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = search.trim()
    ? items.filter(i =>
        i.title.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase()) ||
        (i.location || '').toLowerCase().includes(search.toLowerCase())
      )
    : items

  const lostCount = items.filter(i => i.status === 'lost').length
  const foundCount = items.filter(i => i.status === 'found').length

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h1>ZUT Lost &amp; Found</h1>
        <p>Report lost items or help reunite people with their belongings</p>
        {user ? (
          <Link to="/report" className="btn btn-primary btn-lg">+ Report an Item</Link>
        ) : (
          <Link to="/register" className="btn btn-primary btn-lg">Get Started — Sign Up</Link>
        )}
        <div className="hero-stats">
          <div className="stat-pill">{lostCount} Lost</div>
          <div className="stat-pill">{foundCount} Found</div>
          <div className="stat-pill">{items.length} Total</div>
        </div>
      </div>

      <div className="dashboard-container">
        {/* Filters */}
        <div className="filters-bar">
          <input
            className="search-input"
            type="text"
            placeholder="Search by title, description, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filter-group">
            <label>Status:</label>
            {STATUSES.map(s => (
              <button
                key={s}
                className={`filter-btn ${filterStatus === s ? 'active' : ''} ${s !== 'All' ? s : ''}`}
                onClick={() => setFilterStatus(s)}
              >
                {s === 'All' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <label>Category:</label>
            <select
              className="filter-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Items Grid */}
        {error && <div className="error-msg">{error}</div>}

        {loading ? (
          <div className="loading-center">
            <div className="loading-spinner" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No items found</h3>
            <p>
              {search ? 'Try adjusting your search.' : 'Be the first to report a lost or found item!'}
            </p>
            {user && <Link to="/report" className="btn btn-primary" style={{ marginTop: '12px' }}>Report an Item</Link>}
          </div>
        ) : (
          <div className="items-grid">
            {filtered.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
