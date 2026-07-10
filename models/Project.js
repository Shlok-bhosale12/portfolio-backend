const mongoose = require('mongoose')

const ProjectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: '' },
  technologies: { type: [String], default: [] },
  liveUrl: { type: String, default: '' },
  githubUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  // ✅ Added category field
  category: {
    type: String,
    enum: ['Web', 'Mobile', 'UI/UX', 'Backend', 'AI/ML', 'Other'],
    default: 'Other',
  },
}, { timestamps: true })

module.exports = mongoose.model('Project', ProjectSchema)