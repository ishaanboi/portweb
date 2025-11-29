import React, { useState, useEffect } from 'react';
import { personalInfo, skills, projects, experience, education, certifications } from '../data/mock';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import ContactSection from './ContactSection';
import '../styles/cyberpunk.css';

const CyberpunkPortfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`cyberpunk-portfolio ${isLoaded ? 'loaded' : ''}`}>
      <div className="cyber-grid"></div>
      <div className="scanlines"></div>
      
      <Navigation activeSection={activeSection} />
      
      <main>
        <HeroSection data={personalInfo} />
        <AboutSection data={personalInfo} education={education} certifications={certifications} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experience={experience} />
        <ContactSection data={personalInfo} />
      </main>
    </div>
  );
};

export default CyberpunkPortfolio;
