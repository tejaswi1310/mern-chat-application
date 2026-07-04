import React,
{
  useEffect,
  useState
}
from 'react';

import API
from '../services/api';
import {
  Link
} from 'react-router-dom';
function Users() {

  const [users,
  setUsers]
  = useState([]);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers =
  async () => {

    const res =
      await API.get('/users');

    setUsers(res.data);

  };

  return (

    <div
      className="page-container"
    >

      <h2>
        Start Private Chat
      </h2>

      {users.map(user => (

        <div
  className="card"
>

  <Link
    to={`/private/${user._id}`}
  >

    <h3>
      💬 {user.username}
    </h3>

  </Link>

</div>

      ))}

    </div>

  );

}

export default Users;