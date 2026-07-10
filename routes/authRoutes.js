const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const upload = require('../middleware/upload')

// ✅ Upload profile image and save to database
router.post('/upload-profile', upload.single('profileImage'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    const imageUrl = `/uploads/${req.file.filename}`

    // ✅ Get user id from token
    const token = req.headers.authorization?.split(' ')[1]
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      // ✅ Save image URL to database
      await User.findByIdAndUpdate(decoded.id, { profileImage: imageUrl })
    }

    res.json({
      message: '✅ Profile image uploaded successfully',
      imageUrl: imageUrl
    })
  } catch (error) {
    res.status(500).json({ message: '❌ Upload failed', error: error.message })
  }
})

// ✅ POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    // Find user by username OR email
    const user = await User.findOne({
      $or: [
        { username: username },
        { email: username }
      ]
    })

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        // ✅ Return profile image with login response
        profileImage: user.profileImage
          ? `http://localhost:5000${user.profileImage}`
          : null,
      }
    })

  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

// ✅ POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body

    // Check if user exists
    const existing = await User.findOne({
      $or: [{ username }, { email }]
    })

    if (existing) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = new User({
      username,
      email,
      password: hashedPassword,
    })

    await user.save()

    res.json({ message: 'User created successfully' })

  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})
// ✅ Check if email exists
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(404).json({ message: '❌ No account found with this email' })
    }

    res.json({ 
      message: '✅ Email verified! You can now reset your password.',
      userId: user._id
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// ✅ Reset password
router.post('/reset-password', async (req, res) => {
  try {
    const { userId, newPassword } = req.body

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: '❌ Password must be at least 6 characters' })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await User.findByIdAndUpdate(userId, { password: hashedPassword })

    res.json({ message: '✅ Password reset successfully!' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router