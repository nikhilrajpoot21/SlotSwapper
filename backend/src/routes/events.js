const express = require('express');
const Event = require('../models/Event');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// Get user's events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ userId: req.userId }).sort({ startTime: 1 });
    res.json(events);
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create event
router.post('/', async (req, res) => {
  try {
    const { title, startTime, endTime, description } = req.body;

    if (!title || !startTime || !endTime) {
      return res.status(400).json({ error: 'Title, start time, and end time are required' });
    }

    const event = new Event({
      title,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      description: description || '',
      userId: req.userId,
      status: 'BUSY',
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update event status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['BUSY', 'SWAPPABLE'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const event = await Event.findOne({ _id: req.params.id, userId: req.userId });
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    if (event.status === 'SWAP_PENDING') {
      return res.status(400).json({ error: 'Cannot modify event with pending swap' });
    }

    event.status = status;
    await event.save();

    res.json(event);
  } catch (error) {
    console.error('Update event status error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findOne({ _id: req.params.id, userId: req.userId });
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    if (event.status === 'SWAP_PENDING') {
      return res.status(400).json({ error: 'Cannot delete event with pending swap' });
    }

    await event.deleteOne();
    res.json({ message: 'Event deleted' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;