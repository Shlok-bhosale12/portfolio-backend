const mongoose = require("mongoose");

const PortfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  fullName: String,
  title: String,
  about: String,
  email: String,
  phone: String,
  github: String,
  linkedin: String
},
{
  timestamps: true
});

module.exports = mongoose.model(
  "Portfolio",
  PortfolioSchema
);