import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';

const EmojiInput = ({ onEmojiSubmit, onTextSubmit }) => {
  const [inputMode, setInputMode] = useState('emoji'); // 'emoji' or 'text'
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [textPrompt, setTextPrompt] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputMode === 'emoji' && selectedEmoji) {
      onEmojiSubmit(selectedEmoji);
    } else if (inputMode === 'text' && textPrompt.trim()) {
      onTextSubmit(textPrompt.trim());
    }
  };

  const onEmojiClick = (emojiObject) => {
    setSelectedEmoji(emojiObject.emoji);
    setShowPicker(false);
  };

  const togglePicker = () => {
    setShowPicker(!showPicker);
  };

  const switchMode = (mode) => {
    setInputMode(mode);
    setShowPicker(false);
    // Clear inputs when switching modes
    if (mode === 'emoji') {
      setTextPrompt('');
    } else {
      setSelectedEmoji('');
    }
  };

  return (
    <div className="emoji-input">
      <div className="input-mode-toggle">
        <button
          type="button"
          className={`mode-btn ${inputMode === 'emoji' ? 'active' : ''}`}
          onClick={() => switchMode('emoji')}
        >
          🎯 Emoji
        </button>
        <button
          type="button"
          className={`mode-btn ${inputMode === 'text' ? 'active' : ''}`}
          onClick={() => switchMode('text')}
        >
          ✍️ Text
        </button>
      </div>

      <h2>
        {inputMode === 'emoji'
          ? 'Pick an emoji to discover music 🎵'
          : 'Describe your mood to find music 🎶'
        }
      </h2>

      <form onSubmit={handleSubmit}>
        {inputMode === 'emoji' ? (
          <div className="emoji-picker-container">
            <div className="emoji-display" onClick={togglePicker}>
              {selectedEmoji ? (
                <span className="selected-emoji">{selectedEmoji}</span>
              ) : (
                <span className="placeholder-text">Choose an emoji</span>
              )}
              <span className="picker-arrow">▼</span>
            </div>

            {showPicker && (
              <div className="emoji-picker-wrapper">
                <EmojiPicker
                  onEmojiClick={onEmojiClick}
                  autoFocusSearch={false}
                  theme="light"
                  height={350}
                  width="100%"
                  searchDisabled={false}
                  skinTonesDisabled={true}
                  previewConfig={{ showPreview: false }}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="text-input-container">
            <textarea
              value={textPrompt}
              onChange={(e) => setTextPrompt(e.target.value)}
              placeholder="Describe your mood, activity, or what you want to feel... e.g., 'relaxing after work', 'pumped up for gym', 'nostalgic summer vibes'"
              className="text-prompt-input"
              rows={3}
              maxLength={200}
            />
            <div className="char-count">
              {textPrompt.length}/200
            </div>
          </div>
        )}

        <button
          type="submit"
          className="submit-btn"
          disabled={
            inputMode === 'emoji' ? !selectedEmoji : !textPrompt.trim()
          }
        >
          Find Playlist
        </button>
      </form>
    </div>
  );
};

export default EmojiInput;