import './App.css';
import { BrowserRouter, Routes, Route }
from 'react-router-dom';
import Users
from './pages/Users';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Rooms from './pages/Rooms';
import ChatRoom from './pages/ChatRoom';
import PrivateChat
from './pages/PrivateChat';
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/rooms"
          element={<Rooms />}
        />

        <Route
          path="/room/:roomId"
          element={<ChatRoom />}
        />
        <Route
  path="/users"
  element={<Users />}
/>
<Route
  path="/private/:userId"
  element={<PrivateChat />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;