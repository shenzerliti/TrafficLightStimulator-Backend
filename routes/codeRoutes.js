const express = require('express');
const router = express.Router();
const Code = require('../models/codeModel');

// POST - Save code
router.post('/', async (req, res) => {
  try {
    const newCode = new Code({ code: req.body.code });
     const saved = await newCode.save();
    res.status(201).json({ message: 'Code saved successfully' });
  } catch (err) {
    res.status(500).json({  error: 'Failed to save code' });
  }
});

// GET - Retrieve all saved code
router.get('/', async (req, res) => {
  try {
    const codes = await Code.find().sort({ createdAt: -1 });
     res.status(200).json(codes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch codes' });
  }
});

module.exports = router;
