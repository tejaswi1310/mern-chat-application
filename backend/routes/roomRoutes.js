const express = require('express');
const Room = require('../models/Room');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Create Room
router.post('/', authMiddleware, async (req, res) => {

  console.log('REQ.USER =', req.user);
  console.log('BODY =', req.body);

  try {

    const { name, description } = req.body;

    const room = await Room.create({
      name,
      description,
      createdBy: req.user.id
    });

    res.status(201).json(room);

  } catch (error) {

    console.log('ROOM ERROR =', error);

    res.status(500).json({
      message: error.message
    });

  }

});
// Get All Rooms
router.get('/', async (req, res) => {
  try {

    const rooms = await Room.find()
      .populate(
        'createdBy',
        'username email'
      );

    res.json(rooms);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

module.exports = router;