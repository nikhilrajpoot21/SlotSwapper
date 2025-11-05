const express = require('express');
const mongoose = require('mongoose');
const Event = require('../models/Event');
const SwapRequest = require('../models/SwapRequest');
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Get all swappable slots (excluding user's own)
router.get('/swappable-slots', verifyToken, async (req, res) => {
  try {
    const slots = await Event.find({
      status: 'SWAPPABLE',
      userId: { $ne: req.userId },
      endTime: { $gte: new Date() }, // Only future events
    })
      .populate('userId', 'name email')
      .sort({ startTime: 1 });

    res.json(slots);
  } catch (error) {
    console.error('Get swappable slots error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create swap request
router.post('/swap-request', verifyToken, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { mySlotId, theirSlotId } = req.body;

    // Validate input
    if (!mySlotId || !theirSlotId) {
      await session.abortTransaction();
      return res.status(400).json({ error: 'Both slot IDs are required' });
    }

    // Fetch both slots
    const mySlot = await Event.findOne({ _id: mySlotId, userId: req.userId }).session(session);
    const theirSlot = await Event.findById(theirSlotId).session(session);

    // Validation
    if (!mySlot) {
      await session.abortTransaction();
      return res.status(404).json({ error: 'Your slot not found' });
    }

    if (!theirSlot) {
      await session.abortTransaction();
      return res.status(404).json({ error: 'Target slot not found' });
    }

    if (mySlot.status !== 'SWAPPABLE') {
      await session.abortTransaction();
      return res.status(400).json({ error: 'Your slot must be swappable' });
    }

    if (theirSlot.status !== 'SWAPPABLE') {
      await session.abortTransaction();
      return res.status(400).json({ error: 'Target slot is no longer available' });
    }

    if (theirSlot.userId.toString() === req.userId.toString()) {
      await session.abortTransaction();
      return res.status(400).json({ error: 'Cannot swap with your own slot' });
    }

    // Create swap request
    const swapRequest = new SwapRequest({
      requesterId: req.userId,
      requesterSlotId: mySlotId,
      targetUserId: theirSlot.userId,
      targetSlotId: theirSlotId,
      status: 'PENDING',
    });

    await swapRequest.save({ session });

    // Update both slots to SWAP_PENDING
    mySlot.status = 'SWAP_PENDING';
    theirSlot.status = 'SWAP_PENDING';

    await mySlot.save({ session });
    await theirSlot.save({ session });

    await session.commitTransaction();

    // Populate and return
    await swapRequest.populate([
      { path: 'requesterId', select: 'name email' },
      { path: 'requesterSlotId' },
      { path: 'targetUserId', select: 'name email' },
      { path: 'targetSlotId' },
    ]);

    res.status(201).json(swapRequest);
  } catch (error) {
    await session.abortTransaction();
    console.error('Create swap request error:', error);
    res.status(500).json({ error: 'Server error' });
  } finally {
    session.endSession();
  }
});

// Respond to swap request
router.post('/swap-response/:requestId', verifyToken, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { accepted } = req.body;
    const { requestId } = req.params;

    const swapRequest = await SwapRequest.findById(requestId).session(session);

    if (!swapRequest) {
      await session.abortTransaction();
      return res.status(404).json({ error: 'Swap request not found' });
    }

    // Verify user is the target
    if (swapRequest.targetUserId.toString() !== req.userId.toString()) {
      await session.abortTransaction();
      return res.status(403).json({ error: 'Unauthorized' });
    }

    if (swapRequest.status !== 'PENDING') {
      await session.abortTransaction();
      return res.status(400).json({ error: 'Swap request already processed' });
    }

    const requesterSlot = await Event.findById(swapRequest.requesterSlotId).session(session);
    const targetSlot = await Event.findById(swapRequest.targetSlotId).session(session);

    if (!requesterSlot || !targetSlot) {
      await session.abortTransaction();
      return res.status(404).json({ error: 'One or both slots not found' });
    }

    if (accepted) {
      // ACCEPT: Swap the ownership
      swapRequest.status = 'ACCEPTED';

      const tempUserId = requesterSlot.userId;
      requesterSlot.userId = targetSlot.userId;
      targetSlot.userId = tempUserId;

      requesterSlot.status = 'BUSY';
      targetSlot.status = 'BUSY';

      await requesterSlot.save({ session });
      await targetSlot.save({ session });
    } else {
      // REJECT: Revert slots to SWAPPABLE
      swapRequest.status = 'REJECTED';

      requesterSlot.status = 'SWAPPABLE';
      targetSlot.status = 'SWAPPABLE';

      await requesterSlot.save({ session });
      await targetSlot.save({ session });
    }

    await swapRequest.save({ session });
    await session.commitTransaction();

    await swapRequest.populate([
      { path: 'requesterId', select: 'name email' },
      { path: 'requesterSlotId' },
      { path: 'targetUserId', select: 'name email' },
      { path: 'targetSlotId' },
    ]);

    res.json(swapRequest);
  } catch (error) {
    await session.abortTransaction();
    console.error('Swap response error:', error);
    res.status(500).json({ error: 'Server error' });
  } finally {
    session.endSession();
  }
});

// Get incoming swap requests
router.get('/swap-requests/incoming', verifyToken, async (req, res) => {
  try {
    const requests = await SwapRequest.find({
      targetUserId: req.userId,
      status: 'PENDING',
    })
      .populate('requesterId', 'name email')
      .populate('requesterSlotId')
      .populate('targetSlotId')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error('Get incoming requests error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get outgoing swap requests
router.get('/swap-requests/outgoing', verifyToken, async (req, res) => {
  try {
    const requests = await SwapRequest.find({
      requesterId: req.userId,
      status: 'PENDING',
    })
      .populate('targetUserId', 'name email')
      .populate('requesterSlotId')
      .populate('targetSlotId')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error('Get outgoing requests error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;