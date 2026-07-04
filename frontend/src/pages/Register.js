import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function Register() {

  const [username, setUsername] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        '/auth/register',
        {
          username,
          email,
          password
        }
      );

      alert(
        'Registration Successful'
      );

      window.location.href =
        '/login';

    } catch (error) {

      console.error(error);

      alert(
        'Registration Failed'
      );

    }

  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>Create Account 🚀</h2>

        <p>
          Join the chat community
        </p>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(
                e.target.value
              )
            }
            className="auth-input"
          />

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
            Register
          </button>

        </form>

        <p className="auth-footer">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;