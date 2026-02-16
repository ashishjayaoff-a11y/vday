import React, { useState, useEffect } from 'react';
import './Collage.css';

interface CollageProps {
  onComplete: () => void;
}

function Collage({ onComplete }: CollageProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [collageStarted, setCollageStarted] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const photos = [
    '/photo_2026-02-09_18-39-36.jpg',
    '/photo_2026-02-09_18-39-44.jpg',
    '/photo_2026-02-09_18-39-49.jpg',
    '/photo_2026-02-09_18-39-53.jpg',
    '/photo_2026-02-09_18-39-57.jpg',
    '/photo_2026-02-09_18-40-00.jpg',
  ];

  const handleStartCollage = () => {
    setCollageStarted(true);

    // Small delay to ensure state update completes
    setTimeout(() => {
      if (audioRef.current) {
        // Reset and play
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 1;
        
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log('Audio playing successfully');
            })
            .catch((err) => {
              console.error('Audio play failed:', err.message);
              alert('Audio playback failed. Please check your browser settings.');
            });
        }
      }
    }, 100);
  };

  useEffect(() => {
    if (!collageStarted) return;

    // Show each photo with timing
    const photoTimer = setInterval(() => {
      setCurrentPhotoIndex((prev) => {
        if (prev < photos.length - 1) {
          return prev + 1;
        } else {
          clearInterval(photoTimer);
          setShowButton(true);
          return prev;
        }
      });
    }, 2000); // Each photo appears every 2 seconds

    return () => clearInterval(photoTimer);
  }, [collageStarted, photos.length]);

  if (!collageStarted) {
    return (
      <div className="collage-container">
        <button className="collage-start-button" onClick={handleStartCollage}>
          Click Me ✨
        </button>
      </div>
    );
  }

  return (
    <div className="collage-container">
      <audio 
        ref={audioRef} 
        src="/bg.mp3" 
        loop 
        preload="auto"
        crossOrigin="anonymous"
      />
      
      <div className="photos-container">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Carousel ${index}`}
            className={`collage-photo ${index <= currentPhotoIndex ? 'visible' : ''}`}
          />
        ))}
      </div>

      {showButton && (
        <button className="collage-button" onClick={onComplete}>
          So my dear fantasy, there's been sth I have been meaning to ask you... 🙈
        </button>
      )}
    </div>
  );
}

export default Collage;
