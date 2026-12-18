import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Usage from './components/Usage';
import SdkDocs from './components/SdkDocs';
import GetApiKey from './components/GetApiKey';
import './App.css';

function App() {
  return (
    <>
      <header className="container">
        <nav className="navbar">
          <div className="logo">
            <span className="logo-icon">🔐</span>
            EazyOTP
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#sdk-guide">SDK Guide</a>
            <a href="#request-key" className="nav-cta">Get API Key</a>
          </div>
        </nav>
      </header>

      <main className="main-content">
        <Hero />
        <Features />
        <Usage />
        <SdkDocs />
        <GetApiKey />
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} EazyOTP SDK. Built by Rasid Ekbal.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
