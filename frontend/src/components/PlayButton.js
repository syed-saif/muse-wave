import React from 'react';

const PlayButton = ({ song }) => {
  if (!song) {
    return null;
  }

  const handlePlayOnSpotify = () => {
    if (song.external_urls && song.external_urls.spotify) {
      window.open(song.external_urls.spotify, '_blank');
    }
  };

  return (
    <div className="play-button-container">
      <button
        onClick={handlePlayOnSpotify}
        className="play-spotify-btn"
        disabled={!song.external_urls?.spotify}
      >
        ▶️ Play on Spotify
      </button>
    </div>
  );
};

export default PlayButton;