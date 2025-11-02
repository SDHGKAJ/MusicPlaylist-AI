import React, { useState, useEffect } from 'react';
import '../styles/Home.css';
import SongCard from './SongCard';
import axios from 'axios';

function Home() {
  const [songs, setSongs] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // Fetch songs from backend
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/songs');
      setSongs(response.data);
    } catch (error) {
      console.error('Error fetching songs:', error);
    }
  };

  const handleSongPlay = async (songId) => {
    try {
      // Log song play to history
      await axios.post('http://localhost:5000/api/history', { songId });
      
      // Get recommendations based on the song
      const response = await axios.get(`http://localhost:5000/api/recommendations/${songId}`);
      setRecommendations(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="home">
      <section className="songs-section">
        <h2>All Songs</h2>
        <div className="songs-grid">
          {songs.map(song => (
            <SongCard
              key={song._id}
              song={song}
              onPlay={() => handleSongPlay(song._id)}
            />
          ))}
        </div>
      </section>

      {recommendations.length > 0 && (
        <section className="recommendations-section">
          <h2>Recommended Songs</h2>
          <div className="songs-grid">
            {recommendations.map(song => (
              <SongCard
                key={song._id}
                song={song}
                onPlay={() => handleSongPlay(song._id)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;