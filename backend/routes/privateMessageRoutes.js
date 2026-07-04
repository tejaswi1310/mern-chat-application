const express = require('express');
const Message = require('../models/Message');

const router = express.Router();

// Get conversation between two users

router.get('/:user1/:user2', async (req, res) => {

    try {

        const messages =
            await Message.find({

                type: 'private',

                $or: [

                    {
                        sender: req.params.user1,
                        receiver: req.params.user2
                    },

                    {
                        sender: req.params.user2,
                        receiver: req.params.user1
                    }

                ]

            })
            .sort({ createdAt: 1 });

        res.json(messages);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;