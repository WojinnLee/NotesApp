import React from 'react';
import { User, Mail, GraduationCap, MapPin } from 'lucide-react';

const About = () => {
  const studentInfo = {
    name: 'Lê Minh Hoài Thương',
    id: '2251220283',
    class: '22CT5',
    email: 'thuong_2251220283@dau.edu.vn',
    location: 'Đà Nẵng, Việt Nam',
    description: 'Thích học lập trình và phát triển web Fullstacks.'
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>About Student</h1>

      <div className="card">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #ec4899)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '1rem',
            fontSize: '3rem'
          }}>
            {studentInfo.name.charAt(0)}
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{studentInfo.name}</h2>
          <p style={{ color: '#94a3b8' }}>{studentInfo.class}</p>
        </div>

        <div className="about-info">
          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GraduationCap size={18} /> Student ID
            </span>
            <span className="info-value">{studentInfo.id}</span>
          </div>
          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={18} /> Email
            </span>
            <span className="info-value">{studentInfo.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={18} /> Location
            </span>
            <span className="info-value">{studentInfo.location}</span>
          </div>
        </div>

        <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '0.5rem', border: '1px solid #334155' }}>
          <p style={{ fontStyle: 'italic', textAlign: 'center' }}>" {studentInfo.description} "</p>
        </div>
      </div>
    </div>
  );
};

export default About;
