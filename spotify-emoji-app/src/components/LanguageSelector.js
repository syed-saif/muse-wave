import React from 'react';

const LanguageSelector = ({ selectedLanguage, onLanguageChange }) => {
  const languages = [
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' }
  ];

  return (
    <div className="language-selector">
      <div className="language-tabs">
        {languages.map((language) => (
          <button
            key={language.code}
            className={`language-tab ${selectedLanguage === language.code ? 'active' : ''}`}
            onClick={() => onLanguageChange(language.code)}
          >
            <span className="language-flag">{language.flag}</span>
            <span className="language-name">{language.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;