const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

// CREATE - POST /menu
router.post('/', async (req, res) => {
  try {
    const menuItem = new MenuItem(req.body);
    await menuItem.save();
    res.status(201).send(menuItem);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// READ - GET /menu
router.get('/', async (req, res) => {
  try {
    const match = {};
    const sort = {};

    // Filter by availability
    if (req.query.availability) {
      match.availability = req.query.availability === 'true';
    }

    // Filter by category
    if (req.query.category) {
      match.category = req.query.category;
    }

    // Sort by createdAt or name
    if (req.query.sortBy) {
      const parts = req.query.sortBy.split(':');
      sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    }

    const menuItems = await MenuItem.find(match).sort(sort);
    res.send(menuItems);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// READ - GET /menu/:id
router.get('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).send({ message: 'Menu item not found' });
    }
    res.send(menuItem);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// UPDATE - PATCH /menu/:id
router.patch('/:id', async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'price', 'category', 'availability', 'description'];
  const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    const menuItem = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!menuItem) {
      return res.status(404).send({ message: 'Menu item not found' });
    }
    res.send(menuItem);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// DELETE - DELETE /menu/:id
router.delete('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndDelete(req.params.id);
    if (!menuItem) {
      return res.status(404).send({ message: 'Menu item not found' });
    }
    res.send(menuItem);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;