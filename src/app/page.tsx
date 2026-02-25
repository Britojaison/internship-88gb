'use client';

import React from 'react';

export default function Home() {
  const emailList = [
    'shatakshi@88gb.in',
    'zaman.m@88gb.in',
    'dj@88gb.in',
    'grinne.jy@88gb.in',
    'brito.jaison@88gb.in',
    'elamparidhi.r@88gb.in',
    'shaili.dewangan@88gb.in'
  ].join(',');

  const subject = encodeURIComponent('88GB X [Name of College - to be added] - Internship Collaboration Oppurtunity - 2026');
  
  const bodyText = `Hello 88GB Team,

We are writing to confirm our interest in the internship roles and the proposed terms for the 2 to 3-month internship program at your Bangalore and Coimbatore offices, leading to full-time opportunities.

We have reviewed the following Job Descriptions:
• Graphic Designer JD: https://docs.google.com/document/d/1Ry_LviQmtda-2b17ZCTgahIwMeE7-XL8/edit
• Video Editor JD: https://docs.google.com/document/d/1RD5PWa6TwHqLV6oO4hzLZTfMI8SjhAAo/edit
• Motion Graphics JD: https://docs.google.com/document/d/1LuxOKdlNKJKC0Wat5EIcz-ecPqVlwFfvekTggSyBWWE/edit?tab=t.0
• Performance / Solutions JD: https://docs.google.com/document/d/13C0tzWmXPY5Q_2bIyNQaQvafWqbcp4P4yMqBY3cYPoY/edit?usp=sharing
• Creative JD: https://docs.google.com/document/d/14pYqx8J9IVsBWI_PXiIdCjpVG7ih2ZuW-Af9I9ftheI/edit?usp=sharing
• Tech Full Stack JD: https://docs.google.com/document/d/1jvaTw8UDW5ECk987VVMZpzb7s3nXabqfYKfJmPXHebg/edit?usp=sharing

We will submit the CVs of interested students for the task round and the subsequent two interview rounds.

Best regards,
Placement Cell
[Name of College]`;

  const body = encodeURIComponent(bodyText);
  const mailtoLink = `mailto:${emailList}?subject=${subject}&body=${body}&cc=`;

  const roles = [
    { title: 'Graphic Designer', link: 'https://docs.google.com/document/d/1Ry_LviQmtda-2b17ZCTgahIwMeE7-XL8/edit' },
    { title: 'Video Editor', link: 'https://docs.google.com/document/d/1RD5PWa6TwHqLV6oO4hzLZTfMI8SjhAAo/edit' },
    { title: 'Motion Graphics', link: 'https://docs.google.com/document/d/1LuxOKdlNKJKC0Wat5EIcz-ecPqVlwFfvekTggSyBWWE/edit?tab=t.0' },
    { title: 'Performance / Solutions', link: 'https://docs.google.com/document/d/13C0tzWmXPY5Q_2bIyNQaQvafWqbcp4P4yMqBY3cYPoY/edit?usp=sharing' },
    { title: 'Creative', link: 'https://docs.google.com/document/d/14pYqx8J9IVsBWI_PXiIdCjpVG7ih2ZuW-Af9I9ftheI/edit?usp=sharing' },
    { title: 'Tech Full Stack', link: 'https://docs.google.com/document/d/1jvaTw8UDW5ECk987VVMZpzb7s3nXabqfYKfJmPXHebg/edit?usp=sharing' }
  ];

  const clients = [
    'Cinco India', 'ZenVistas India', 'Heritage India', 'Godrej Jersey', 
    'Aster Global', 'Vijaya Diagnostics', 'Britannia', 'Many Others'
  ];

  return (
    <>
      <div className="bg-gradients">
        <div className="gradient-blob gradient-1"></div>
        <div className="gradient-blob gradient-2"></div>
        <div className="gradient-blob gradient-3"></div>
      </div>

      <div className="container">
        <header>
          <div className="logo-container">
            <span className="logo">88GB</span>
            <span className="badge">Part of Schbang Network</span>
          </div>
          <h1>Internship & Collaboration<br />Opportunity 2026</h1>
          <p className="header-subtitle">
            Join the creative powerhouse led by Arjun Dhananjayan. Work on top-tier brands and kickstart your career.
          </p>
        </header>

        <section className="glass-card">
          <h2 className="section-title">Why 88GB?</h2>
          <div className="about-grid">
            <div>
              <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                Led by <span className="highlight-text">Arjun Dhananjayan</span>, 88GB is a dynamic creative force and a proud part of the <span className="highlight-text">Schbang Network</span>. We push boundaries in design, tech, and marketing solutions.
              </p>
              <p style={{ color: 'var(--text-secondary)' }}>
                We're looking for passionate talent to join our teams in Bangalore & Coimbatore. Be ready to take on a task round and two interview rounds to prove your mettle!
              </p>
            </div>
            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.2rem' }}>Trusted by Industry Leaders:</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {clients.map(client => (
                  <span key={client} style={{ padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="clients-marquee">
            <div className="clients-marquee-content">
              {clients.map(c => <span className="client-name" key={'m1-'+c}>{c}</span>)}
              {clients.map(c => <span className="client-name" key={'m2-'+c}>{c}</span>)}
              {clients.map(c => <span className="client-name" key={'m3-'+c}>{c}</span>)}
              {clients.map(c => <span className="client-name" key={'m4-'+c}>{c}</span>)}
            </div>
          </div>
        </section>

        <section>
          <h2 className="section-title">The Opportunity</h2>
          <div className="offerings-grid">
            <div className="offering-card">
              <div className="offering-icon">📍</div>
              <h3 className="offering-title">Premium Locations</h3>
              <p className="offering-desc">Work from our Main HO in Bangalore or our brand new office in Coimbatore.</p>
            </div>
            <div className="offering-card">
              <div className="offering-icon">🚀</div>
              <h3 className="offering-title">2-3 Month Internship</h3>
              <p className="offering-desc">Start with a structured internship program featuring a stipend of up to Rs 12,000 per month.</p>
            </div>
            <div className="offering-card">
              <div className="offering-icon">💼</div>
              <h3 className="offering-title">Full-Time Prospects</h3>
              <p className="offering-desc">Successful interns secure full-time roles with competitive CTCs ranging from Rs 3.6 to Rs 4.5 LPA.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="section-title">Open Roles</h2>
          <div className="roles-grid">
            {roles.map((role, idx) => (
              <a href={role.link} target="_blank" rel="noopener noreferrer" className="role-card" key={idx}>
                <div className="role-title">{role.title}</div>
                <div className="role-link">
                  View Job Description
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <h2 className="cta-title">Ready to Collaborate?</h2>
          <p className="cta-desc">
            Placement Officers, click the button below to confirm your interest and initiate the college collaboration. Submit your best CVs for the task and interview rounds. <br />
            <em>(You can also Cc your team directly from your email client)</em>
          </p>
          <a href={mailtoLink} className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            Submit Interest & Opt-In Mail
          </a>
        </section>
        
        <footer style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem', borderTop: '1px solid var(--card-border)' }}>
          <p>© {new Date().getFullYear()} 88GB (A Schbang Network Company). All rights reserved.</p>
        </footer>
      </div>

      {/* Raw Code representation for the prompt "CODE for the link of the optIn Mail" */}
      <div className="container" style={{ marginTop: '2rem', marginBottom: '4rem' }}>
        <details style={{ background: 'var(--card-bg)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--card-border)', color: 'var(--text-secondary)' }}>
          <summary style={{ cursor: 'pointer', fontWeight: 600, color: '#fff' }}>Developer: View Opt-In Mailto Code</summary>
          <pre style={{ marginTop: '1rem', padding: '1rem', background: '#000', borderRadius: '8px', overflowX: 'auto', fontSize: '0.85rem' }}>
            {mailtoLink}
          </pre>
        </details>
      </div>
    </>
  );
}
