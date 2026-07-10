const mongoose = require('mongoose')
const User = require('./models/User')
require('dotenv').config()

const checkUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    const user = await User.findOne({ username: 'Shlok' })
    
    if (!user) {
      console.log('❌ No user found with username: Shlok')
    } else {
      console.log('✅ User found:')
      console.log('   Username:', user.username)
      console.log('   Email:', user.email)
      console.log('   Password:', user.password)
    }

    process.exit()
  } catch (err) {
    console.error('❌ Error:', err)
    process.exit(1)
  }
}

checkUser()