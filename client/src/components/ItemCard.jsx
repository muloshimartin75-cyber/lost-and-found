import { Link } from 'react-router-dom'
import './ItemCard.css'

const PLACEHOLDER = 'https://placehold.co/400x260/1a1916/4a4845?text=No+Image'

const STATUS_LABELS = { lost: 'Lost', found: 'Found', claimed: 'Claimed' }

export default function ItemCard({ item }) {
  const imageUrl = item.image_url ? `http://localhost:5000${item.image_url}` : PLACEHOLDER

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <Link to={`/items/${item.id}`} className="item-card">
      <div className="item-card-image">
        <img
          src={imageUrl}
          alt={item.title}
          onError={(e) => (e.target.src = PLACEHOLDER)}
        />
        <span className={`badge ${item.status}`}>{STATUS_LABELS[item.status] || item.status}</span>
        <span className="category-tag">{item.category}</span>
      </div>
      <div className="item-card-body">
        <h3 className="item-title">{item.title}</h3>
        <p className="item-desc">{item.description}</p>
        <div className="item-meta">
          {item.location && <span className="meta-chip">{item.location}</span>}
          <span className="meta-chip">{item.reporter_name || 'Unknown'}</span>
          <span className="meta-date">{formatDate(item.created_at)}</span>
        </div>
      </div>
    </Link>
  )
}
