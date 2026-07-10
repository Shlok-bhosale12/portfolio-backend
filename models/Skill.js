const mongoose = require('mongoose')

const SkillSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: { type: String, required: true },
  category: { type: String, default: 'Other' },
  level: { type: Number, default: 50 },
  icon: { type: String, default: '⚡' },
}, { timestamps: true })

module.exports = mongoose.model('Skill', SkillSchema)