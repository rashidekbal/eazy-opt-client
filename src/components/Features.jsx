import React from 'react';
import './Features.css';

export default function Features() {
  const features = [
    {
      title: "Secure OTP Generation",
      description: "Safely generates 6-digit OTPs and dispatches them via SMTP using clean HTML templates.",
      icon: "🔒"
    },
    {
      title: "Bcrypt Storage",
      description: "Uses robust hashing before storing codes in MongoDB. True pins are never exposed internally.",
      icon: "🗄️"
    },
    {
      title: "Auto-Enforced Validity",
      description: "Automatically enforces a strict 5-minute validity window for all generated codes.",
      icon: "⏱️"
    },
    {
      title: "Smart Cleanup",
      description: "On successful verification or regeneration, previous codes tied to that email are proactively deleted.",
      icon: "🧹"
    }
  ];

  return (
    <section id="features" className="features-section container">
      <div className="section-header">
        <h2>Built for Scale & Security</h2>
        <p>Everything you need for seamless OTP integrations right out of the box.</p>
      </div>
      
      <div className="features-grid">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card glass hover-effect">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
