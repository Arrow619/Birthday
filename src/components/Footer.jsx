import React from 'react';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-wave"></div>
      <div className="footer-hearts">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="footer-heart"
            style={{
              '--delay': `${i * 0.2}s`,
              '--duration': `${2 + Math.random() * 2}s`,
              left: `${Math.random() * 100}%`
            }}
          >
            💖
          </span>
        ))}
      </div>
      {/* CUSTOMIZE: Your name */}
      <p className="footer-text">Made with &hearts; by Arrow</p>
      <div className="footer-sparkles">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="footer-sparkle"
            style={{
              '--delay': `${i * 0.4}s`,
              left: `${10 + Math.random() * 80}%`,
              animationDuration: `${1.5 + Math.random() * 1}s`
            }}
          >
            ✨
          </span>
        ))}
      </div>
    </footer>
  );
};

export default Footer;