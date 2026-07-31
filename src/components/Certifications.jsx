import React from 'react';
import Card from './Card';

const Certifications = () => {
  const certs = [
    {
      title: 'Java Full Stack Developer Certification',
      issuer: 'Wipro / Udemy (Example)',
      year: '2023'
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: '2024'
    }
  ];

  return (
    <Card title="Certifications">
      <div className="cert-list">
        {certs.map((cert, index) => (
          <div key={index} className="cert-item">
            <div className="cert-icon">🏆</div>
            <div className="cert-info">
              <h4>{cert.title}</h4>
              <p>{cert.issuer} • {cert.year}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default Certifications;
