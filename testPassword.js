const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
require('dotenv').config()

const reset = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    // Set new password
    const newPassword = 'admin123'
    const hashed = await bcrypt.hash(newPassword, 10)

    await User.findOneAndUpdate(
      { username: 'Shlok' },
      { password: hashed }
    )

    console.log('✅ Password reset successfully!')
    console.log('   Username: Shlok')
    console.log('   New Password: admin123')
    process.exit()
  } catch (err) {
    console.error('❌ Error:', err)
    process.exit(1)
  }
}

reset()