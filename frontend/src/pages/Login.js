import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(
        '/auth/login',
        {
          email,
          password
        }
      );

      localStorage.setItem(
        'token',
        res.data.token
      );

      localStorage.setItem(
        'user',
        JSON.stringify(
          res.data.user
        )
      );

      alert(
        'Login Successful'
      );

      window.location.href =
        '/rooms';

    } catch (error) {

      console.error(error);

      alert(
        'Invalid Email or Password'
      );

    }

  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>Welcome Back 👋</h2>

        <p>
          Login to continue chatting
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="auth-input"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="auth-input"
          />

          <button
            type="submit"
            className="primary-btn auth-btn"
          >
            Login
          </button>

        </form>

        <p className="auth-footer">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;