import React from "react";

function ThemeToggle({ theme, toggleTheme }) {
  // Experiment 3: Now acts as the global theme switcher
  return (
    <div className="theme-toggle-container">
      <button 
        onClick={toggleTheme}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'transparent',
          border: '1px solid var(--card-border)',
          color: 'var(--text-color)',
          padding: '8px 12px'
        }}
      >
        <span>{theme === 'light' ? '🌙' : '☀️'}</span>
        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      </button>
    </div>
  );
}

export default ThemeToggle;
