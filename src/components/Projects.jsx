import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Projects = () => {
  const projectsData = [
    {
      title: 'AI-Generated Voice Detection System',
      description: (
        <>
          Built a multi-language AI voice classification system to detect AI-generated speech. Extracted audio features using Librosa, trained an XGBoost model achieving <strong>94% classification accuracy</strong>, and deployed a FastAPI backend to deliver real-time predictions with confidence scores and explanations.
        </>
      ),
      tags: ['Python', 'Librosa', 'XGBoost', 'FastAPI'],
      githubUrl: 'https://github.com'
    },
    {
      title: 'VitalSync Healthcare Platform',
      description: (
        <>
          Developed a healthcare management backend using Java 21 and Spring Boot 3.3 with JWT authentication, appointment scheduling, and medicine tracking. Integrated Google Gemini Vision API, Firebase Cloud Messaging, and Supabase PostgreSQL for AI-powered report analysis and secure data management.
        </>
      ),
      tags: ['Java 21', 'Spring Boot', 'JWT', 'Gemini API', 'PostgreSQL'],
      githubUrl: 'https://github.com'
    },
    {
      title: 'DevArchive – Bug Tracking App',
      description: (
        <>
          Built a full-stack bug management system using Spring Boot and MySQL. Implemented JWT-based stateless authentication, user-specific data isolation, relational entity mapping (1:N, M:N), and secure RESTful APIs with search and filtering functionality.
        </>
      ),
      tags: ['Spring Boot', 'MySQL', 'JWT', 'REST APIs'],
      githubUrl: 'https://github.com'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div 
          className="section-title-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Projects</h2>
        </motion.div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div 
              key={index} 
              className="project-card hover-trigger"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-footer">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-link"
                >
                  <FaGithub size={18} /> View GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
