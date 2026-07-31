import React, { useCallback } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import profileImg from '../assets/vasu_profile.png';

const Hero = () => {
  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <section id="about" className="hero-section" style={{ position: 'relative' }}>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: "repulse",
              },
            },
            modes: {
              repulse: {
                distance: 100,
                duration: 0.4,
              },
            },
          },
          particles: {
            color: {
              value: "#8B5CF6",
            },
            links: {
              color: "#3B82F6",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 40,
            },
            opacity: {
              value: 0.4,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0
        }}
      />
      <div className="container hero-grid" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p 
            className="hero-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm
          </motion.p>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Vasu Vigneshwaran<br />P
          </motion.h1>
          <motion.h2 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Software Engineering Student
          </motion.h2>
          
          <motion.p 
            className="hero-bio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Software Engineering student with experience in Java, Spring Boot, RESTful API development, and database-driven applications. Skilled in designing scalable backend systems and building reliable software solutions.
          </motion.p>

          <motion.div 
            className="hero-education-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="edu-icon">🎓</span>
            <div className="edu-text">
              <strong>B.Tech in IT</strong> • Saveetha Engineering College (CGPA: <strong>8.19</strong>)
            </div>
          </motion.div>

          <motion.div 
            className="hero-contact-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <div className="contact-item">
              <FaEnvelope />
              <span>vasuvignesh28@gmail.com</span>
            </div>
            <div className="contact-item">
              <FaPhoneAlt />
              <span>+91 6374705668</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <span>Chennai, Tamil Nadu</span>
            </div>
          </motion.div>

          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <a 
              href="https://www.linkedin.com/in/vasu-vigneshwaran/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary hover-trigger"
            >
              <FaLinkedin /> LinkedIn
            </a>
            <a 
              href="https://github.com/vasu28git" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline hover-trigger"
            >
              <FaGithub /> GitHub
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-avatar-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="avatar-backdrop">
            <div className="circle-bg-green" style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, rgba(11, 11, 15, 0) 70%)' }}></div>
            <div className="circle-bg-yellow" style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(11, 11, 15, 0) 70%)' }}></div>
            <img 
              src={profileImg} 
              alt="Vasu Vigneshwaran P" 
              className="profile-avatar-circle hover-trigger"
              style={{ borderColor: 'var(--accent-primary)', boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
