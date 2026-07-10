const express = require('express')
const router = express.Router()
const Skill = require('../models/Skill')
const auth = require('../middleware/auth')

// GET all skills for user
router.get('/', auth, async (req, res) => {
  const skills = await Skill.find({ user: req.user.id }).sort({ createdAt: -1 })
  res.json(skills)
})

// CREATE
router.post('/', auth, async (req, res) => {
  const skill = new Skill({ ...req.body, user: req.user.id })
  await skill.save()
  res.status(201).json(skill)
})

// UPDATE
router.put('/:id', auth, async (req, res) => {
  const skill = await Skill.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true }
  )
  res.json(skill)
})

// DELETE
router.delete('/:id', auth, async (req, res) => {
  await Skill.findOneAndDelete({ _id: req.params.id, user: req.user.id })
  res.json({ message: 'Deleted' })
})

// PUBLIC
router.get('/public/:username', async (req, res) => {
  const User = require('../models/User')
  const user = await User.findOne({ username: req.params.username })
  if (!user) return res.status(404).json({ message: 'User not found' })
  const skills = await Skill.find({ user: user._id })
  res.json(skills)
})

module.exports = router