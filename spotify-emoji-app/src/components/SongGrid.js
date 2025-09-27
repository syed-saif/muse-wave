import React from 'react';

const SongCard = ({ song, index }) => {
  const handlePlayOnSpotify = () => {
    if (song.external_urls && song.external_urls.spotify) {
      window.open(song.external_urls.spotify, '_blank');
    }
  };

  return (
    <div className="song-card" style={{ '--index': index }}>
      <div className="song-card-inner">
        <div className="album-cover-container">
          {song.album.images[0] && (
            <img
              src={song.album.images[0].url}
              alt={`${song.album.name} cover`}
              className="album-cover-grid"
            />
          )}
          <div className="play-overlay" onClick={handlePlayOnSpotify}>
            <div className="play-icon">▶️</div>
          </div>
        </div>
        <div className="song-info-grid">
          <h4 className="song-title-grid">{song.name}</h4>
          <p className="artist-name-grid">
            {song.artists.map(artist => artist.name).join(', ')}
          </p>
        </div>
      </div>
    </div>
  );
};

const SongGrid = ({ songs, loading, error }) => {
  if (loading) {
    return (
      <div className="song-grid-container">
        <div className="loading-grid">
          <div className="loading-emoji">🎵</div>
          <p>Curating your perfect playlist...</p>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="song-grid-container">
        <div className="error-grid">
          <div className="error-emoji">😅</div>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!songs || songs.length === 0) {
    return null;
  }

  return (
    <div className="song-grid-container">
      <div className="grid-header">
        <h2>Your Mood Playlist 🎶</h2>
        <p>Found {songs.length} vibes for you!</p>
      </div>
      <div className="songs-grid">
        {songs.map((song, index) => (
          <SongCard key={song.id} song={song} index={index} />
        ))}
      </div>
    </div>
  );
};

export default SongGrid;