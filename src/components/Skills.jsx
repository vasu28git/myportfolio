import React from 'react';
import { FaCode, FaServer, FaGlobe, FaDatabase, FaTools, FaUserTie } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <FaCode />,
      skills: ['Java', 'Python', 'C', 'JavaScript']
    },
    {
      title: 'Backend',
      icon: <FaServer />,
      skills: ['Spring Boot', 'Node.js']
    },
    {
      title: 'Web Technologies',
      icon: <FaGlobe />,
      skills: ['HTTP/HTTPS', 'REST APIs', 'Web Fundamentals']
    },
    {
      title: 'Databases',
      icon: <FaDatabase />,
      skills: ['PostgreSQL', 'MySQL']
    },
    {
      title: 'Tools & Platforms',
      icon: <FaTools />,
      skills: ['Git', 'VS Code', 'Postman']
    },
    {
      title: 'Professional',
      icon: <FaUserTie />,
      skills: ['Problem Solving', 'Communication', 'Team Collaboration', 'Leadership', 'Time Management']
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div 
          className="section-title-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Technical Skills</h2>
        </motion.div>

        <div className="skills-cards-grid">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className="skill-card hover-trigger"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-card-icon">{category.icon}</div>
              <h3 className="skill-card-title">{category.title}</h3>
              <div className="skill-pills-container">
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
