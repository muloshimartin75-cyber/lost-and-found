import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getItem, deleteItem, claimItem } from '../api/items'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import API from '../api/auth'
import './ItemDetail.css'

const PLACEHOLDER = 'https://placehold.co/800x500/1a1916/4a4845?text=No+Image'

export default function ItemDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [newComment, setNewComment] = useState('')
  const [commentLoading, setCommentLoading] = useState(false)

  useEffect(() => {
    getItem(id)
      .then((res) => setItem(res.data))
      .catch(() => setError('Item not found.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this item?')) return
    try {
      await deleteItem(id)
      showToast('Item deleted successfully!', 'success')
      navigate('/')
    } catch {
      showToast('Failed to delete item.', 'error')
    }
  }

  const handleClaim = async () => {
    try {
      const res = await claimItem(id)
      setItem({ ...item, status: res.data.status })
      showToast('Item marked as claimed!', 'success')
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to mark as claimed.'
      console.error('Claim error:', err)
      showToast(errorMsg, 'error')
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return
    setCommentLoading(true)
    try {
      const res = await API.post(`/items/${id}/comments`, { content: newComment })
      setItem({ ...item, comments: [...(item.comments || []), res.data] })
      setNewComment('')
    } catch {
      showToast('Failed to post comment.', 'error')
    } finally {
      setCommentLoading(false)
    }
  }

  const handleDeleteComment = async (commentId) => {
    try {
      await API.delete(`/items/${id}/comments/${commentId}`)
      setItem({ ...item, comments: item.comments.filter(c => c.id !== commentId) })
    } catch {
      showToast('Failed to delete comment.', 'error')
    }
  }

  if (loading) return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'60vh' }}>
      <div className="loading-spinner" />
    </div>
  )

  if (error) return (
    <div className="empty-state" style={{ height:'60vh' }}>
      <h3>{error}</h3>
      <button className="btn btn-ghost" onClick={() => navigate('/')}>Go back</button>
    </div>
  )

  const imageUrl = item.image_url ? `http://localhost:5000${item.image_url}` : PLACEHOLDER
  const date = new Date(item.created_at).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
  const isOwner = user && user.id === item.user_id

  return (
    <div className="page-wrapper">
      <div className="main-content">
        <button className="back-btn" onClick={() => navigate('/')}>← Back to board</button>

        <div className="detail-page fade-up">
          <div className="detail-image-wrap">
            <img src={imageUrl} alt={item.title} onError={(e) => (e.target.src = PLACEHOLDER)} />
            <span className={`badge ${item.status}`}>
              {item.status === 'lost' ? 'Lost' : item.status === 'found' ? 'Found' : 'Claimed'}
            </span>
          </div>

          <div className="detail-body">
            <div className="detail-header">
              <h1>{item.title}</h1>
              <span className="detail-category">{item.category}</span>
            </div>

            <p className="detail-desc">{item.description}</p>

            <div className="detail-meta">
              {item.location && (
                <div className="meta-row">
                  <span className="meta-icon">L</span>
                  <div><span className="meta-label">Location</span><span className="meta-value">{item.location}</span></div>
                </div>
              )}
              {item.contact && (
                <div className="meta-row">
                  <span className="meta-icon">C</span>
                  <div><span className="meta-label">Contact</span><span className="meta-value">{item.contact}</span></div>
                </div>
              )}
              <div className="meta-row">
                <span className="meta-icon">D</span>
                <div><span className="meta-label">Reported on</span><span className="meta-value">{date}</span></div>
              </div>
              <div className="meta-row">
                <span className="meta-icon">U</span>
                <div><span className="meta-label">Reported by</span><span className="meta-value">{item.reporter_name || 'Anonymous'}{item.department ? ` · ${item.department}` : ''}</span></div>
              </div>
            </div>

            <div className="detail-actions">
              {item.status !== 'claimed' ? (
                user ? (
                  <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
                    <button className="btn btn-primary" onClick={handleClaim}>
                      {isOwner ? 'Mark as Claimed' : 'Claim this item'}
                    </button>
                    {isOwner && (
                      <button className="btn btn-danger" onClick={handleDelete}>Delete Item</button>
                    )}
                  </div>
                ) : (
                  <div className="contact-notice">
                    Sign in to claim this item.
                  </div>
                )
              ) : (
                <div className="contact-notice">This item has already been claimed.</div>
              )}

              {!isOwner && item.status !== 'claimed' && user && (
                <div className="contact-notice">
                  {item.contact
                    ? `Contact the reporter: ${item.contact}`
                    : 'No contact info provided — try leaving a comment below.'}
                </div>
              )}
            </div>

            {/* Comments */}
            <div className="comments-section">
<h3 className="comments-title">Comments ({(item.comments || []).length})</h3>

              <div className="comments-list">
                {(item.comments || []).length === 0 ? (
                  <p className="no-comments">No comments yet. Do you recognise this item?</p>
                ) : (
                  item.comments.map(c => (
                    <div key={c.id} className="comment-item">
                      <div className="comment-avatar">{c.commenter_name?.[0]?.toUpperCase() || 'A'}</div>
                      <div className="comment-body">
                        <div className="comment-header">
                          <span className="comment-author">{c.commenter_name}</span>
                          <span className="comment-time">
                            {new Date(c.created_at).toLocaleDateString('en-GB', { day:'numeric', month:'short' })}
                          </span>
                        </div>
                        <p className="comment-text">{c.content}</p>
                      </div>
                      {user?.id === c.user_id && (
                        <button className="delete-comment" onClick={() => handleDeleteComment(c.id)}>Delete</button>
                      )}
                    </div>
                  ))
                )}
              </div>

              {user ? (
                <form onSubmit={handleAddComment} className="add-comment">
                  <div className="comment-input-wrapper">
                    <div className="comment-avatar-sm">{user.name?.[0]?.toUpperCase()}</div>
                    <input
                      type="text"
                      placeholder="Leave a comment..."
                      className="comment-input"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-small" disabled={commentLoading || !newComment.trim()}>
                    {commentLoading ? 'Posting...' : 'Post'}
                  </button>
                </form>
              ) : (
                <p className="login-prompt">
                  <a href="/login">Sign in</a> to leave a comment.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
