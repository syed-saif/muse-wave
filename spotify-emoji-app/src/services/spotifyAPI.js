// Spotify credentials from environment variables
const SPOTIFY_CLIENT_ID = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.REACT_APP_SPOTIFY_CLIENT_SECRET;

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
const SPOTIFY_ACCOUNTS_BASE = 'https://accounts.spotify.com';

// Token management
let spotifyToken = null;
let tokenExpiryTime = null;

// Language to market mapping for Spotify API
const languageToMarket = {
  'en': 'US', // English - US market
  'hi': 'IN', // Hindi - India market
  'ta': 'IN'  // Tamil - India market
};

// Language-specific search terms
const languageSearchTerms = {
  'en': '',
  'hi': 'bollywood hindi',
  'ta': 'tamil'
};

// Get access token using Client Credentials flow
const getAccessToken = async () => {
  try {
    const response = await fetch(`${SPOTIFY_ACCOUNTS_BASE}/api/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)}`
      },
      body: 'grant_type=client_credentials'
    });

    if (!response.ok) {
      throw new Error(`Token request failed: ${response.status}`);
    }

    const data = await response.json();

    // Store token and expiry time
    spotifyToken = data.access_token;
    tokenExpiryTime = Date.now() + (data.expires_in * 1000) - 60000; // Refresh 1 minute early

    console.log('🎵 New Spotify token obtained, expires in', data.expires_in, 'seconds');

    return spotifyToken;
  } catch (error) {
    console.error('Failed to get Spotify token:', error);
    throw error;
  }
};

// Check if token is valid and refresh if needed
const ensureValidToken = async () => {
  if (!spotifyToken || !tokenExpiryTime || Date.now() >= tokenExpiryTime) {
    console.log('🎵 Token expired or missing, fetching new token...');
    await getAccessToken();
  }
  return spotifyToken;
};

// Initialize token on first load
let tokenInitialized = false;
const initializeToken = async () => {
  if (!tokenInitialized) {
    await getAccessToken();
    tokenInitialized = true;
  }
};

export const searchTracksByGenre = async (genre, language = 'en') => {
  try {
    // Ensure we have a valid token
    const token = await ensureValidToken();

    // Build search query with language-specific terms
    const languageTerm = languageSearchTerms[language];
    let searchQuery = languageTerm
      ? `genre:${encodeURIComponent(genre)} ${languageTerm}`
      : `genre:${encodeURIComponent(genre)}`;

    // Get market for the language
    const market = languageToMarket[language] || 'US';

    console.log('🎯 Search query:', searchQuery, 'Market:', market);

    const response = await fetch(
      `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(searchQuery)}&type=track&limit=50&market=${market}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      // Check if it's a token error
      if (response.status === 401) {
        console.log('🎵 Token invalid, refreshing and retrying...');
        // Force refresh token
        spotifyToken = null;
        const newToken = await ensureValidToken();

        // Retry the request
        const retryResponse = await fetch(
          `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(searchQuery)}&type=track&limit=50&market=${market}`,
          {
            headers: {
              'Authorization': `Bearer ${newToken}`,
              'Content-Type': 'application/json',
            },
          }
        );

        if (!retryResponse.ok) {
          throw new Error(`HTTP error after retry! status: ${retryResponse.status}`);
        }

        const retryData = await retryResponse.json();
        return retryData.tracks.items;
      }

      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // If no results and it's Tamil, try fallback search
    if (language === 'ta' && (!data.tracks.items || data.tracks.items.length === 0)) {
      console.log('🎯 No Tamil results with genre, trying fallback search...');

      // Try just "tamil" without genre
      const fallbackQuery = 'tamil';
      const fallbackResponse = await fetch(
        `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(fallbackQuery)}&type=track&limit=50&market=${market}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (fallbackResponse.ok) {
        const fallbackData = await fallbackResponse.json();
        console.log('🎯 Fallback Tamil search returned:', fallbackData.tracks.items.length, 'tracks');
        return fallbackData.tracks.items;
      }
    }

    return data.tracks.items;
  } catch (error) {
    console.error('Error fetching tracks:', error);
    throw error;
  }
};

export const getRandomTrack = (tracks) => {
  if (!tracks || tracks.length === 0) return null;
  return tracks[Math.floor(Math.random() * tracks.length)];
};

export const getRandomTracks = (tracks, count = 10) => {
  if (!tracks || tracks.length === 0) return [];

  // Shuffle array and take first 'count' items
  const shuffled = [...tracks].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Export initialization function for app startup
export const initializeSpotifyAPI = async () => {
  try {
    await initializeToken();
    console.log('🎵 Spotify API initialized successfully');
    return true;
  } catch (error) {
    console.error('🎵 Failed to initialize Spotify API:', error);
    return false;
  }
};