const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// POST /items - create
router.post('/', async (req, res) => {
  try {
    const item = await Item.create(req.body);
    return res.status(201).json(item);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// PUT /items/:id - update
router.put('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Item not found' });
    return res.status(200).json(item);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// DELETE /items/:id - delete
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    return res.status(204).send();
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

module.exports = router;
