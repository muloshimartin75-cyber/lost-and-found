const pool = require('../db/pool')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

const register = async (req, res) => {
  const { name, email, password, department, student_id } = req.body
  try {
    const exists = await pool.query('SELECT id FROM users WHERE email = $1', [email])
    if (exists.rows.length > 0)
      return res.status(400).json({ message: 'Email already registered' })

    const hashed = await bcrypt.hash(password, 10)
    const result = await pool.query(
      'INSERT INTO users (name, email, password, department, student_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, department, student_id, avatar_url',
      [name, email, hashed, department || '', student_id || '']
    )
    const user = result.rows[0]
    res.status(201).json({ token: generateToken(user.id), user })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const login = async (req, res) => {
  const { email, password } = req.body
  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
    const user = result.rows[0]
    if (!user) return res.status(400).json({ message: 'Invalid email or password' })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ message: 'Invalid email or password' })

    res.json({
      token: generateToken(user.id),
      user: { 
        id: user.id, 
        name: user.name, 
        email: user.email,
        avatar_url: user.avatar_url,
        department: user.department,
        student_id: user.student_id
      }
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const getMe = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, avatar_url, bio, department, student_id, created_at FROM users WHERE id = $1', 
      [req.user.id]
    )
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const updateProfile = async (req, res) => {
  const { name, bio, department, student_id, avatar_url } = req.body
  try {
    const result = await pool.query(
      'UPDATE users SET name = COALESCE($1, name), bio = COALESCE($2, bio), department = COALESCE($3, department), student_id = COALESCE($4, student_id), avatar_url = COALESCE($5, avatar_url), updated_at = NOW() WHERE id = $6 RETURNING id, name, email, avatar_url, bio, department, student_id',
      [name, bio, department, student_id, avatar_url, req.user.id]
    )
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = { register, login, getMe, updateProfile }