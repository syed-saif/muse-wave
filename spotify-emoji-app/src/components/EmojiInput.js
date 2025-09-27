import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';

const EmojiInput = ({ onEmojiSubmit }) => {
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedEmoji) {
      onEmojiSubmit(selectedEmoji);
    }
  };

  const onEmojiClick = (emojiObject) => {
    setSelectedEmoji(emojiObject.emoji);
    setShowPicker(false);
  };

  const togglePicker = () => {
    setShowPicker(!showPicker);
  };

  return (
    <div className="emoji-input">
      <h2>Pick an emoji to discover music 🎵</h2>
      <form onSubmit={handleSubmit}>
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

        <button
          type="submit"
          className="submit-btn"
          disabled={!selectedEmoji}
        >
          Find Playlist
        </button>
      </form>
    </div>
  );
};

export default EmojiInput;