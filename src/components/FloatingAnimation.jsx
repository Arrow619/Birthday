import React from 'react';
import './FloatingAnimation.css';

// List of shapes to float
const SHAPES = ['❤️', '🎈', '💖', '✨', '💕', '🎉'];

const FloatingAnimation = () => {
  // Create an array of 25 shapes to animate
  const shapes = Array.from({ length: 25 }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 5 + 8}s`, // 8s to 13s
      animationDelay: `${Math.random() * 5}s`,     // 0s to 5s delay
      fontSize: `${Math.random() * 1.5 + 1}rem`    // 1rem to 2.5rem
    };
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    
    return (
      <span key={i} className="float-shape" style={style}>
        {shape}
      </span>
    );
  });

  return <div className="floating-container">{shapes}</div>;
};

export default FloatingAnimation;