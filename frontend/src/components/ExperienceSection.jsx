import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceSection = ({ experience }) => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="title-bracket">&lt;</span>
            Experience
            <span className="title-bracket">/&gt;</span>
          </h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">My professional journey</p>
        </div>

        <div className="timeline">
          {experience.map((exp, index) => (
            <div 
              key={exp.id} 
              className="timeline-item fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="timeline-marker">
                <div className="marker-outer">
                  <div className="marker-inner"></div>
                </div>
              </div>

              <div className="timeline-content cyber-card">
                <div className="exp-header">
                  <div className="exp-title-section">
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">
                      <Briefcase size={18} />
                      {exp.company}
                    </h4>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-type">{exp.type}</span>
                    <span className="exp-duration">
                      <Calendar size={16} />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <div className="exp-responsibilities">
                  <h5 className="responsibilities-title">Key Responsibilities:</h5>
                  <ul className="responsibilities-list">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="responsibility-item">
                        <span className="resp-bullet">▹</span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-technologies">
                  <h5 className="tech-title">Technologies:</h5>
                  <div className="tech-tags">
                    {exp.technologies.map((tech, idx) => (
                      <span key={idx} className="exp-tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience-section {
          min-height: 100vh;
          padding: 100px 40px;
          position: relative;
          background: linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 50%, #0a0a0a 100%);
        }

        .section-container {
          max-width: 1000px;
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

        .timeline {
          position: relative;
          padding-left: 40px;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 11px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, #00f0ff, #ff006e, #39ff14);
          box-shadow: 0 0 10px #00f0ff;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 50px;
        }

        .timeline-marker {
          position: absolute;
          left: -40px;
          top: 0;
        }

        .marker-outer {
          width: 24px;
          height: 24px;
          background: #0a0a0a;
          border: 3px solid #00f0ff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px #00f0ff;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 20px #00f0ff;
          }
          50% {
            box-shadow: 0 0 30px #00f0ff, 0 0 40px #00f0ff;
          }
        }

        .marker-inner {
          width: 10px;
          height: 10px;
          background: #00f0ff;
          border-radius: 50%;
          box-shadow: 0 0 10px #00f0ff;
        }

        .timeline-content {
          padding: 30px;
        }

        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 25px;
          gap: 20px;
          flex-wrap: wrap;
        }

        .exp-title-section {
          flex: 1;
        }

        .exp-role {
          font-family: 'Orbitron', sans-serif;
          font-size: 24px;
          font-weight: 600;
          color: #00f0ff;
          text-shadow: 0 0 15px #00f0ff;
          margin-bottom: 10px;
        }

        .exp-company {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .exp-meta {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: flex-end;
        }

        .exp-type {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #39ff14;
          background: rgba(57, 255, 20, 0.1);
          padding: 5px 12px;
          border: 1px solid #39ff14;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .exp-duration {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #ff006e;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .exp-responsibilities {
          margin-bottom: 25px;
        }

        .responsibilities-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(0, 240, 255, 0.2);
        }

        .responsibilities-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .responsibility-item {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          line-height: 1.7;
          color: #ffffff;
          opacity: 0.85;
          margin-bottom: 12px;
          padding-left: 20px;
          position: relative;
        }

        .resp-bullet {
          position: absolute;
          left: 0;
          color: #00f0ff;
          font-size: 20px;
        }

        .exp-technologies {
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .tech-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 12px;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .exp-tech-tag {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #ff006e;
          background: rgba(255, 0, 110, 0.1);
          padding: 6px 12px;
          border: 1px solid rgba(255, 0, 110, 0.3);
          transition: all 0.3s ease;
        }

        .exp-tech-tag:hover {
          background: rgba(255, 0, 110, 0.2);
          border-color: #ff006e;
          box-shadow: 0 0 10px rgba(255, 0, 110, 0.3);
        }

        @media (max-width: 768px) {
          .experience-section {
            padding: 80px 20px;
          }

          .timeline {
            padding-left: 30px;
          }

          .timeline-marker {
            left: -35px;
          }

          .timeline-content {
            padding: 20px;
          }

          .exp-header {
            flex-direction: column;
          }

          .exp-meta {
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;
