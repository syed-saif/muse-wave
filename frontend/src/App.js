import React, { useState, useEffect } from 'react';
import './App.css';
import LanguageSelector from './components/LanguageSelector';
import EmojiInput from './components/EmojiInput';
import SongGrid from './components/SongGrid';
import { getGenreFromEmoji } from './services/emojiMapping';
import { searchTracksByGenre, getRandomTracks, initializeSpotifyAPI } from './services/spotifyAPI';
import { convertPromptToGenre } from './services/openaiAPI';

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

  const handleTextSubmit = async (textPrompt) => {
    if (!apiInitialized) {
      setError('Spotify API not initialized. Please wait and try again.');
      return;
    }

    setLoading(true);
    setError(null);
    setSongs([]);

    try {
      console.log('🤖 Converting text prompt to genre:', textPrompt);

      // Convert text prompt to genre using OpenAI
      const genre = await convertPromptToGenre(textPrompt);

      if (!genre) {
        setError('Could not understand your prompt. Try being more specific!');
        setLoading(false);
        return;
      }

      console.log('🎯 Generated genre from text:', genre);

      // Search for tracks in that genre with language preference
      const tracks = await searchTracksByGenre(genre, selectedLanguage);

      if (!tracks || tracks.length === 0) {
        setError('No songs found for that description. Try a different prompt!');
        setLoading(false);
        return;
      }

      // Get 10 random tracks
      const randomTracks = getRandomTracks(tracks, 10);
      setSongs(randomTracks);

    } catch (err) {
      setError('Failed to process your request. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎵 MuseWave 🎵</h1>
        <p>Discover music based on your mood!</p>
      </header>

      <main className="App-main">
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onLanguageChange={handleLanguageChange}
        />
        <EmojiInput
          onEmojiSubmit={handleEmojiSubmit}
          onTextSubmit={handleTextSubmit}
        />
        <SongGrid songs={songs} loading={loading} error={error} />
      </main>
    </div>
  );
}

export default App;
