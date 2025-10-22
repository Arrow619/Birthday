import React from 'react';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-hearts">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="floating-heart"
            style={{
              '--delay': `${i * 0.5}s`,
              '--duration': `${3 + Math.random() * 2}s`,
              left: `${10 + Math.random() * 80}%`,
              fontSize: `${1 + Math.random() * 1.5}rem`
            }}
          >
            💖
          </span>
        ))}
      </div>
      {/* CUSTOMIZE: Her name */}
      <h1 className="header-title">For My Dearest RIYAAAAAA</h1>
      <p className="header-subtitle">A little something I made for you</p>
      <div className="header-sparkles">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={`sparkle-${i}`}
            className="sparkle"
            style={{
              '--delay': `${i * 0.3}s`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          >
            ✨
          </span>
        ))}
      </div>
    </header>
  );
};

export default Header;