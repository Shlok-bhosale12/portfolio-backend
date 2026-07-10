const express = require('express')
const router = express.Router()
const Project = require('../models/Project')
const auth = require('../middleware/auth')

// GET all projects FOR LOGGED-IN USER
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(projects)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// GET single project
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, user: req.user.id })
    if (!project) return res.status(404).json({ message: 'Not found' })
    res.json(project)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// CREATE project
router.post('/', auth, async (req, res) => {
  try {
    const project = new Project({ ...req.body, user: req.user.id })
    await project.save()
    res.status(201).json(project)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// UPDATE project
router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    )
    if (!project) return res.status(404).json({ message: 'Not found' })
    res.json(project)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE project
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!project) return res.status(404).json({ message: 'Not found' })
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// PUBLIC route - get any user's projects by username (for preview)
router.get('/public/:username', async (req, res) => {
  try {
    const User = require('../models/User')
    const user = await User.findOne({ username: req.params.username })
    if (!user) return res.status(404).json({ message: 'User not found' })
    const projects = await Project.find({ user: user._id }).sort({ createdAt: -1 })
    res.json(projects)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router