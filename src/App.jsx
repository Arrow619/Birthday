import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Gallery from './components/Gallery';
import LoveNote from './components/LoveNote';
import Footer from './components/Footer';
import FloatingAnimation from './components/FloatingAnimation';
import BirthdayCake from './components/BirthdayCake';
import './App.css';

function App() {
  // New state to handle the "Click to Start" screen
  const [isStarted, setIsStarted] = useState(false); 
  
  const [showSplash, setShowSplash] = useState(true);
  const [showCake, setShowCake] = useState(false);

  // Refs to control the audio elements
  const AudioRef = useRef(null);
  const mainAudioRef = useRef(null);

  // This effect runs when the user clicks "Start"
  useEffect(() => {
    if (!isStarted) return; // Do nothing until the user clicks

    // User has clicked, play the floating music
    AudioRef.current.play().catch(e => console.warn("Floating audio failed to play:", e));

    // Start the timer to hide the splash screen
    const timer = setTimeout(() => {
      setShowSplash(false);
      setShowCake(true);
    }, 6000); // 6 seconds

    return () => clearTimeout(timer);
  }, [isStarted]); // Only re-run when isStarted changes


  if (!isStarted) {
    return (
      <div className="start-overlay" onClick={() => setIsStarted(true)}>
        <h1 className="start-title">Click to Start, Bdayy gurlllll</h1>
        <p className="start-subtitle">(Hope you like it!! ❤️)</p>
      </div>
    );
  }

  // This is your main app, shown after the user clicks
  return (
    <>
      {showSplash && <FloatingAnimation />}
      
      {showCake && (
        <BirthdayCake 
          onCut={() => {
            setShowCake(false);
            // Stop the birthday song when cake is cut
            if (AudioRef.current) {
              AudioRef.current.pause();
              AudioRef.current.currentTime = 0; // Rewind
            }

             if (mainAudioRef.current) {
              mainAudioRef.current.currentTime = 0;
              mainAudioRef.current.play().catch(e => console.warn("Perfect.mp3 failed:", e));
            }
          }} 
        />
      )} 

      <div className={`main-content ${showSplash || showCake ? 'hidden' : 'visible'}`}>
        <Header />
        <main>
          <LoveNote />
          <Gallery />
        </main>
        <Footer />
      </div>

      {/* --- AUDIO ELEMENTS --- */}
      {/* These are hidden but controlled by our code */}
      <audio 
        ref={AudioRef} 
        src="/audio/birthday.mp3" 
        loop 
      />
      <audio 
        ref={mainAudioRef} 
        src="/audio/Perfect.mp3" 
        loop 
      />
    </>
  );
}

export default App;