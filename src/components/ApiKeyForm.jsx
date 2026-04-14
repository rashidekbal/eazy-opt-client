import React, { useState } from 'react';
import './ApiKeyForm.css';

export default function ApiKeyForm() {
  const [formData, setFormData] = useState({
    email: '',
    organization: '',
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const targetEmail = "rtechdevlopment123@gmail.com";
    const subject = encodeURIComponent(`EazyOTP API Key Request - ${formData.organization}`);
    const body = encodeURIComponent(
      `Hello EazyOTP Team,\n\nI would like to request an API key for the SDK.\n\n` +
      `Contact Email: ${formData.email}\n` +
      `Organization: ${formData.organization}\n` +
      `Reason for Integration:\n${formData.reason}\n\n` +
      `Thank you.`
    );
    
    // Open Gmail directly in a new browser tab with pre-filled fields
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${targetEmail}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <section id="request-key" className="api-form-section container">
      <div className="glass form-container">
        <div className="form-content">
          <h2>Request EazyOTP API Key</h2>
          <p>The EazyOTP Microservice operates exclusively via API keys. Request one to seamlessly connect your downstream apps.</p>
          
          <form onSubmit={handleSubmit} className="api-form">
            <div className="form-group">
              <label htmlFor="email">Your Contact Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="developer@company.com"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="organization">Organization / Team Name</label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="E.g., Core Auth Team"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reason">Reason for Request</label>
              <textarea
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Briefly describe what application or service will be consuming the EazyOTP SDK."
                rows="4"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Generate Request via Email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
