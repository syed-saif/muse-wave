import React from 'react';

const SongDisplay = ({ song, loading, error }) => {
  if (loading) {
    return (
      <div className="song-display loading">
        <p>Finding your perfect song... 🎵</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="song-display error">
        <p>Oops! {error}</p>
      </div>
    );
  }

  if (!song) {
    return null;
  }

  return (
    <div className="song-display">
      <div className="song-info">
        {song.album.images[0] && (
          <img
            src={song.album.images[0].url}
            alt={`${song.album.name} cover`}
            className="album-cover"
          />
        )}
        <div className="song-details">
          <h3 className="song-title">{song.name}</h3>
          <p className="artist-name">
            by {song.artists.map(artist => artist.name).join(', ')}
          </p>
          <p className="album-name">from "{song.album.name}"</p>
        </div>
      </div>
    </div>
  );
};

export default SongDisplay;