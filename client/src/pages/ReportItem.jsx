import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createItem, uploadImage } from '../api/items'
import { useToast } from '../context/ToastContext'
import './ReportItem.css'

const CATEGORIES = ['Electronics', 'Clothing', 'Documents', 'Accessories', 'Books', 'Other']

export default function ReportItem() {
  const [form, setForm] = useState({
    title: '', description: '', category: 'Electronics',
    status: 'lost', location: '', contact: ''
  })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      let image_url = null
      if (image) {
        const formData = new FormData()
        formData.append('image', image)
        const uploadRes = await uploadImage(formData)
        image_url = uploadRes.data.url
      }
      await createItem({ ...form, image_url })
      showToast('Item reported successfully!', 'success')
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit. Try again.')
      showToast('Failed to submit item.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrapper">
      <div className="main-content">
        <div className="report-page fade-up">
          <div className="report-header">
            <h1>Report an Item</h1>
            <p>Fill in the details below to report a lost or found item.</p>
          </div>

          <form onSubmit={handleSubmit} className="report-form">
            {error && <div className="auth-error">{error}</div>}

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Status</label>
                <div className="status-toggle">
                  {['lost', 'found'].map((s) => (
                    <button
                      key={s} type="button"
                      className={`status-btn ${form.status === s ? `active ${s}` : ''}`}
                      onClick={() => setForm({ ...form, status: s })}
                    >
                      {s === 'lost' ? 'Lost' : 'Found'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input" name="category"
                  value={form.category} onChange={handleChange}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Item Title</label>
              <input className="form-input" type="text" name="title"
                placeholder="e.g. Black Samsung phone, Blue backpack..."
                value={form.title} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" name="description"
                placeholder="Describe the item in detail — colour, brand, size, any identifying marks..."
                value={form.description} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-input" type="text" name="location"
                  placeholder="e.g. Library, Block C, Cafeteria..."
                  value={form.location} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Info</label>
                <input className="form-input" type="text" name="contact"
                  placeholder="Phone number or email"
                  value={form.contact} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Upload Image</label>
              <div className="upload-area" onClick={() => document.getElementById('img-input').click()}>
                {preview ? (
                  <img src={preview} alt="preview" className="upload-preview" />
                ) : (
                  <div className="upload-placeholder">
                    <span className="upload-icon">Upload</span>
                    <span>Click to upload an image</span>
                    <span className="upload-hint">PNG, JPG up to 5MB</span>
                  </div>
                )}
                <input id="img-input" type="file" accept="image/*"
                  onChange={handleImage} style={{ display: 'none' }} />
              </div>
            </div>

            <div className="report-actions">
              <button type="button" className="btn btn-ghost"
                onClick={() => navigate('/')}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading
                  ? <span className="loading-spinner" style={{width:18,height:18,borderWidth:2}} />
                  : 'Submit Report'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}