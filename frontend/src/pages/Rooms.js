import React, {
  useEffect,
  useState
} from 'react';

import API from '../services/api';
import { Link } from 'react-router-dom';
import socket from '../socket';

function Rooms() {

  const [rooms, setRooms] = useState([]);
  const [users, setUsers] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const [roomName, setRoomName] = useState('');
  const [description, setDescription] = useState('');

  const currentUser = JSON.parse(
    localStorage.getItem('user')
  );

  useEffect(() => {

    if (!currentUser) {

      alert('Please login first');

      window.location.href = '/login';

      return;

    }

    socket.emit(
      'userOnline',
      {
        id: currentUser.id,
        username: currentUser.username
      }
    );

    fetchRooms();
    fetchUsers();

  }, [currentUser]);

  useEffect(() => {

    socket.on(
      'onlineUsers',
      (users) => {

        setOnlineUsers(users);

      }
    );

    return () => {

      socket.off('onlineUsers');

    };

  }, []);

  const fetchRooms = async () => {

    try {

      const res =
        await API.get('/rooms');

      setRooms(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const fetchUsers = async () => {

    try {

      const res =
        await API.get('/users');

      setUsers(res.data);

    } catch (error) {

      console.error(error);

    }

  };

  const createRoom = async () => {

    if (!roomName.trim()) {

      alert('Enter room name');

      return;

    }

    try {

      await API.post(
        '/rooms',
        {
          name: roomName,
          description
        }
      );

      setRoomName('');
      setDescription('');

      fetchRooms();

    } catch (error) {

      console.error(error);

      alert(
        'Failed to create room'
      );

    }

  };

  const logout = () => {

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    window.location.href = '/';

  };

  return (

    <div className="rooms-container">

      <div className="sidebar">

        <h2>💬 Chat App</h2>

        <button
          onClick={logout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>
      

      <div className="rooms-content">

        <div className="card">

          <h2>Create New Room</h2>

          <input
            type="text"
            placeholder="Room Name"
            value={roomName}
            onChange={(e) =>
              setRoomName(
                e.target.value
              )
            }
            className="auth-input"
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            className="auth-input"
          />

          <button
            onClick={createRoom}
            className="primary-btn"
          >
            Create Room
          </button>

        </div>

        <h2>Available Rooms</h2>

        <div className="rooms-grid">

          {rooms.map((room) => (

            <div
              key={room._id}
              className="room-card"
            >

              <h3>
                {room.name}
              </h3>

              <p>
                {room.description}
              </p>

              <small>
                Created by{' '}
                {
                  room.createdBy
                    ?.username
                }
              </small>

              <br />
              <br />

              <Link
                to={`/room/${room._id}`}
              >

                <button
                  className="primary-btn"
                >
                  Join Room
                </button>

              </Link>

            </div>

          ))}

        </div>

        <h2
          style={{
            marginTop: '40px'
          }}
        >
          Users
        </h2>

        <div className="rooms-grid">

          {users
            .filter(
              user =>
                user._id !==
                currentUser.id
            )
            .map((user) => {

              const isOnline =
                onlineUsers.some(
                  onlineUser =>
                    onlineUser.userId ===
                    user._id
                );

              return (

                <div
                  key={user._id}
                  className="room-card"
                >

                  <h3>
                    {isOnline
                      ? '🟢 '
                      : '⚪ '}
                    {user.username}
                  </h3>

                  <p>
                    {user.email}
                  </p>

                  <Link
                    to={`/private/${user._id}`}
                  >

                    <button
                      className="primary-btn"
                    >
                      Private Chat
                    </button>

                  </Link>

                </div>

              );

            })}

        </div>

      </div>

    </div>

  );

}

export default Rooms;