import React from 'react';
import { FaCodeBranch, FaLaptopCode, FaAward, FaMedal, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const CodingAndCertifications = () => {
  return (
    <section id="coding-certs" className="section">
      <div className="container two-col-grid">
        {/* Coding Profiles Column */}
        <motion.div 
          id="coding" 
          className="col-block"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="col-header">Coding Profiles</h3>
          <div className="col-cards-list">
            <div className="info-item-card hover-trigger">
              <div className="info-card-icon-box">
                <FaCodeBranch />
              </div>
              <div className="info-card-content">
                <h4>LeetCode</h4>
                <p>
                  Solved <strong>100+ problems</strong> with a 50-day consecutive streak badge demonstrating consistent algorithmic practice.
                </p>
              </div>
            </div>

            <div className="info-item-card">
              <div className="info-card-icon-box">
                <FaLaptopCode />
              </div>
              <div className="info-card-content">
                <h4>College Platform</h4>
                <p>
                  Solved <strong>300+ problems</strong> covering Data Structures, Algorithms, and problem-solving fundamentals.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Column */}
        <motion.div 
          id="certifications" 
          className="col-block"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="col-header">Certifications</h3>
          <div className="col-cards-list">
            <div className="info-item-card hover-trigger">
              <div className="info-card-icon-box">
                <FaAward />
              </div>
              <div className="info-card-content">
                <h4>Oracle Java SE 21 Developer Professional</h4>
                <p>Oracle (Dec 2025)</p>
                <a 
                  href="https://oracle.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="badge-link"
                >
                  View Badge <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            <div className="info-item-card">
              <div className="info-card-icon-box">
                <FaMedal />
              </div>
              <div className="info-card-content">
                <h4>AWS Educate Introduction to Generative AI</h4>
                <p>Amazon Web Services</p>
                <a 
                  href="https://aws.amazon.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="badge-link"
                >
                  View Badge <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingAndCertifications;
