import React from 'react';
import './Usage.css';

export default function Usage() {
  const codeSnippet = `import { sendOtp, verifyOtp } from "eazyotp";

// 1. Send OTP 
await sendOtp("user@example.com", "My Awesome App", "your-api-key");

// 2. Verify OTP securely
const isVerified = await verifyOtp("user@example.com", 123456, "your-api-key");

if (isVerified) {
  console.log("OTP Verified successfully!");
}`;

  return (
    <section className="usage-section container">
      <div className="usage-layout glass">
        <div className="usage-text">
          <div className="badge">Integration</div>
          <h2>Dead Simple Node.js Usage</h2>
          <p>
            With the eazyotp SDK, you skip complicated generic integrations. The library exposes strongly-typed, modern async-await wrappers to interface directly with the OTP Microservice, abstracting away any HTTP mechanics.
          </p>
        </div>
        
        <div className="usage-code-wrapper">
          <div className="window-controls">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <pre className="code-block">
            <code>{codeSnippet}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
