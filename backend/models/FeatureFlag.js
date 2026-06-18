const mongoose = require('mongoose');

// Define the structure for a single Feature Flag
const featureFlagSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Feature flag name is required'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  isEnabled: {
    type: Boolean,
    default: false
  },
  environment: {
    type: String,
    default: 'development',
    enum: ['development', 'staging', 'production']
  }
}, {
  timestamps: true // This automatically adds createdAt and updatedAt fields
});

// Create and export the model
module.exports = mongoose.model('FeatureFlag', featureFlagSchema);