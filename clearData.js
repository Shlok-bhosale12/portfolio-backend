const mongoose = require('mongoose')
require('dotenv').config()

const clearData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    const Project = require('./models/Project')
    const Skill = require('./models/Skill')
    const Message = require('./models/Message')

    await Project.deleteMany({})
    await Skill.deleteMany({})
    await Message.deleteMany({})

    console.log('✅ All old data cleared!')
    console.log('   Now each user will have their own data')
    process.exit()
  } catch (err) {
    console.error('❌ Error:', err)
    process.exit(1)
  }
}

clearData()