import React, { useState } from 'react';
import './BirthdayCake.css';

const BirthdayCake = ({ onCut }) => {
  const [isCut, setIsCut] = useState(false);

  const handleCutCake = () => {
    setIsCut(true);
    // Call onCut prop after the animation plays
    setTimeout(() => {
      if (onCut) onCut();
    }, 1500); // 1.5 second delay
  };

  return (
    <div className={`birthday-cake-overlay ${isCut ? 'fade-out' : ''}`}>
      <div className={`cake-container ${isCut ? 'cut' : ''}`}>
        <h2 className="happy-birthday-text">Happy Happyyy Birthday, Wifeyyyyyyyyyyyyy!</h2>
        
        {/* Your New Cake HTML Structure */}
        <div className="cake">
          <div className="plate"></div>
          <div className="layer layer-bottom"></div>
          <div className="layer layer-middle"></div>
          <div className="layer layer-top"></div>
          <div className="icing"></div>
          <div className="drip drip1"></div>
          <div className="drip drip2"></div>
          <div className="drip drip3"></div>
          <div className="candle">
            <div className="flame"></div>
          </div>
        </div>
        {/* End of Your Cake HTML */}

        {!isCut && (
          <button className="cut-cake-button" onClick={handleCutCake}>
            Cut the Cake ( lil bit funny he)
          </button>
        )}
      </div>
    </div>
  );
};

export default BirthdayCake;