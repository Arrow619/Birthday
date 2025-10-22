import React, { useState } from 'react';

const LoveNote = () => {
  const [showFullMessage, setShowFullMessage] = useState(false);

  return (
    <section className="love-note-card">
      <div className="love-note-glow"></div>
      <div className="corner-decorations">
        <span className="corner-heart top-left">💕</span>
        <span className="corner-heart top-right">💕</span>
        <span className="corner-heart bottom-left">💕</span>
        <span className="corner-heart bottom-right">💕</span>
      </div>

      <p className="message">
        {!showFullMessage ? (
          <>
            "Just a small reminder of how incredibly special you are to me.
            Every moment with you is my favorite memory. Thank you for
            being with me, my babyyyy. I love you and will always love you till my last fucking breath
            . Happy Birthday ( not Brithday ), my Love ! 💖"
            <br /><br />
            <button
              className="read-more-btn"
              onClick={() => setShowFullMessage(true)}
            >
              Read More 💖
            </button>
          </>
        ) : (
          <>
            "Just a small reminder of how incredibly special you are to me.
            Every moment with you is my favorite memory. Thank you for
            being with me, my babyyyy. I love you and will always love you till my last fucking breath
            . Happy Birthday ( not Brithday ), my Love ! 💖"
            <br /><br />
            <span className="full-message">
              I still can't believe I got you — the most perfect, most beautiful, most amazing girl ever. I never imagined I'd be this lucky. You're not just my present, you're my future, my forever babyyy.
              <br /><br />
              I'm so madly in love with you. All I want is to spend the rest of my life loving you, annoying you, taking care of you, and making you laugh every single day. There's no one else I'd ever choose, You are just in my mind forever.
              <br /><br />
              You're my today, my tomorrow, and my foreverr. 💗🥰💞
              <br /><br />
              Happy Birthday again, my love. Here's to many more birthdays together. I can't wait to create more beautiful memories with you. This year 2025 is without a doubt my best year ever, and its just the beginning because I have you by my side forever.
              <br /><br />
              And yes once again thank you for coming in my life, and making it so so so so so so so so so so so so so so so so so so so so so much better than before. I love youuuu moreeeeeeeeeeeeee than you even can thinkkkkkkkkkkk.
            </span>
          </>
        )}
      </p>

      <div className="floating-elements">
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="floating-element"
            style={{
              '--delay': `${i * 0.8}s`,
              '--duration': `${4 + Math.random() * 3}s`,
              left: `${Math.random() * 100}%`,
              fontSize: `${0.8 + Math.random() * 0.8}rem`
            }}
          >
            {['💖', '✨', '💫', '🌟', '💕', '💗'][i]}
          </span>
        ))}
      </div>
    </section>
  );
};

export default LoveNote;