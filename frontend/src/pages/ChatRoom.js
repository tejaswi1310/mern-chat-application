import React, {
  useState,
  useEffect,
  useRef
} from 'react';

import { useParams } from 'react-router-dom';
import socket from '../socket';
import API from '../services/api';

function ChatRoom() {

  const { roomId } = useParams();

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const messagesEndRef = useRef(null);
  const currentUser = JSON.parse(
  localStorage.getItem('user')
);

  useEffect(() => {

    const user = JSON.parse(
      localStorage.getItem('user')
    );

    if (!user) {

      alert('Please login first');

      window.location.href = '/login';

      return;

    }

    socket.emit(
  'userOnline',
  {
    id: user.id,
    username: user.username
  }
);

    const fetchMessages = async () => {

      try {

        const res =
          await API.get(
            `/messages/${roomId}`
          );

        setMessages(res.data);

      } catch (error) {

        console.error(error);

      }

    };

    fetchMessages();

    socket.emit(
      'joinRoom',
      roomId
    );

    socket.on(
      'receiveMessage',
      (data) => {

        setMessages((prev) => [
          ...prev,
          data
        ]);

      }
    );

    socket.on(
      'userTyping',
      () => setTyping(true)
    );

    socket.on(
      'userStoppedTyping',
      () => setTyping(false)
    );

    socket.on(
      'onlineUsers',
      (users) => {
        setOnlineUsers(users);
      }
    );

    return () => {

      socket.off('receiveMessage');
      socket.off('userTyping');
      socket.off('userStoppedTyping');
      socket.off('onlineUsers');

    };

  }, [roomId]);

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });

  }, [messages]);

  const sendMessage = () => {

  if (!message.trim()) return;

  const data = {
    roomId,
    message,
    senderId: currentUser.id
  };

  socket.emit(
    'sendMessage',
    data
  );

  socket.emit(
    'stopTyping',
    roomId
  );

  setMessage('');

};

  return (

    <div className="chat-layout">

      {/* Sidebar */}

      <div className="sidebar">

        <h2>Online Users</h2>

        <div className="card">

          {onlineUsers.map((user) => (

  <p key={user.socketId}>

    <span className="online-dot"></span>

    {user.username}

  </p>

))}

        </div>

      </div>

      {/* Chat Area */}

      <div className="chat-content">

        <h2>Chat Room</h2>

        <div className="message-box">

          {messages.map((msg, index) => (

            <div
  key={index}
  style={{
    marginBottom: '10px'
  }}
>

  <strong>
  {msg.sender?.username ||
   currentUser?.username ||
   'Unknown'}
</strong>

  <p>
    {msg.content || msg.message}
  </p>

  <small
    style={{
      color: 'gray'
    }}
  >
    {
      msg.createdAt
        ? new Date(
            msg.createdAt
          ).toLocaleTimeString()
        : ''
    }
  </small>

</div>

          ))}

          <div ref={messagesEndRef}></div>

        </div>

        {typing && (

          <p
            style={{
              color: '#4ade80',
              marginTop: '10px'
            }}
          >
            Someone is typing...
          </p>

        )}

        <div
          style={{
            marginTop: '15px',
            display: 'flex',
            gap: '10px'
          }}
        >

          <input
            type="text"
            value={message}
            onChange={(e) => {

              setMessage(
                e.target.value
              );

              if (e.target.value) {

                socket.emit(
                  'typing',
                  roomId
                );

              } else {

                socket.emit(
                  'stopTyping',
                  roomId
                );

              }

            }}
            placeholder="Type a message..."
            className="auth-input"
            onKeyDown={(e) => {

  if (e.key === 'Enter') {

    sendMessage();

  }

}}
          />

          <button
            onClick={sendMessage}
            className="primary-btn"
          >
            Send
          </button>

        </div>

      </div>

    </div>

  );

}

export default ChatRoom;