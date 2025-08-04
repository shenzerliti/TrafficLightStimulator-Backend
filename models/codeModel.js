// models/codeModel.js
const mongoose = require('mongoose');

const codeSchema = new mongoose.Schema({
  code: { type: String, required: true, },
}, { timestamps: true }); // Adds createdAt, updatedAt

module.exports = mongoose.model('Code', codeSchema);
