import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Playlist from './components/Playlist';
import History from './components/History';
import LikedSongs from './components/LikedSongs';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/playlist" element={<Playlist />} />
            <Route path="/history" element={<History />} />
            <Route path="/liked" element={<LikedSongs />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;