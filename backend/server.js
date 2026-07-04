const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const Message = require('./models/Message');

dotenv.config();

connectDB();

const onlineUsers = {};

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/rooms', require('./routes/roomRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use(
  '/api/private-messages',
  require('./routes/privateMessageRoutes')
);

app.get('/', (req, res) => {
  res.send('Chat API Running...');
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {

  console.log('User Connected:', socket.id);

  // =====================
  // USER ONLINE
  // =====================
  socket.on('userOnline', (userData) => {

    onlineUsers[userData.id] = {
        userId: userData.id,
        socketId: socket.id,
        username: userData.username
    };

    console.log('Online Users:', onlineUsers);

    io.emit(
        'onlineUsers',
        Object.values(onlineUsers)
    );
});

  // =====================
  // JOIN ROOM
  // =====================
  socket.on('joinRoom', (roomId) => {

    socket.join(roomId);

    console.log(
      `Joined Room: ${roomId}`
    );

  });

  // =====================
  // TYPING
  // =====================
  socket.on('typing', (roomId) => {

    socket.to(roomId).emit(
      'userTyping'
    );

  });

  socket.on('stopTyping', (roomId) => {

    socket.to(roomId).emit(
      'userStoppedTyping'
    );

  });

  // =====================
  // ROOM MESSAGE
  // =====================
  socket.on(
    'sendMessage',
    async (data) => {

      try {

        let savedMessage =
          await Message.create({
            room: data.roomId,
            sender: data.senderId,
            content: data.message,
            type: 'room'
          });

        savedMessage =
          await savedMessage.populate(
            'sender',
            'username'
          );

        io.to(data.roomId).emit(
          'receiveMessage',
          savedMessage
        );

      } catch (error) {

        console.error(error);

      }

    }
  );

  // =====================
// PRIVATE MESSAGE
// =====================
socket.on(
  'privateMessage',
  async (data) => {

    try {

      console.log(
        'PRIVATE MESSAGE:',
        data
      );

      // Save ONLY ONCE
      let savedMessage =
        await Message.create({
          sender: data.senderId,
          receiver: data.receiverId,
          content: data.message,
          type: 'private'
        });

      savedMessage =
        await savedMessage.populate(
          'sender',
          'username'
        );

      const receiver =
        onlineUsers[
          data.receiverId
        ];

      // Send to receiver if online
      if (receiver) {

        io.to(
          receiver.socketId
        ).emit(
          'receivePrivateMessage',
          savedMessage
        );

        console.log(
          'Delivered to:',
          receiver.username
        );

      }

    } catch (error) {

      console.error(error);

    }

  }
);

  // =====================
  // DISCONNECT
  // =====================
  socket.on(
    'disconnect',
    () => {

      console.log(
        'User Disconnected:',
        socket.id
      );

      for (
        const userId
        in onlineUsers
      ) {

        if (
          onlineUsers[userId]
            .socketId ===
          socket.id
        ) {

          delete onlineUsers[
            userId
          ];

          break;

        }

      }

      io.emit(
        'onlineUsers',
        Object.values(
          onlineUsers
        )
      );

    }
  );

});

const PORT =
  process.env.PORT || 5000;

server.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});
