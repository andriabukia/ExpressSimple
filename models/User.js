const mongoose = require('mongoose');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  lastname: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => value > 18,
      message: 'Age must be greater than 18.'
    }
  },
  position: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    validate: {
      validator: (value) => value == null || emailPattern.test(value),
      message: 'Email must be a valid email address.'
    }
  }
});

module.exports = mongoose.model('User', userSchema);
