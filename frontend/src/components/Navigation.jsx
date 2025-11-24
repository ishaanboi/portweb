import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`cyber-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-brand">
            <span className="brand-text" data-text="<IP/>">
              &lt;IP/&gt;
            </span>
          </div>

          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul className="nav-links desktop-nav">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  <span className="link-bracket">[</span>
                  {item.label}
                  <span className="link-bracket">]</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                <span className="link-bracket">&gt;&gt;</span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        .cyber-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 20px 0;
          background: transparent;
          transition: all 0.3s ease;
        }

        .cyber-nav.scrolled {
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 240, 255, 0.3);
          padding: 15px 0;
          box-shadow: 0 5px 30px rgba(0, 240, 255, 0.1);
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand {
          font-family: 'Orbitron', sans-serif;
          font-size: 24px;
          font-weight: 800;
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff, 0 0 20px #00f0ff;
          position: relative;
        }

        .brand-text::before {
          content: attr(data-text);
          position: absolute;
          left: 2px;
          text-shadow: -2px 0 #ff006e;
          animation: glitchBrand 3s infinite;
        }

        @keyframes glitchBrand {
          0%, 90%, 100% {
            opacity: 0;
          }
          92%, 98% {
            opacity: 1;
          }
        }

        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: 2px solid #00f0ff;
          color: #00f0ff;
          padding: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .mobile-menu-toggle:hover {
          background: rgba(0, 240, 255, 0.1);
          box-shadow: 0 0 10px #00f0ff;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          background: transparent;
          border: none;
          color: #ffffff;
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          padding: 8px 16px;
          position: relative;
          transition: all 0.3s ease;
        }

        .link-bracket {
          opacity: 0;
          transition: opacity 0.3s ease;
          color: #00f0ff;
        }

        .nav-link:hover .link-bracket,
        .nav-link.active .link-bracket {
          opacity: 1;
        }

        .nav-link:hover {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
        }

        .nav-link.active {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #00f0ff;
          box-shadow: 0 0 10px #00f0ff;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          max-width: 300px;
          height: 100vh;
          background: rgba(10, 10, 10, 0.98);
          backdrop-filter: blur(20px);
          border-left: 2px solid #00f0ff;
          z-index: 999;
          transition: right 0.3s ease;
          padding-top: 80px;
        }

        .mobile-menu.open {
          right: 0;
          box-shadow: -10px 0 50px rgba(0, 240, 255, 0.3);
        }

        .mobile-nav-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .mobile-nav-link {
          display: block;
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(0, 240, 255, 0.1);
          color: #ffffff;
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          padding: 20px 30px;
          text-align: left;
          transition: all 0.3s ease;
        }

        .link-bracket {
          margin-right: 10px;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          background: rgba(0, 240, 255, 0.1);
          color: #00f0ff;
          padding-left: 40px;
          text-shadow: 0 0 10px #00f0ff;
          border-left: 3px solid #00f0ff;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }

          .mobile-menu-toggle {
            display: block;
          }

          .nav-container {
            padding: 0 20px;
          }

          .nav-brand {
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
};

export default Navigation;
