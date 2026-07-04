const express = require('express');
const Message = require('../models/Message');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:roomId', async (req, res) => {
  try {

    const messages = await Message.find({
      room: req.params.roomId
    })
      .populate('sender', 'username')
      .sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});
module.exports = router;