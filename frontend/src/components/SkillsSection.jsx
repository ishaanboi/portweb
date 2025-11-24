import React from 'react';
import { Code, Database, Brain, Wrench } from 'lucide-react';

const SkillsSection = ({ skills }) => {
  const skillCategories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: <Code size={28} />,
      color: '#00f0ff',
      skills: skills.languages
    },
    {
      id: 'webTech',
      title: 'Web Technologies',
      icon: <Database size={28} />,
      color: '#ff006e',
      skills: skills.webTech
    },
    {
      id: 'aiML',
      title: 'AI/ML',
      icon: <Brain size={28} />,
      color: '#39ff14',
      skills: skills.aiML
    },
    {
      id: 'tools',
      title: 'Tools & Others',
      icon: <Wrench size={28} />,
      color: '#ffff00',
      skills: skills.tools
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="title-bracket">&lt;</span>
            Skills & Expertise
            <span className="title-bracket">/&gt;</span>
          </h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Technologies I work with</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div 
              key={category.id} 
              className="skill-category fade-in cyber-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="category-header">
                <div className="category-icon" style={{ color: category.color }}>
                  {category.icon}
                </div>
                <h3 className="category-title">{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-container">
                      <div 
                        className="skill-bar"
                        style={{ 
                          width: `${skill.level}%`,
                          backgroundColor: category.color,
                          boxShadow: `0 0 10px ${category.color}`
                        }}
                      >
                        <div className="skill-bar-glow"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .skills-section {
          min-height: 100vh;
          padding: 100px 40px;
          position: relative;
          background: linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%);
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-header {
          margin-bottom: 60px;
          text-align: center;
        }

        .section-title {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(32px, 6vw, 48px);
          font-weight: 700;
          color: #00f0ff;
          text-shadow: 0 0 20px #00f0ff;
          margin-bottom: 20px;
        }

        .title-bracket {
          color: #ff006e;
          margin: 0 10px;
        }

        .title-underline {
          width: 100px;
          height: 3px;
          background: linear-gradient(90deg, #00f0ff, #ff006e);
          margin: 0 auto 20px;
          box-shadow: 0 0 10px #00f0ff;
        }

        .section-subtitle {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          color: #ffffff;
          opacity: 0.7;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }

        .skill-category {
          padding: 30px;
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .category-icon {
          text-shadow: 0 0 15px currentColor;
        }

        .category-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: #ffffff;
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .skill-item {
          transition: transform 0.3s ease;
        }

        .skill-item:hover {
          transform: translateX(5px);
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .skill-name {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
        }

        .skill-level {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #00f0ff;
          font-weight: 600;
        }

        .skill-bar-container {
          width: 100%;
          height: 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          position: relative;
        }

        .skill-bar {
          height: 100%;
          position: relative;
          transition: width 1s ease-out;
          animation: fillBar 1.5s ease-out;
        }

        @keyframes fillBar {
          from {
            width: 0;
          }
        }

        .skill-bar-glow {
          position: absolute;
          top: 0;
          right: 0;
          width: 20px;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5));
          animation: shimmer 2s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% {
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          .skills-section {
            padding: 80px 20px;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .skill-category {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;
