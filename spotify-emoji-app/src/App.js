import React, { useState, useEffect } from 'react';
import './App.css';
import LanguageSelector from './components/LanguageSelector';
import EmojiInput from './components/EmojiInput';
import SongGrid from './components/SongGrid';
import { getGenreFromEmoji } from './services/emojiMapping';
import { searchTracksByGenre, getRandomTracks, initializeSpotifyAPI } from './services/spotifyAPI';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiInitialized, setApiInitialized] = useState(false);

  // Initialize Spotify API on app load
  useEffect(() => {
    const initAPI = async () => {
      const success = await initializeSpotifyAPI();
      setApiInitialized(success);
      if (!success) {
        setError('Failed to initialize Spotify API. Please check your credentials.');
      }
    };

    initAPI();
  }, []);

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    // Clear songs when language changes
    setSongs([]);
    setError(null);
  };

  const handleEmojiSubmit = async (emoji) => {
    if (!apiInitialized) {
      setError('Spotify API not initialized. Please wait and try again.');
      return;
    }

    setLoading(true);
    setError(null);
    setSongs([]);

    try {
      // Get genre from emoji with language preference
      const genre = getGenreFromEmoji(emoji, selectedLanguage);

      if (!genre) {
        setError('Emoji not recognized. Try a different one!');
        setLoading(false);
        return;
      }

      // Search for tracks in that genre with language preference
      const tracks = await searchTracksByGenre(genre, selectedLanguage);

      if (!tracks || tracks.length === 0) {
        setError('No songs found for this mood. Try another emoji!');
        setLoading(false);
        return;
      }

      // Get 10 random tracks
      const randomTracks = getRandomTracks(tracks, 10);
      setSongs(randomTracks);

    } catch (err) {
      setError('Failed to fetch songs. Please check your Spotify token.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎵 Emoji Music 🎵</h1>
        <p>Discover music based on your mood!</p>
      </header>

      <main className="App-main">
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onLanguageChange={handleLanguageChange}
        />
        <EmojiInput onEmojiSubmit={handleEmojiSubmit} />
        <SongGrid songs={songs} loading={loading} error={error} />
      </main>
    </div>
  );
}

export default App;
