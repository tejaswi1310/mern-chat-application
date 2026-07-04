import React, {
  useEffect,
  useState,
  useRef
} from 'react';

import {
  useParams
} from 'react-router-dom';

import socket from '../socket';
import API from '../services/api';

function PrivateChat() {

  const { userId } = useParams();

  const [message, setMessage] =
    useState('');

  const [messages, setMessages] =
    useState([]);

  const [selectedUser,
    setSelectedUser] =
    useState(null);

  const messagesEndRef =
    useRef(null);

  const currentUser =
    JSON.parse(
      localStorage.getItem('user')
    );

  // Auto Scroll
  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });

  }, [messages]);

  // Load User + Messages
  useEffect(() => {

    const fetchUser = async () => {

      try {

        const res =
          await API.get('/users');

        const user =
          res.data.find(
            u => u._id === userId
          );

        setSelectedUser(user);

      } catch (error) {

        console.error(error);

      }

    };

    const loadMessages = async () => {

      try {

        const res =
          await API.get(
            `/private-messages/${currentUser.id}/${userId}`
          );

        setMessages(res.data);

      } catch (error) {

        console.error(error);

      }

    };

    fetchUser();
    loadMessages();

    if (currentUser) {

      socket.emit(
        'userOnline',
        {
          id: currentUser.id,
          username:
            currentUser.username
        }
      );

    }

    socket.on(
      'receivePrivateMessage',
      (data) => {

        console.log(
          'RECEIVED:',
          data
        );

        setMessages(prev => [
  ...prev,
  {
    senderId: currentUser.id,
    receiverId: userId,
    content: message,
    createdAt: new Date()
  }
]);

}
    );

    return () => {

      socket.off(
        'receivePrivateMessage'
      );

    };

  }, [userId, currentUser, message]);

  // Send Message
  const sendMessage = () => {

    if (!message.trim())
      return;

    const data = {

      senderId:
        currentUser.id,

      receiverId:
        userId,

      message

    };

    console.log(
      'Sending:',
      data
    );

    socket.emit(
      'privateMessage',
      data
    );

    setMessages(prev => [
      ...prev,
      data
    ]);

    setMessage('');

  };

  return (

    <div className="chat-content">

      <h2>
        Chat with{' '}
        {selectedUser?.username}
      </h2>

      <div className="message-box">

        {messages.map(
          (msg, index) => (

            <div
              key={index}
              className={
                (
                  msg.senderId === currentUser.id ||
                  msg.sender === currentUser.id
                )
                  ? 'my-message'
                  : 'message'
              }
            >

              <div>
  <>
  <div>
    {msg.content || msg.message}
  </div>

  <small
    style={{
      color: '#999',
      fontSize: '12px'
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
</>

  <div
    style={{
      fontSize: '12px',
      opacity: 0.7,
      marginTop: '4px'
    }}
  >
    {
      msg.createdAt
        ? new Date(
            msg.createdAt
          ).toLocaleTimeString()
        : ''
    }
  </div>
</div>

            </div>

          )
        )}

        <div ref={messagesEndRef} />

      </div>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginTop: '10px'
        }}
      >

        <input
          className="auth-input"
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          placeholder="Type message..."
          onKeyDown={(e) => {

  if (e.key === 'Enter') {

    sendMessage();

  }

}}
        />

        <button
          className="primary-btn"
          onClick={sendMessage}
        >
          Send
        </button>

      </div>

    </div>

  );

}

export default PrivateChat;