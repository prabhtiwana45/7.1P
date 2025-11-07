import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import './Navbar.css';

function Navbar() {
  const [user, setUser] = useState(null);

  // Watch authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe(); // cleanup listener
  }, []);

  return (
    <nav className="navbar">
      <Link to={user ? "/home" : "/"} className="navbar-logo">
        DEV@Deakin
      </Link>
      <ul className="navbar-links">
        {user ? (
          <li>
            <span className="navbar-email">Welcome, {user.email}</span>
          </li>
        ) : (
          <>
            <li>
              <Link to="/" className="navbar-link">Login</Link>
            </li>
            <li>
              <Link to="/register" className="navbar-link">Register</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
