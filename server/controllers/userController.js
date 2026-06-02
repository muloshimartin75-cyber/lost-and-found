const pool = require('../db/pool')

// Get user profile
const getUserProfile = async (req, res) => {
  const { userId } = req.params
  try {
    const user = await pool.query(`
      SELECT 
        id, name, email, avatar_url, bio, department, student_id, created_at
      FROM users
      WHERE id = $1
    `, [userId])

    if (user.rows.length === 0)
      return res.status(404).json({ message: 'User not found' })

    // Get user's posts count
    const postsCount = await pool.query(
      'SELECT COUNT(*) as count FROM posts WHERE user_id = $1',
      [userId]
    )

    res.json({
      ...user.rows[0],
      posts_count: parseInt(postsCount.rows[0].count)
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Get current user profile
const getCurrentUserProfile = async (req, res) => {
  try {
    const user = await pool.query(`
      SELECT 
        id, name, email, avatar_url, bio, department, student_id, created_at
      FROM users
      WHERE id = $1
    `, [req.user.id])

    if (user.rows.length === 0)
      return res.status(404).json({ message: 'User not found' })

    // Get user's posts count
    const postsCount = await pool.query(
      'SELECT COUNT(*) as count FROM posts WHERE user_id = $1',
      [req.user.id]
    )

    res.json({
      ...user.rows[0],
      posts_count: parseInt(postsCount.rows[0].count)
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Search users
const searchUsers = async (req, res) => {
  const { query } = req.query

  if (!query || query.trim() === '')
    return res.json([])

  try {
    const result = await pool.query(`
      SELECT 
        id, name, email, avatar_url, bio, department
      FROM users
      WHERE name ILIKE $1 OR email ILIKE $1 OR department ILIKE $1
      LIMIT 20
    `, [`%${query}%`])
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = {
  getUserProfile,
  getCurrentUserProfile,
  searchUsers
}
