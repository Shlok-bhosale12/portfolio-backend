const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  // ✅ Added profile image field
  profileImage: {
    type: String,
    default: null,
  },
}, { timestamps: true })

module.exports = mongoose.model('User', UserSchema)