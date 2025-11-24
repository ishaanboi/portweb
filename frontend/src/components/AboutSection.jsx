import React from 'react';
import { User, GraduationCap, Award } from 'lucide-react';

const AboutSection = ({ data, education, certifications }) => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="title-bracket">&lt;</span>
            About Me
            <span className="title-bracket">/&gt;</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-content">
          <div className="about-main fade-in">
            <div className="about-text-card cyber-card">
              <div className="card-header">
                <User size={32} className="card-icon" />
                <h3 className="card-title">Who I Am</h3>
              </div>
              <p className="about-bio">{data.bio}</p>
              <div className="about-details">
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{data.location}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{data.email}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">GitHub:</span>
                  <a 
                    href={`https://github.com/${data.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-link"
                  >
                    @{data.github}
                  </a>
                </div>
                <div className="detail-item">
                  <span className="detail-label">LinkedIn:</span>
                  <a 
                    href={`https://linkedin.com/in/${data.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-link"
                  >
                    @{data.linkedin}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="about-education fade-in">
            <div className="education-card cyber-card">
              <div className="card-header">
                <GraduationCap size={32} className="card-icon" />
                <h3 className="card-title">Education</h3>
              </div>
              {education.map((edu) => (
                <div key={edu.id} className="education-item">
                  <h4 className="education-degree">{edu.degree}</h4>
                  <p className="education-institution">{edu.institution}</p>
                  <div className="education-meta">
                    <span className="education-duration">{edu.duration}</span>
                    <span className="education-status">{edu.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-certifications fade-in">
            <div className="certifications-card cyber-card">
              <div className="card-header">
                <Award size={32} className="card-icon" />
                <h3 className="card-title">Certifications</h3>
              </div>
              <div className="certifications-list">
                {certifications.map((cert) => (
                  <div key={cert.id} className="certification-item">
                    <div className="cert-bullet"></div>
                    <div className="cert-content">
                      <h4 className="cert-name">{cert.name}</h4>
                      <p className="cert-issuer">{cert.issuer} - {cert.platform}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          min-height: 100vh;
          padding: 100px 40px;
          position: relative;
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
          margin: 0 auto;
          box-shadow: 0 0 10px #00f0ff;
        }

        .about-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(0, 240, 255, 0.3);
        }

        .card-icon {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
        }

        .card-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 24px;
          font-weight: 600;
          color: #ffffff;
        }

        .about-text-card,
        .education-card,
        .certifications-card {
          padding: 30px;
          height: 100%;
        }

        .about-bio {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px;
          line-height: 1.8;
          color: #ffffff;
          opacity: 0.9;
          margin-bottom: 30px;
        }

        .about-details {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 10px;
          background: rgba(0, 240, 255, 0.05);
          border-left: 3px solid #00f0ff;
          transition: all 0.3s ease;
        }

        .detail-item:hover {
          background: rgba(0, 240, 255, 0.1);
          padding-left: 15px;
        }

        .detail-label {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #00f0ff;
          font-weight: 600;
          min-width: 80px;
        }

        .detail-value {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          color: #ffffff;
        }

        .detail-link {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          color: #ff006e;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .detail-link:hover {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
        }

        .education-item {
          margin-bottom: 20px;
        }

        .education-degree {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .education-institution {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px;
          color: #00f0ff;
          margin-bottom: 10px;
        }

        .education-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .education-duration {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #ff006e;
        }

        .education-status {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #39ff14;
          background: rgba(57, 255, 20, 0.1);
          padding: 4px 12px;
          border: 1px solid #39ff14;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .certifications-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .certification-item {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          padding: 15px;
          background: rgba(255, 0, 110, 0.05);
          border: 1px solid rgba(255, 0, 110, 0.2);
          transition: all 0.3s ease;
        }

        .certification-item:hover {
          background: rgba(255, 0, 110, 0.1);
          border-color: rgba(255, 0, 110, 0.4);
          transform: translateX(5px);
        }

        .cert-bullet {
          width: 8px;
          height: 8px;
          background: #ff006e;
          border-radius: 50%;
          margin-top: 8px;
          box-shadow: 0 0 10px #ff006e;
          flex-shrink: 0;
        }

        .cert-content {
          flex: 1;
        }

        .cert-name {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 5px;
          line-height: 1.4;
        }

        .cert-issuer {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: #ff006e;
          opacity: 0.8;
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 80px 20px;
          }

          .about-content {
            grid-template-columns: 1fr;
          }

          .about-text-card,
          .education-card,
          .certifications-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
