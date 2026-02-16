import { useState, useEffect } from 'react';
import './App.css';
import RejectionPage from './RejectionPage';import Collage from './Collage';
function App() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesClicked, setYesClicked] = useState(false);
  const [noClicked, setNoClicked] = useState(false);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [confetti, setConfetti] = useState<{id: number, left: number, top: number}[]>([]);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [collageComplete, setCollageComplete] = useState(false);

  // Calculate days, hours, minutes, and seconds until celebration (Feb 13, 1 PM)
  useEffect(() => {
    const calculateTimeLeft = () => {
      const today = new Date();
      const celebrationTime = new Date(2026, 1, 13, 13, 0, 0); // Feb 13, 2026 at 1:00 PM
      const difference = celebrationTime.getTime() - today.getTime();
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 3600 * 24));
        const hours = Math.floor((difference % (1000 * 3600 * 24)) / (1000 * 3600));
        const minutes = Math.floor((difference % (1000 * 3600)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    
    // Calculate immediately
    calculateTimeLeft();
    
    // Update every second
    const timer = setInterval(calculateTimeLeft, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Confetti generator
  const generateConfetti = () => {
    const newConfetti = [];
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
      });
    }
    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), 3000);
  };

  const handleNoHover = () => {
    // Difficulty increases gradually with each hover
    const difficultyMultiplier = 1 + (noHoverCount * 0.05);
    const randomX = (Math.random() - 0.5) * 250 * difficultyMultiplier;
    const randomY = (Math.random() - 0.5) * 250 * difficultyMultiplier;
    setNoButtonPos({ x: randomX, y: randomY });
    setNoHoverCount(noHoverCount + 1);
  };

  const handleYesClick = () => {
    setYesClicked(true);
    generateConfetti();
  };

  const handleNoClick = () => {
    setNoClicked(true);
  };

  const handleTryAgain = () => {
    setYesClicked(false);
    setNoClicked(false);
    setNoButtonPos({ x: 0, y: 0 });
    setNoHoverCount(0);
  };

  // Show collage first if not complete
  if (!collageComplete) {
    return <Collage onComplete={() => setCollageComplete(true)} />;
  }

  if (yesClicked) {
    return (
      <div className="container celebration">
        <div className="celebration-content">
          <h1 className="celebration-text">🎉 YES! 🎉</h1>
          <p className="celebration-subtext">HEHEHE SEE YOU ON THE 13TH!</p>
          <img src="/celebration-image.jpg" alt="Us" className="celebration-image" />
          <div className="hearts">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="heart">❤️</span>
            ))}
          </div>
        </div>
        {confetti.map((c) => (
          <div
            key={c.id}
            className="confetti"
            style={{
              left: `${c.left}%`,
              top: `${c.top}%`,
            }}
          />
        ))}
      </div>
    );
  }

  if (noClicked) {
    return <RejectionPage onTryAgain={handleTryAgain} />;
  }

  return (
    <div className="container">
      <div className="card">
        <div className="question-section">
          <h1 className="main-question">Kannu Kutty will you be my Valentine?</h1>
          <div className="emoji-section">
            <span className="emoji">💝</span>
          </div>
        </div>

        <p className="subtext">
          I love you and would love to spend all my valentine's days with you... 💕
        </p>

        <div className="countdown-section">
          <p className="countdown-text">
            {timeLeft.days > 0 || timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0 ? 
              `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s until we celebrate! 💕` : 
              "It's celebration time! 💕"
            }
          </p>
        </div>

        <div className="buttons-container">
          <button className="btn btn-yes" onClick={handleYesClick}>
            YES! 💕
          </button>
          <button
            className="btn btn-no"
            onClick={handleNoClick}
            onMouseEnter={handleNoHover}
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            No (Dont even try) 😢
          </button>
        </div>

        {noHoverCount > 3 && (
          <p className="hint-text">
            Dont be a kalli and just click YESSS!
          </p>
        )}
      </div>

      <div className="floating-petals">
        {[...Array(15)].map((_, i) => (
          <span key={i} className={`petal petal-${i + 1}`}>
            🌹
          </span>
        ))}
      </div>
    </div>
  );
}

export default App;
