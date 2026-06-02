const pool = require('../db/pool')

// Get all items (with optional filters)
const getItems = async (req, res) => {
  const { status, category, search } = req.query
  try {
    let query = `
      SELECT i.*, u.name AS reporter_name, u.department
      FROM items i
      LEFT JOIN users u ON i.user_id = u.id
      WHERE 1=1
    `
    const params = []
    if (status) { params.push(status); query += ` AND i.status = $${params.length}` }
    if (category) { params.push(category); query += ` AND i.category = $${params.length}` }
    if (search) {
      params.push(`%${search}%`)
      query += ` AND (i.title ILIKE $${params.length} OR i.description ILIKE $${params.length})`
    }
    query += ' ORDER BY i.created_at DESC'

    const result = await pool.query(query, params)
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Get single item with comments
const getItem = async (req, res) => {
  try {
    const item = await pool.query(
      `SELECT i.*, u.name AS reporter_name, u.department
       FROM items i LEFT JOIN users u ON i.user_id = u.id
       WHERE i.id = $1`,
      [req.params.id]
    )
    if (item.rows.length === 0)
      return res.status(404).json({ message: 'Item not found' })

    const comments = await pool.query(
      `SELECT c.*, u.name AS commenter_name
       FROM comments c LEFT JOIN users u ON c.user_id = u.id
       WHERE c.item_id = $1 ORDER BY c.created_at ASC`,
      [req.params.id]
    )

    res.json({ ...item.rows[0], comments: comments.rows })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Create item
const createItem = async (req, res) => {
  const { title, description, category, status, location, contact, image_url } = req.body
  if (!title || !description) return res.status(400).json({ message: 'Title and description are required' })
  try {
    const result = await pool.query(
      `INSERT INTO items (title, description, category, status, location, contact, image_url, user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [title, description, category || 'Other', status || 'lost', location, contact, image_url, req.user.id]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Update item
const updateItem = async (req, res) => {
  const { title, description, category, status, location, contact, image_url } = req.body
  try {
    const result = await pool.query(
      `UPDATE items SET title=COALESCE($1,title), description=COALESCE($2,description),
       category=COALESCE($3,category), status=COALESCE($4,status), location=COALESCE($5,location),
       contact=COALESCE($6,contact), image_url=COALESCE($7,image_url), updated_at=NOW()
       WHERE id=$8 AND user_id=$9 RETURNING *`,
      [title, description, category, status, location, contact, image_url, req.params.id, req.user.id]
    )
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Item not found or unauthorized' })
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Delete item
const deleteItem = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM items WHERE id=$1 AND user_id=$2 RETURNING *',
      [req.params.id, req.user.id]
    )
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Item not found or unauthorized' })
    res.json({ message: 'Item deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Mark as claimed
const claimItem = async (req, res) => {
  try {
    console.log(`[CLAIM] Attempting to claim item ${req.params.id}`)
    const item = await pool.query(
      'SELECT status FROM items WHERE id=$1',
      [req.params.id]
    )
    if (item.rows.length === 0) {
      console.log(`[CLAIM] Item ${req.params.id} not found`)
      return res.status(404).json({ message: 'Item not found' })
    }
    if (item.rows[0].status === 'claimed') {
      console.log(`[CLAIM] Item ${req.params.id} already claimed`)
      return res.status(400).json({ message: 'Item is already claimed' })
    }

    const result = await pool.query(
      `UPDATE items SET status='claimed', updated_at=NOW() WHERE id=$1 RETURNING *`,
      [req.params.id]
    )
    console.log(`[CLAIM] Item ${req.params.id} successfully claimed`)
    res.json(result.rows[0])
  } catch (err) {
    console.error(`[CLAIM] Error claiming item ${req.params.id}:`, err.message)
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Add a comment to an item
const addComment = async (req, res) => {
  const { content } = req.body
  if (!content) return res.status(400).json({ message: 'Comment cannot be empty' })
  try {
    const result = await pool.query(
      `INSERT INTO comments (item_id, user_id, content) VALUES ($1, $2, $3)
       RETURNING *, (SELECT name FROM users WHERE id=$2) AS commenter_name`,
      [req.params.id, req.user.id, content]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Delete a comment
const deleteComment = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM comments WHERE id=$1 AND user_id=$2 RETURNING *',
      [req.params.commentId, req.user.id]
    )
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Comment not found or unauthorized' })
    res.json({ message: 'Comment deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = { getItems, getItem, createItem, updateItem, deleteItem, claimItem, addComment, deleteComment }
