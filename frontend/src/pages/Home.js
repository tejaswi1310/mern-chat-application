import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Real-Time Chat Application</h1>

      <div style={{ marginTop: '30px' }}>
        <Link to="/login">
          <button style={{ marginRight: '10px' }}>
            Login
          </button>
        </Link>

        <Link to="/register">
          <button>
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;