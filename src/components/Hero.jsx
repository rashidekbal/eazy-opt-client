import React, { useState } from 'react';
import './Hero.css';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('npm install eazyotp');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow-orb primary"></div>
        <div className="glow-orb secondary"></div>
      </div>
      
      <div className="hero-content animate-fade-up">
        <div className="badge delay-100">
          <span className="badge-dot"></span>
          Now Available on NPM!
        </div>
        
        <h1 className="hero-title delay-200">
          EazyOTP <span className="bg-gradient-text">SDK</span>
        </h1>
        
        <p className="hero-description delay-300">
          A lightweight, free, and easy-to-use Node.js SDK for seamlessly dispatching and verifying structured Email OTP workflows securely from your apps.
        </p>
        
        <div className="hero-actions delay-300">
          <div className="install-box" onClick={handleCopy}>
            <span className="prompt">$</span>
            <code className="command">npm install eazyotp</code>
            <button className="copy-btn" aria-label="Copy code">
              {copied ? '✅' : '📋'}
            </button>
          </div>
          <a href="#request-key" className="btn btn-primary">Get API Key</a>
          <a href="#sdk-guide" className="btn btn-secondary">SDK Guide</a>
        </div>
      </div>
    </section>
  );
}
