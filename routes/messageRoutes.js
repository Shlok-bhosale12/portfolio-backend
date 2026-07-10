const express = require('express')
const router = express.Router()
const Message = require('../models/Message')
const auth = require('../middleware/auth')

// GET messages for user
router.get('/', auth, async (req, res) => {
  const messages = await Message.find({ user: req.user.id }).sort({ createdAt: -1 })
  res.json(messages)
})

// CREATE (public - someone sends message)
router.post('/:userId', async (req, res) => {
  const msg = new Message({ ...req.body, user: req.params.userId })
  await msg.save()
  res.status(201).json(msg)
})

// DELETE
router.delete('/:id', auth, async (req, res) => {
  await Message.findOneAndDelete({ _id: req.params.id, user: req.user.id })
  res.json({ message: 'Deleted' })
})

module.exports = router