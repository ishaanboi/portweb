import React, { useState, useEffect, useRef, useCallback } from 'react';

const EndlessRunner = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    const dinoRef = useRef(null);
    const cactusRef = useRef(null);
    const requestRef = useRef();
    const scoreIntervalRef = useRef();

    const jump = useCallback(() => {
        if (dinoRef.current && !dinoRef.current.classList.contains('jump')) {
            dinoRef.current.classList.add('jump');
            setTimeout(() => {
                if (dinoRef.current) {
                    dinoRef.current.classList.remove('jump');
                }
            }, 500);
        }
    }, []);

    const handleKeyDown = useCallback((event) => {
        if ((event.code === 'Space' || event.code === 'ArrowUp') && isPlaying && !gameOver) {
            event.preventDefault();
            jump();
        } else if ((event.code === 'Space' || event.code === 'Enter') && (!isPlaying || gameOver)) {
            event.preventDefault();
            startGame();
        }
    }, [isPlaying, gameOver, jump]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setScore(0);

        // Reset animations
        if (cactusRef.current) {
            cactusRef.current.style.animation = 'none';
            // Trigger reflow
            void cactusRef.current.offsetWidth;
            cactusRef.current.style.animation = 'block 2s infinite linear';
        }
    };

    const checkCollision = useCallback(() => {
        if (!isPlaying || gameOver) return;

        const dinoTop = parseInt(window.getComputedStyle(dinoRef.current).getPropertyValue('top'));
        const cactusLeft = parseInt(window.getComputedStyle(cactusRef.current).getPropertyValue('left'));

        // Collision detection logic
        // Dino is roughly 40px wide, 40px high. Base top is 160px (200px container - 40px dino)
        // Jump goes up to ~110px top (50px jump height)
        // Cactus is 20px wide, 40px high.

        // If cactus is within the dino's horizontal area (0-40px roughly)
        // AND dino is not high enough (top > 160px - cactus height?)

        // Let's refine:
        // Cactus moves from right (580px) to left (-20px).
        // Dino is at left: 50px.

        if (cactusLeft < 90 && cactusLeft > 50 && dinoTop >= 140) {
            setGameOver(true);
            setIsPlaying(false);
            if (score > highScore) {
                setHighScore(score);
            }
            if (cactusRef.current) {
                cactusRef.current.style.animation = 'none';
            }
        }
    }, [isPlaying, gameOver, score, highScore]);

    useEffect(() => {
        if (isPlaying && !gameOver) {
            const loop = () => {
                checkCollision();
                requestRef.current = requestAnimationFrame(loop);
            };
            requestRef.current = requestAnimationFrame(loop);

            scoreIntervalRef.current = setInterval(() => {
                setScore(prev => prev + 1);
            }, 100);
        } else {
            cancelAnimationFrame(requestRef.current);
            clearInterval(scoreIntervalRef.current);
        }

        return () => {
            cancelAnimationFrame(requestRef.current);
            clearInterval(scoreIntervalRef.current);
        };
    }, [isPlaying, gameOver, checkCollision]);

    return (
        <div className="game-container">
            <div className="game-header">
                <span className="score">SCORE: {score.toString().padStart(5, '0')}</span>
                <span className="high-score">HI: {highScore.toString().padStart(5, '0')}</span>
            </div>

            <div className="game-area">
                <div ref={dinoRef} className="dino"></div>
                <div ref={cactusRef} className={`cactus ${isPlaying ? 'animate' : ''}`}></div>
                <div className="ground"></div>
            </div>

            {(!isPlaying || gameOver) && (
                <div className="game-overlay" onClick={startGame}>
                    <div className="overlay-content">
                        <h3>{gameOver ? 'GAME OVER' : 'CYBER RUNNER'}</h3>
                        <p>{gameOver ? 'Press Space to Restart' : 'Press Space to Start'}</p>
                    </div>
                </div>
            )}

            <style jsx>{`
        .game-container {
          width: 100%;
          height: 300px;
          position: relative;
          background: rgba(0, 10, 20, 0.8);
          border: 2px solid #00f0ff;
          overflow: hidden;
          font-family: 'Space Mono', monospace;
          user-select: none;
        }

        .game-header {
          position: absolute;
          top: 10px;
          right: 10px;
          color: #00f0ff;
          font-size: 14px;
          z-index: 10;
          display: flex;
          gap: 20px;
        }

        .game-area {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .dino {
          width: 40px;
          height: 40px;
          background: #00f0ff;
          position: absolute;
          top: 160px; /* 200px (ground) - 40px (height) */
          left: 50px;
          box-shadow: 0 0 10px #00f0ff;
        }

        .dino.jump {
          animation: jump 0.5s linear;
        }

        .cactus {
          width: 20px;
          height: 40px;
          background: #ff006e;
          position: absolute;
          top: 160px;
          left: 600px; /* Start off screen */
          box-shadow: 0 0 10px #ff006e;
        }
        
        .cactus.animate {
           animation: block 1.5s infinite linear;
        }

        .ground {
          width: 100%;
          height: 2px;
          background: #00f0ff;
          position: absolute;
          top: 200px;
          box-shadow: 0 0 10px #00f0ff;
        }

        .game-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          z-index: 20;
        }

        .overlay-content {
          text-align: center;
          color: #fff;
        }

        .overlay-content h3 {
          font-family: 'Orbitron', sans-serif;
          font-size: 24px;
          color: #ff006e;
          margin-bottom: 10px;
          text-shadow: 0 0 5px #ff006e;
        }

        .overlay-content p {
          font-size: 14px;
          color: #00f0ff;
          animation: blink 1s infinite;
        }

        @keyframes jump {
          0% { top: 160px; }
          30% { top: 110px; }
          70% { top: 110px; }
          100% { top: 160px; }
        }

        @keyframes block {
          0% { left: 100%; }
          100% { left: -20px; }
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
        </div>
    );
};

export default EndlessRunner;
