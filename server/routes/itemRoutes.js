const express = require('express')
const router = express.Router()
const {
  getItems, getItem, createItem, updateItem, deleteItem, claimItem,
  addComment, deleteComment
} = require('../controllers/itemController')
const auth = require('../middleware/authMiddleware')

router.get('/', getItems)
router.get('/:id', getItem)
router.post('/', auth, createItem)
router.put('/:id', auth, updateItem)
router.delete('/:id', auth, deleteItem)
router.patch('/:id/claim', auth, claimItem)
router.post('/:id/comments', auth, addComment)
router.delete('/:id/comments/:commentId', auth, deleteComment)

module.exports = router
