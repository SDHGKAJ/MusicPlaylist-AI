import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';
import { FaHome, FaHistory, FaHeart, FaList } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h1>Music PB</h1>
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/"><FaHome /> Home</Link>
        </li>
        <li>
          <Link to="/playlist"><FaList /> Playlists</Link>
        </li>
        <li>
          <Link to="/history"><FaHistory /> History</Link>
        </li>
        <li>
          <Link to="/liked"><FaHeart /> Liked Songs</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;