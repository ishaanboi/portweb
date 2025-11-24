import React, { useState, useEffect } from 'react';
import { Code2, Terminal, Cpu } from 'lucide-react';

const HeroSection = ({ data }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = ['Developer', 'Engineer', 'AI Enthusiast', 'Problem Solver'];

  useEffect(() => {
    let timeout;
    const currentWord = words[currentWordIndex];

    if (displayText.length < currentWord.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setDisplayText('');
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentWordIndex]);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content fade-in">
          <div className="hero-icons">
            <Code2 className="float-icon" size={40} />
            <Terminal className="float-icon" size={40} />
            <Cpu className="float-icon" size={40} />
          </div>

          <div className="hero-greeting">
            <span className="greeting-bracket">&gt;&gt;</span>
            Hello World
          </div>

          <h1 className="hero-title">
            <span className="name-label">const developer = </span>
            <br />
            <span className="glitch-text neon-text" data-text={data.name}>
              {data.name}
            </span>
          </h1>

          <div className="hero-subtitle">
            <span className="role-prefix">// </span>
            <span className="typed-text">{displayText}</span>
            <span className="typing-cursor"></span>
          </div>

          <p className="hero-tagline">{data.tagline}</p>

          <div className="hero-buttons">
            <button onClick={scrollToContact} className="cyber-button primary">
              <span>Get In Touch</span>
            </button>
            <a 
              href={`https://github.com/${data.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-button secondary"
            >
              <span>View GitHub</span>
            </a>
          </div>

          <div className="hero-scroll-indicator">
            <span>Scroll Down</span>
            <div className="scroll-line"></div>
          </div>
        </div>

        <div className="hero-background">
          <div className="cyber-cube cube-1"></div>
          <div className="cyber-cube cube-2"></div>
          <div className="cyber-cube cube-3"></div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 100px 40px 60px;
          overflow: hidden;
        }

        .hero-container {
          max-width: 1400px;
          width: 100%;
          position: relative;
        }

        .hero-content {
          max-width: 800px;
          position: relative;
          z-index: 10;
        }

        .hero-icons {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
        }

        .float-icon {
          color: #00f0ff;
          animation: floatIcon 3s ease-in-out infinite;
        }

        .float-icon:nth-child(2) {
          animation-delay: 0.5s;
          color: #ff006e;
        }

        .float-icon:nth-child(3) {
          animation-delay: 1s;
          color: #39ff14;
        }

        @keyframes floatIcon {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        .hero-greeting {
          font-family: 'Space Mono', monospace;
          font-size: 18px;
          color: #39ff14;
          margin-bottom: 20px;
          text-shadow: 0 0 10px #39ff14;
        }

        .greeting-bracket {
          color: #00f0ff;
          margin-right: 10px;
        }

        .hero-title {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(40px, 8vw, 80px);
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 30px;
        }

        .name-label {
          font-size: clamp(20px, 4vw, 32px);
          color: #ffffff;
          opacity: 0.7;
          font-weight: 400;
          font-family: 'Space Mono', monospace;
        }

        .glitch-text {
          display: inline-block;
          color: #00f0ff;
        }

        .hero-subtitle {
          font-family: 'Rajdhani', sans-serif;
          font-size: clamp(24px, 5vw, 36px);
          font-weight: 600;
          color: #ff006e;
          margin-bottom: 20px;
          min-height: 50px;
        }

        .role-prefix {
          color: #666;
          margin-right: 10px;
        }

        .typed-text {
          color: #ff006e;
          text-shadow: 0 0 10px #ff006e;
        }

        .hero-tagline {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          color: #ffffff;
          opacity: 0.8;
          margin-bottom: 40px;
          line-height: 1.6;
          max-width: 600px;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          margin-bottom: 60px;
          flex-wrap: wrap;
        }

        .cyber-button {
          position: relative;
          padding: 14px 36px;
          background: transparent;
          font-family: 'Orbitron', sans-serif;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
          overflow: hidden;
          text-decoration: none;
          display: inline-block;
        }

        .cyber-button.primary {
          border: 2px solid #00f0ff;
          color: #00f0ff;
        }

        .cyber-button.secondary {
          border: 2px solid #ff006e;
          color: #ff006e;
        }

        .cyber-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          transition: left 0.5s ease;
        }

        .cyber-button.primary::before {
          background: linear-gradient(90deg, transparent, #00f0ff, transparent);
        }

        .cyber-button.secondary::before {
          background: linear-gradient(90deg, transparent, #ff006e, transparent);
        }

        .cyber-button:hover::before {
          left: 100%;
        }

        .cyber-button.primary:hover {
          background: rgba(0, 240, 255, 0.1);
          box-shadow: 0 0 20px #00f0ff;
          transform: translateY(-2px);
        }

        .cyber-button.secondary:hover {
          background: rgba(255, 0, 110, 0.1);
          box-shadow: 0 0 20px #ff006e;
          transform: translateY(-2px);
        }

        .hero-scroll-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: #00f0ff;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .scroll-line {
          width: 2px;
          height: 40px;
          background: linear-gradient(to bottom, #00f0ff, transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }

        .hero-background {
          position: absolute;
          top: 0;
          right: 0;
          width: 50%;
          height: 100%;
          pointer-events: none;
        }

        .cyber-cube {
          position: absolute;
          width: 200px;
          height: 200px;
          border: 2px solid;
          animation: rotateCube 20s linear infinite;
        }

        .cyber-cube.cube-1 {
          top: 10%;
          right: 10%;
          border-color: rgba(0, 240, 255, 0.2);
          animation-duration: 25s;
        }

        .cyber-cube.cube-2 {
          top: 50%;
          right: 5%;
          border-color: rgba(255, 0, 110, 0.2);
          animation-duration: 30s;
          animation-direction: reverse;
        }

        .cyber-cube.cube-3 {
          bottom: 10%;
          right: 15%;
          border-color: rgba(57, 255, 20, 0.2);
          animation-duration: 35s;
        }

        @keyframes rotateCube {
          from {
            transform: rotate(0deg) scale(1);
          }
          50% {
            transform: rotate(180deg) scale(1.2);
          }
          to {
            transform: rotate(360deg) scale(1);
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 80px 20px 40px;
          }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }

          .cyber-button {
            width: 100%;
            text-align: center;
          }

          .hero-background {
            width: 100%;
            opacity: 0.3;
          }

          .cyber-cube {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
