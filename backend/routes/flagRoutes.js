const express = require('express');
const router = express.Router();
const FeatureFlag = require('../models/FeatureFlag');

// 1. CREATE a new feature flag
router.post('/', async (req, res) => {
  try {
    const { name, description, isEnabled, environment } = req.body;
    const newFlag = new FeatureFlag({ name, description, isEnabled, environment });
    await newFlag.save();
    res.status(201).json(newFlag);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 2. GET ALL feature flags
router.get('/', async (req, res) => {
  try {
    const flags = await FeatureFlag.find();
    res.json(flags);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. TOGGLE/UPDATE a feature flag's state
router.patch('/:id', async (req, res) => {
  try {
    const { isEnabled } = req.body;
    const updatedFlag = await FeatureFlag.findByIdAndUpdate(
      req.params.id,
      { isEnabled },
      { new: true } // Returns the newly updated document
    );
    if (!updatedFlag) return res.status(404).json({ error: 'Flag not found' });
    res.json(updatedFlag);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
// DELETE a feature flag configuration by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedFlag = await FeatureFlag.findByIdAndDelete(req.params.id);
    if (!deletedFlag) {
      return res.status(404).json({ message: "Feature flag configuration not found" });
    }
    res.json({ message: "Feature flag configuration dropped successfully from pipeline" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;