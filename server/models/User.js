const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // no duplicate emails
  },
  password: {
    type: String,
    required: true,
  },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' }
}, { timestamps: true }); // adds createdAt & updatedAt automatically

const User = mongoose.model('User', userSchema);

module.exports = User;
