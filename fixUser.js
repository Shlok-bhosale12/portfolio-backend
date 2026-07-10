const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
require('dotenv').config()

const fixUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')

    const hashedPassword = await bcrypt.hash('123456', 10)

    await User.findOneAndUpdate(
      { username: 'Shlok' },
      { password: hashedPassword }
    )

    console.log('Password updated successfully!')
    process.exit()
  } catch (err) {
    console.error('Error:', err)
    process.exit(1)
  }
}

fixUser()