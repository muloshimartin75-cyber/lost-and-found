const express = require('express')
const router = express.Router()
const {
  getUserProfile,
  getCurrentUserProfile,
  searchUsers
} = require('../controllers/userController')
const auth = require('../middleware/authMiddleware')

router.get('/profile/me', auth, getCurrentUserProfile)
router.get('/search', searchUsers)
router.get('/:userId', getUserProfile)

module.exports = router
