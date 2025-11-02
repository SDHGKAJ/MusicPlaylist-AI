import React from 'react';
import '../styles/SongCard.css';
import { FaPlay, FaHeart } from 'react-icons/fa';

function SongCard({ song, onPlay }) {
  const handleLike = async () => {
    try {
      await axios.post(`http://localhost:5000/api/songs/${song._id}/like`);
    } catch (error) {
      console.error('Error liking song:', error);
    }
  };

  return (
    <div className="song-card">
      <img src={song.coverArt} alt={song.title} className="song-cover" />
      <div className="song-info">
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
      </div>
      <div className="song-controls">
        <button onClick={onPlay} className="play-btn">
          <FaPlay />
        </button>
        <button onClick={handleLike} className="like-btn">
          <FaHeart className={song.isLiked ? 'liked' : ''} />
        </button>
      </div>
    </div>
  );
}

export default SongCard;