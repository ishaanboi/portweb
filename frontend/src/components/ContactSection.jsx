import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactSection = ({ data }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Simulate form submission (frontend only)
    setTimeout(() => {
      // Mock validation
      if (!formData.name || !formData.email || !formData.message) {
        setStatus({
          type: 'error',
          message: 'Please fill in all required fields'
        });
        setIsSubmitting(false);
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setStatus({
          type: 'error',
          message: 'Please enter a valid email address'
        });
        setIsSubmitting(false);
        return;
      }

      // Mock success
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);

      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus({ type: '', message: '' });
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header fade-in">
          <h2 className="section-title">
            <span className="title-bracket">&lt;</span>
            Get In Touch
            <span className="title-bracket">/&gt;</span>
          </h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Let's build something amazing together</p>
        </div>

        <div className="contact-content">
          <div className="contact-info fade-in">
            <div className="info-card cyber-card">
              <h3 className="info-title">Contact Information</h3>
              <p className="info-description">
                Feel free to reach out through any of these channels. I'm always open to discussing new projects, creative ideas, or opportunities.
              </p>

              <div className="contact-links">
                <a href={`mailto:${data.email}`} className="contact-link">
                  <Mail size={24} />
                  <div className="link-content">
                    <span className="link-label">Email</span>
                    <span className="link-value">{data.email}</span>
                  </div>
                </a>

                <a href={`tel:${data.phone}`} className="contact-link">
                  <Phone size={24} />
                  <div className="link-content">
                    <span className="link-label">Phone</span>
                    <span className="link-value">{data.phone}</span>
                  </div>
                </a>

                <a
                  href={`https://github.com/${data.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <Github size={24} />
                  <div className="link-content">
                    <span className="link-label">GitHub</span>
                    <span className="link-value">@{data.github}</span>
                  </div>
                </a>

                <a
                  href={`https://linkedin.com/in/${data.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <Linkedin size={24} />
                  <div className="link-content">
                    <span className="link-label">LinkedIn</span>
                    <span className="link-value">@{data.linkedin}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper fade-in">
            <form onSubmit={handleSubmit} className="contact-form cyber-card">
              <h3 className="form-title">Send Me a Message</h3>

              {status.message && (
                <div className={`status-message ${status.type}`}>
                  {status.type === 'success' ? (
                    <CheckCircle size={20} />
                  ) : (
                    <AlertCircle size={20} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span className="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Your message here..."
                  rows="6"
                  required
                />
              </div>

              <button
                type="submit"
                className="submit-button cyber-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="loading-spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            &copy; 2025 {data.name}. Built with React & Cyberpunk vibes.
          </p>
          <div className="footer-links">
            <a href={`https://github.com/${data.github}`} target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
            <a href={`https://linkedin.com/in/${data.linkedin}`} target="_blank" rel="noopener noreferrer">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .contact-section {
          min-height: 100vh;
          padding: 100px 40px 0;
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

        .contact-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }

        .info-card,
        .contact-form {
          padding: 40px;
        }

        .info-title,
        .form-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 26px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 20px;
        }

        .info-description {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px;
          line-height: 1.7;
          color: #ffffff;
          opacity: 0.8;
          margin-bottom: 30px;
        }

        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-link {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px;
          background: rgba(0, 240, 255, 0.05);
          border: 1px solid rgba(0, 240, 255, 0.2);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .contact-link:hover {
          background: rgba(0, 240, 255, 0.1);
          border-color: #00f0ff;
          transform: translateX(10px);
          box-shadow: 0 0 20px rgba(0, 240, 255, 0.2);
        }

        .contact-link svg {
          color: #00f0ff;
          text-shadow: 0 0 10px #00f0ff;
          flex-shrink: 0;
        }

        .link-content {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .link-label {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #ff006e;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .link-value {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #ffffff;
        }

        .status-message {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 20px;
          margin-bottom: 25px;
          border-radius: 4px;
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          font-weight: 600;
        }

        .status-message.success {
          background: rgba(57, 255, 20, 0.1);
          border: 1px solid #39ff14;
          color: #39ff14;
        }

        .status-message.error {
          background: rgba(255, 0, 110, 0.1);
          border: 1px solid #ff006e;
          color: #ff006e;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-label {
          display: block;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #00f0ff;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .required {
          color: #ff006e;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 15px;
          background: rgba(0, 240, 255, 0.05);
          border: 1px solid rgba(0, 240, 255, 0.3);
          color: #ffffff;
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          background: rgba(0, 240, 255, 0.1);
          border-color: #00f0ff;
          box-shadow: 0 0 20px rgba(0, 240, 255, 0.2);
        }

        .form-textarea {
          resize: vertical;
          min-height: 150px;
        }

        .submit-button {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 18px;
          margin-top: 10px;
        }

        .submit-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .loading-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(0, 240, 255, 0.3);
          border-top-color: #00f0ff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .footer {
          background: rgba(10, 10, 10, 0.8);
          border-top: 1px solid rgba(0, 240, 255, 0.3);
          padding: 40px 20px;
          margin-top: 80px;
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-text {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
          color: #ffffff;
          opacity: 0.7;
        }

        .footer-links {
          display: flex;
          gap: 20px;
        }

        .footer-links a {
          color: #00f0ff;
          transition: all 0.3s ease;
        }

        .footer-links a:hover {
          color: #ff006e;
          text-shadow: 0 0 10px #ff006e;
          transform: translateY(-3px);
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 80px 20px 0;
          }

          .contact-content {
            grid-template-columns: 1fr;
          }

          .info-card,
          .contact-form {
            padding: 25px;
          }

          .footer-content {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
