const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Items route working');
});

module.exports = router;
const mongoose = require('mongoose');
const ItemSchema = new mongoose.Schema({
name: { type: String, required: true },
description: { type: String, required: true },
price: { type: Number, required: true },   // ← NEW FIELD YOU ADD
}, { timestamps: true });
module.exports = mongoose.model('Item', ItemSchema);