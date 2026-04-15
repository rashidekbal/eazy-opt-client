import React, { useState, useRef } from 'react';
import './GetApiKey.css';

const BASE_URL = 'https://otpservice-one.vercel.app/api/v1/sdkClient';

// const BASE_URL = 'http://localhost:8002/api/v1/sdkClient';

export default function GetApiKey() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [organization, setOrganization] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const otpRefs = useRef([]);

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/getOtp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.status === 200) {
        setStep(2);
      } else {
        setError(data.message || 'Failed to send OTP. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const otpValue = parseInt(otp.join(''), 10);

    try {
      const res = await fetch(`${BASE_URL}/verifyOtp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otpValue }),
      });

      const data = await res.json();

      if (data.status === 200 && data.message?.token) {
        setToken(data.message.token);
        setStep(3);
      } else {
        setError(data.message || 'Invalid OTP. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Get API Key
  const handleGetApiKey = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/getApiKey`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ organization }),
      });

      const data = await res.json();

      if (data.status === 200) {
        setSuccess(true);
        setStep(4);
      } else {
        setError(data.message || 'Failed to generate API key. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // OTP input handling
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(''));
      otpRefs.current[5]?.focus();
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/getOtp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.status === 200) {
        setOtp(['', '', '', '', '', '']);
        setError('');
      } else {
        setError(data.message || 'Failed to resend OTP.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="request-key" className="get-api-key-section container">
      <div className="glass key-container">
        {/* Glow accent */}
        <div className="key-glow"></div>

        <div className="key-content">
          {/* Step indicator */}
          <div className="step-indicator">
            {[1, 2, 3].map((s) => (
              <div key={s} className="step-row">
                <div className={`step-dot ${step >= s ? 'active' : ''} ${step > s ? 'completed' : ''}`}>
                  {step > s ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : s}
                </div>
                <span className={`step-label ${step >= s ? 'active' : ''}`}>
                  {s === 1 && 'Email'}
                  {s === 2 && 'Verify'}
                  {s === 3 && 'Details'}
                </span>
                {s < 3 && <div className={`step-line ${step > s ? 'active' : ''}`}></div>}
              </div>
            ))}
          </div>

          {/* Error message */}
          {error && (
            <div className="alert error">
              <span className="alert-icon">⚠️</span>
              {error}
            </div>
          )}

          {/* Step 1: Email */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="key-form fade-in">
              <div className="form-header">
                <h2>Get Your API Key</h2>
                <p>Enter your email to receive a verification code and start integrating EazyOTP.</p>
              </div>

              <div className="form-group">
                <label htmlFor="key-email">Email Address</label>
                <input
                  type="email"
                  id="key-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@company.com"
                  required
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <span className="btn-loading"><span className="spinner"></span> Sending...</span>
                ) : (
                  'Send Verification Code'
                )}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="key-form fade-in">
              <div className="form-header">
                <h2>Verify Your Email</h2>
                <p>We've sent a 6-digit code to <strong>{email}</strong></p>
              </div>

              <div className="otp-input-group" onPaste={handleOtpPaste}>
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => (otpRefs.current[i] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="otp-box"
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    autoFocus={i === 0}
                  />
                ))}
              </div>

              <button type="submit" className="submit-btn" disabled={loading || otp.some(d => !d)}>
                {loading ? (
                  <span className="btn-loading"><span className="spinner"></span> Verifying...</span>
                ) : (
                  'Verify Code'
                )}
              </button>

              <div className="form-footer">
                <p>Didn't receive a code? <button type="button" className="link-btn" onClick={handleResendOtp} disabled={loading}>Resend</button></p>
              </div>
            </form>
          )}

          {/* Step 3: Organization */}
          {step === 3 && (
            <form onSubmit={handleGetApiKey} className="key-form fade-in">
              <div className="form-header">
                <h2>Almost There!</h2>
                <p>Tell us about your organization to generate your API key.</p>
              </div>

              <div className="form-group">
                <label htmlFor="key-org">Organization / Project Name</label>
                <input
                  type="text"
                  id="key-org"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="E.g., Threadly, My SaaS App"
                  required
                  autoFocus
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <span className="btn-loading"><span className="spinner"></span> Generating...</span>
                ) : (
                  'Generate API Key'
                )}
              </button>
            </form>
          )}

          {/* Step 4: Success */}
          {step === 4 && success && (
            <div className="key-form fade-in success-state">
              <div className="success-icon-wrapper">
                <div className="success-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
              </div>
              <div className="form-header">
                <h2>API Key Sent! 🎉</h2>
                <p>Your API key has been generated and sent to <strong>{email}</strong>. Check your inbox to start integrating EazyOTP into your app.</p>
              </div>
              <div className="success-tip glass">
                <span className="tip-icon">💡</span>
                <p>Store your API key securely in environment variables. Never expose it in client-side code.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
