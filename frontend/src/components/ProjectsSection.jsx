import React, { useState } from 'react';
import { Folder, ExternalLink, Github } from 'lucide-react';

const ProjectsSection = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="title-bracket">&lt;</span>
            Featured Projects
            <span className="title-bracket">/&gt;</span>
          </h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Some of my recent work</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card fade-in cyber-card"
              style={{ animationDelay: `${index * 0.15}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-header">
                <div className="project-icon">
                  <Folder size={32} />
                </div>
                <div className="project-year">{project.year}</div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-type">{project.type}</p>
              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.technologies.slice(0, 4).map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="tech-tag">+{project.technologies.length - 4}</span>
                )}
              </div>

              <div className="project-footer">
                <button className="project-link">
                  View Details
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="project-modal" onClick={() => setSelectedProject(null)}>
          <div className="modal-content cyber-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>
              ×
            </button>
            
            <div className="modal-header">
              <h2 className="modal-title">{selectedProject.title}</h2>
              <span className="modal-year">{selectedProject.year}</span>
            </div>

            <p className="modal-type">{selectedProject.type}</p>
            <p className="modal-description">{selectedProject.description}</p>

            <div className="modal-section">
              <h3 className="modal-section-title">Key Highlights</h3>
              <ul className="highlights-list">
                {selectedProject.highlights.map((highlight, idx) => (
                  <li key={idx} className="highlight-item">
                    <span className="highlight-bullet">▹</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h3 className="modal-section-title">Technologies Used</h3>
              <div className="modal-tech-grid">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={idx} className="modal-tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .projects-section {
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
          margin: 0 auto 20px;
          box-shadow: 0 0 10px #00f0ff;
        }

        .section-subtitle {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          color: #ffffff;
          opacity: 0.7;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }

        .project-card {
          padding: 30px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .project-icon {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
        }

        .project-year {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #ff006e;
          background: rgba(255, 0, 110, 0.1);
          padding: 5px 12px;
          border: 1px solid #ff006e;
        }

        .project-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 10px;
          line-height: 1.3;
        }

        .project-type {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #39ff14;
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .project-description {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          line-height: 1.6;
          color: #ffffff;
          opacity: 0.8;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }

        .tech-tag {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #00f0ff;
          background: rgba(0, 240, 255, 0.1);
          padding: 5px 10px;
          border: 1px solid rgba(0, 240, 255, 0.3);
          transition: all 0.3s ease;
        }

        .tech-tag:hover {
          background: rgba(0, 240, 255, 0.2);
          border-color: #00f0ff;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
        }

        .project-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-link {
          display: flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: none;
          color: #ff006e;
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .project-link:hover {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
          transform: translateX(5px);
        }

        /* Modal Styles */
        .project-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .modal-content {
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          padding: 40px;
          position: relative;
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: transparent;
          border: 2px solid #ff006e;
          color: #ff006e;
          font-size: 32px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          line-height: 1;
        }

        .modal-close:hover {
          background: rgba(255, 0, 110, 0.2);
          box-shadow: 0 0 20px #ff006e;
          transform: rotate(90deg);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          gap: 20px;
        }

        .modal-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 28px;
          font-weight: 700;
          color: #00f0ff;
          text-shadow: 0 0 15px #00f0ff;
          line-height: 1.3;
        }

        .modal-year {
          font-family: 'Space Mono', monospace;
          font-size: 16px;
          color: #ff006e;
          background: rgba(255, 0, 110, 0.1);
          padding: 8px 16px;
          border: 1px solid #ff006e;
          white-space: nowrap;
        }

        .modal-type {
          font-family: 'Space Mono', monospace;
          font-size: 16px;
          color: #39ff14;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .modal-description {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px;
          line-height: 1.7;
          color: #ffffff;
          opacity: 0.9;
          margin-bottom: 30px;
        }

        .modal-section {
          margin-bottom: 30px;
        }

        .modal-section-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(0, 240, 255, 0.3);
        }

        .highlights-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .highlight-item {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          line-height: 1.6;
          color: #ffffff;
          opacity: 0.85;
          margin-bottom: 12px;
          padding-left: 20px;
          position: relative;
        }

        .highlight-bullet {
          position: absolute;
          left: 0;
          color: #00f0ff;
          font-size: 20px;
        }

        .modal-tech-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .modal-tech-tag {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: #00f0ff;
          background: rgba(0, 240, 255, 0.1);
          padding: 8px 14px;
          border: 1px solid rgba(0, 240, 255, 0.3);
          transition: all 0.3s ease;
        }

        .modal-tech-tag:hover {
          background: rgba(0, 240, 255, 0.2);
          border-color: #00f0ff;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
        }

        @media (max-width: 768px) {
          .projects-section {
            padding: 80px 20px;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .project-card {
            padding: 20px;
          }

          .modal-content {
            padding: 30px 20px;
          }

          .modal-title {
            font-size: 22px;
          }
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;
