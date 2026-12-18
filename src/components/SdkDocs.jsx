import React, { useState } from 'react';
import './SdkDocs.css';

const TABS = [
  { id: 'overview', label: 'Setup & Usage' },
  { id: 'api', label: 'API Reference' },
  { id: 'errors', label: 'Errors & Codes' },
  { id: 'patterns', label: 'Safe Integration' },
];

const QUICK_START_CODE = `import { sendOtp, verifyOtp } from "eazyotp";

const API_KEY = process.env.EAZY_OTP_API_KEY;

// 1. Dispatch a 6-digit OTP email
const sendResult = await sendOtp("user@example.com", "My Awesome App", API_KEY);
// => { status: 200, message: "success" }

// 2. Verify the code entered by the user (number)
const isVerified = await verifyOtp("user@example.com", 123456, API_KEY);
// => true (valid) | false (wrong, expired, or already used)`;

const CJS_CODE = `// CommonJS projects: use dynamic import()
async function loadEazyOtp() {
  const { sendOtp, verifyOtp } = await import("eazyotp");
  return { sendOtp, verifyOtp };
}`;

const TS_CODE = `// Current dist/*.d.ts types return Promise<unknown>
type SendOtpResponse = { status: number; message: string };

const res = (await sendOtp(email, company, apiKey)) as SendOtpResponse;
const verified = (await verifyOtp(email, Number(otp), apiKey)) as boolean;`;

const EXPRESS_CODE = `import express from "express";
import { sendOtp, verifyOtp } from "eazyotp";

const app = express();
app.use(express.json());

const API_KEY = process.env.EAZY_OTP_API_KEY;
const COMPANY = "My Awesome App";

app.post("/auth/send-otp", async (req, res) => {
  try {
    await sendOtp(req.body.email, COMPANY, API_KEY);
    return res.status(200).json({ success: true, message: "OTP sent." });
  } catch (error) {
    const status = typeof error === "string" ? 400 : 502;
    return res.status(status).json({
      success: false,
      message: status === 400 ? error : "Unable to send verification code.",
    });
  }
});

app.post("/auth/verify-otp", async (req, res) => {
  const rawOtp = String(req.body.otp ?? "").trim();
  if (!/^\\d{6}$/.test(rawOtp)) {
    return res.status(400).json({ success: false, message: "OTP must be 6 digits." });
  }

  try {
    const verified = await verifyOtp(req.body.email, Number(rawOtp), API_KEY);
    if (!verified) {
      return res.status(401).json({ success: false, message: "Invalid or expired OTP." });
    }
    return res.status(200).json({ success: true, message: "Email verified." });
  } catch (error) {
    const status = typeof error === "string" ? 400 : 502;
    return res.status(status).json({
      success: false,
      message: status === 400 ? error : "Unable to verify code right now.",
    });
  }
});`;

const HELPER_CODE = `import { sendOtp, verifyOtp } from "eazyotp";

const API_KEY = process.env.EAZY_OTP_API_KEY;

function normalizeSdkError(error) {
  if (typeof error === "string") {
    return { type: "VALIDATION_ERROR", status: 400, message: error };
  }

  const status = error?.response?.status;
  const serverMessage = error?.response?.data?.message;

  if (status === 403) {
    return {
      type: "API_KEY_ERROR",
      status: 403,
      message: serverMessage || "API key missing, invalid, or suspended",
    };
  }
  if (status === 400) {
    return {
      type: "BAD_REQUEST",
      status: 400,
      message: serverMessage || "Invalid request parameters",
    };
  }
  if (status && status >= 500) {
    return {
      type: "SERVER_ERROR",
      status,
      message: serverMessage || "OTP service encountered an internal error",
    };
  }

  // Covers network failures, timeouts, and TypeError when error.response is undefined
  return {
    type: "NETWORK_ERROR",
    status: 503,
    message: error?.message || "Unable to reach the OTP service",
  };
}

export async function requestEmailOtp(email, company) {
  try {
    const data = await sendOtp(email, company, API_KEY);
    return { ok: true, data };
  } catch (error) {
    return { ok: false, error: normalizeSdkError(error) };
  }
}

export async function checkEmailOtp(email, rawOtp) {
  const otpString = String(rawOtp ?? "").trim();
  if (!/^\\d{6}$/.test(otpString)) {
    return {
      ok: false,
      error: { type: "VALIDATION_ERROR", status: 400, message: "OTP must be a 6-digit number" },
    };
  }
  try {
    const verified = await verifyOtp(email, Number(otpString), API_KEY);
    return { ok: true, verified: Boolean(verified) };
  } catch (error) {
    return { ok: false, error: normalizeSdkError(error) };
  }
}`;

function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function CodeBlock({ title, code, id }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="docs-code-card">
      <div className="docs-code-header">
        <span className="docs-code-title">{title}</span>
        <button
          type="button"
          className={`docs-copy-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          aria-label={`Copy ${title}`}
          data-copy-id={id}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="docs-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function SdkDocs() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section id="sdk-guide" className="sdk-docs-section container">
      <div className="section-header">
        <div className="badge">SDK Documentation</div>
        <h2>Complete Implementation Guide</h2>
        <p>
          Everything you need to know about return values, validation rules, HTTP status codes, and edge cases before shipping.
        </p>
      </div>

      {/* Quick Facts Bar */}
      <div className="docs-facts-grid">
        <div className="docs-fact glass">
          <span className="docs-fact-label">Package Version</span>
          <span className="docs-fact-value">eazyotp@2.5.0</span>
        </div>
        <div className="docs-fact glass">
          <span className="docs-fact-label">Module Format</span>
          <span className="docs-fact-value">ES Modules (ESM)</span>
        </div>
        <div className="docs-fact glass">
          <span className="docs-fact-label">OTP Lifetime</span>
          <span className="docs-fact-value">5 min (6-digit, single-use)</span>
        </div>
        <div className="docs-fact glass">
          <span className="docs-fact-label">API Key Scope</span>
          <span className="docs-fact-value">1 active key per email</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="docs-shell glass">
        <div className="docs-tabs" role="tablist" aria-label="SDK documentation sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={`docs-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="docs-panel-container">
          {activeTab === 'overview' && (
            <div
              role="tabpanel"
              id="panel-overview"
              aria-labelledby="tab-overview"
              className="docs-panel fade-in"
            >
              <div className="docs-callout info">
                <InfoIcon />
                <div>
                  <strong>Server-side only:</strong> Never import or call <code>eazyotp</code> from frontend or mobile bundles. Store your key in <code>EAZY_OTP_API_KEY</code> on your backend server. Generating a new API key for an email immediately deletes the previous key.
                </div>
              </div>

              <div className="docs-block">
                <h3>Quick Start (ESM)</h3>
                <p>
                  Install with <code>npm install eazyotp</code> and import the two async helpers directly from the package.
                </p>
                <CodeBlock id="quick-start" title="otp-example.js" code={QUICK_START_CODE} />
              </div>

              <div className="docs-two-col">
                <div className="docs-block">
                  <h3>CommonJS Projects</h3>
                  <p>
                    Because the package sets <code>&quot;type&quot;: &quot;module&quot;</code>, <code>require(&quot;eazyotp&quot;)</code> will fail with <code>ERR_REQUIRE_ESM</code>. Use dynamic import instead.
                  </p>
                  <CodeBlock id="cjs" title="loader.cjs" code={CJS_CODE} />
                </div>

                <div className="docs-block">
                  <h3>TypeScript Usage</h3>
                  <p>
                    Compiled declarations type both functions as returning <code>Promise&lt;unknown&gt;</code>. Narrow or assert the result inside your wrapper module.
                  </p>
                  <CodeBlock id="ts" title="otp.ts" code={TS_CODE} />
                </div>
              </div>

              <div className="docs-block">
                <h3>Full Backend Example (Express.js)</h3>
                <p>
                  Recommended route pattern that validates input before calling the SDK and avoids exposing API key details to end users.
                </p>
                <CodeBlock id="express" title="auth-routes.js" code={EXPRESS_CODE} />
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div
              role="tabpanel"
              id="panel-api"
              aria-labelledby="tab-api"
              className="docs-panel fade-in"
            >
              {/* sendOtp */}
              <div className="docs-method-card">
                <div className="docs-method-header">
                  <div>
                    <span className="docs-method-badge">POST</span>
                    <code className="docs-method-sig">sendOtp(email, company, apiKey)</code>
                  </div>
                  <code className="docs-endpoint">/api/v1/otp/sendOtp/?apiKey=&lt;key&gt;</code>
                </div>
                <p className="docs-method-desc">
                  Generates a 6-digit OTP (<code>100000</code>–<code>999999</code>), hashes it with <code>bcrypt</code> (12 rounds), stores it with the current timestamp, sends an email with subject <code>OTP VERIFICATION</code>, and deletes any previous unused OTP for that email.
                </p>

                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Type</th>
                        <th>Required</th>
                        <th>Validation Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code>email</code></td>
                        <td><code>string</code></td>
                        <td>Yes</td>
                        <td>Truthy and matches <code>/^[^@\s]+@[^@\s]+\.[^@\s]+$/</code></td>
                      </tr>
                      <tr>
                        <td><code>company</code></td>
                        <td><code>string</code></td>
                        <td>Yes</td>
                        <td>Truthy. Displayed in email heading and body.</td>
                      </tr>
                      <tr>
                        <td><code>apiKey</code></td>
                        <td><code>string</code></td>
                        <td>Yes</td>
                        <td>Truthy. Passed as query parameter <code>?apiKey=</code>.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="docs-return-grid">
                  <div className="docs-return-box">
                    <h4>Resolved Return Value (HTTP 200)</h4>
                    <pre className="docs-mini-code"><code>{`{
  "status": 200,
  "message": "success"
}`}</code></pre>
                    <p className="docs-note">Note: <code>status</code> is a <strong>number</strong>, not a string.</p>
                  </div>
                  <div className="docs-return-box">
                    <h4>Rejections</h4>
                    <ul className="docs-list">
                      <li>Plain string <code>&quot;invalid parameters&quot;</code> or <code>&quot;invalid email&quot;</code> before any HTTP call.</li>
                      <li><code>AxiosError</code> on HTTP <code>400</code>, <code>403</code>, or <code>500</code>.</li>
                      <li><code>AxiosError</code> with <code>response === undefined</code> on network/timeout errors.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* verifyOtp */}
              <div className="docs-method-card">
                <div className="docs-method-header">
                  <div>
                    <span className="docs-method-badge">POST</span>
                    <code className="docs-method-sig">verifyOtp(email, otp, apiKey)</code>
                  </div>
                  <code className="docs-endpoint">/api/v1/otp/verify?apiKey=&lt;key&gt;</code>
                </div>
                <p className="docs-method-desc">
                  Verifies the user-supplied code against the active hashed OTP within the 5-minute window. Immediately deletes the OTP record upon a valid match so it cannot be reused.
                </p>

                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Type</th>
                        <th>Required</th>
                        <th>Validation Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code>email</code></td>
                        <td><code>string</code></td>
                        <td>Yes</td>
                        <td>Truthy and matches <code>/^[^@\s]+@[^@\s]+\.[^@\s]+$/</code></td>
                      </tr>
                      <tr>
                        <td><code>otp</code></td>
                        <td><code>number</code></td>
                        <td>Yes</td>
                        <td>Truthy (rejects <code>0</code>, <code>NaN</code>, empty). Validate <code>/^\d{'{6}'}$/</code> before converting to <code>Number</code>.</td>
                      </tr>
                      <tr>
                        <td><code>apiKey</code></td>
                        <td><code>string</code></td>
                        <td>Yes</td>
                        <td>Truthy. Passed as query parameter <code>?apiKey=</code>.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="docs-return-grid">
                  <div className="docs-return-box">
                    <h4>Resolved Return Values</h4>
                    <ul className="docs-list">
                      <li><span className="status-pill ok">true</span> OTP matched within 5 min; record deleted.</li>
                      <li><span className="status-pill warn">false</span> Wrong code, expired (&gt; 5 min), already used, or never sent (HTTP <code>401</code>).</li>
                      <li><span className="status-pill warn">false</span> Also resolves <code>false</code> if server returns <code>400</code> or <code>500</code>.</li>
                    </ul>
                  </div>
                  <div className="docs-return-box">
                    <h4>Rejections</h4>
                    <ul className="docs-list">
                      <li>Plain string <code>&quot;invalid parameters&quot;</code> or <code>&quot;invalid email&quot;</code> before any HTTP call.</li>
                      <li><code>AxiosError</code> on HTTP <code>403</code> (missing, invalid, or suspended API key).</li>
                      <li><code>TypeError</code> on network failure where <code>error.response</code> is <code>undefined</code>.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="docs-callout info">
                <InfoIcon />
                <div>
                  <strong>Base URL:</strong> All SDK requests target <code>https://otpservice-one.vercel.app/api/v1/</code> with a <code>16kb</code> JSON body limit.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'errors' && (
            <div
              role="tabpanel"
              id="panel-errors"
              aria-labelledby="tab-errors"
              className="docs-panel fade-in"
            >
              <div className="docs-block">
                <h3>Client-Side (Pre-Flight) Rejections</h3>
                <p>Both functions validate arguments locally before making a network call and reject with a plain <strong>string</strong> (not an <code>Error</code> object).</p>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Condition</th>
                        <th>Rejected Value</th>
                        <th>sendOtp</th>
                        <th>verifyOtp</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Any parameter is falsy (empty, <code>null</code>, <code>undefined</code>, <code>0</code>, <code>NaN</code>)</td>
                        <td><code>&quot;invalid parameters&quot;</code></td>
                        <td>Rejects (string)</td>
                        <td>Rejects (string)</td>
                      </tr>
                      <tr>
                        <td><code>email</code> fails <code>/^[^@\s]+@[^@\s]+\.[^@\s]+$/</code></td>
                        <td><code>&quot;invalid email&quot;</code></td>
                        <td>Rejects (string)</td>
                        <td>Rejects (string)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="docs-block">
                <h3>Server HTTP Status Codes &amp; Exact Payloads</h3>
                <p>All server responses use the JSON shape <code>{'{ "status": number, "message": any }'}</code>.</p>
                <div className="docs-table-wrap">
                  <table className="docs-table">
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Endpoint</th>
                        <th>Exact <code>message</code></th>
                        <th>Cause</th>
                        <th>sendOtp</th>
                        <th>verifyOtp</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span className="status-pill ok">200</span></td>
                        <td>sendOtp</td>
                        <td><code>&quot;success&quot;</code></td>
                        <td>OTP generated, hashed, emailed, and saved.</td>
                        <td>Resolves object</td>
                        <td>N/A</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill ok">200</span></td>
                        <td>verify</td>
                        <td><code>true</code></td>
                        <td>OTP valid within 5 min; record deleted.</td>
                        <td>N/A</td>
                        <td>Resolves <code>true</code></td>
                      </tr>
                      <tr>
                        <td><span className="status-pill warn">400</span></td>
                        <td>sendOtp</td>
                        <td><code>&quot;please provide a valid email&quot;</code></td>
                        <td>Missing <code>email</code> in body (middleware).</td>
                        <td>Rejects AxiosError</td>
                        <td>N/A</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill warn">400</span></td>
                        <td>sendOtp</td>
                        <td><code>&quot;please check if the email is valid or company name is valid&quot;</code></td>
                        <td>Invalid email or missing <code>company</code>.</td>
                        <td>Rejects AxiosError</td>
                        <td>N/A</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill warn">400</span></td>
                        <td>verify</td>
                        <td><code>&quot;please provide valid email and otp&quot;</code></td>
                        <td>Missing <code>email</code> or <code>otp</code> in body.</td>
                        <td>N/A</td>
                        <td>Resolves <code>false</code>*</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill warn">401</span></td>
                        <td>verify</td>
                        <td><code>false</code></td>
                        <td>Wrong, expired (&gt; 5 min), used, or missing OTP.</td>
                        <td>N/A</td>
                        <td>Resolves <code>false</code></td>
                      </tr>
                      <tr>
                        <td><span className="status-pill err">403</span></td>
                        <td>Both</td>
                        <td><code>&quot;please provide a api key&quot;</code></td>
                        <td>Missing <code>apiKey</code> query param.</td>
                        <td>Rejects AxiosError</td>
                        <td>Rejects AxiosError</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill err">403</span></td>
                        <td>Both</td>
                        <td><code>&quot;please provide a valid api key&quot;</code></td>
                        <td>Unknown or replaced API key.</td>
                        <td>Rejects AxiosError</td>
                        <td>Rejects AxiosError</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill err">403</span></td>
                        <td>Both</td>
                        <td><code>&quot;api key suspended&quot;</code></td>
                        <td>Key exists with <code>active: false</code>.</td>
                        <td>Rejects AxiosError</td>
                        <td>Rejects AxiosError</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill err">500</span></td>
                        <td>sendOtp</td>
                        <td><code>&quot;Oops something went wrong...&quot;</code></td>
                        <td>SMTP email delivery or DB failure.</td>
                        <td>Rejects AxiosError</td>
                        <td>N/A</td>
                      </tr>
                      <tr>
                        <td><span className="status-pill err">500</span></td>
                        <td>Both</td>
                        <td><code>&quot;something went wrong&quot;</code> / <code>&quot;something went wrong ....&quot;</code></td>
                        <td>Unexpected middleware or server failure.</td>
                        <td>Rejects AxiosError</td>
                        <td>Resolves <code>false</code>*</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="docs-callout warning">
                <AlertIcon />
                <div>
                  <strong>Two important edge cases in <code>verifyOtp</code> (v2.5.0):</strong>
                  <ul className="docs-list compact">
                    <li><strong>*400 and 500 resolve to <code>false</code>:</strong> Only HTTP <code>403</code> triggers rejection; all other HTTP error statuses return <code>false</code>. Validate email and 6-digit OTP format before calling <code>verifyOtp</code>.</li>
                    <li><strong>Network errors throw <code>TypeError</code>:</strong> If the request fails without a server response (<code>error.response</code> is <code>undefined</code>), reading <code>error.response.status</code> rejects with a <code>TypeError</code> instead of an <code>AxiosError</code>. Always use optional chaining (<code>error?.response?.status</code>).</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'patterns' && (
            <div
              role="tabpanel"
              id="panel-patterns"
              aria-labelledby="tab-patterns"
              className="docs-panel fade-in"
            >
              <div className="docs-block">
                <h3>Defensive SDK Wrapper</h3>
                <p>
                  Copy this helper into your backend so your routes only handle consistent <code>{'{ ok, data | verified | error }'}</code> objects without worrying about string rejections, Axios shapes, or missing <code>error.response</code>.
                </p>
                <CodeBlock id="helper" title="otpHelper.js" code={HELPER_CODE} />
              </div>

              <div className="docs-two-col">
                <div className="docs-info-card">
                  <h3>Operational Limits &amp; Behavior</h3>
                  <ul className="docs-list">
                    <li><strong>OTP format:</strong> 6-digit integer (<code>100000</code>–<code>999999</code>).</li>
                    <li><strong>Expiry window:</strong> 5 minutes (<code>300000</code> ms) from creation.</li>
                    <li><strong>Single-use:</strong> Verified OTP records are deleted immediately.</li>
                    <li><strong>Resend behavior:</strong> Calling <code>sendOtp</code> again deletes the previous code; only the newest OTP works.</li>
                    <li><strong>Storage:</strong> Hashed with <code>bcrypt</code> (12 salt rounds) in MongoDB.</li>
                    <li><strong>Rate limiting:</strong> Not built into the microservice — enforce limits in your own backend.</li>
                    <li><strong>API key lifecycle:</strong> One active key per email; generating a new one deletes the old key.</li>
                    <li><strong>Request limit:</strong> <code>16kb</code> JSON body size; CORS is open (<code>*</code>).</li>
                  </ul>
                </div>

                <div className="docs-info-card">
                  <h3>Production Checklist</h3>
                  <ul className="docs-list">
                    <li>Keep <code>EAZY_OTP_API_KEY</code> in backend environment variables only.</li>
                    <li>Trim emails and validate <code>/^\d{'{6}'}$/</code> before casting OTP to <code>Number</code>.</li>
                    <li>Add a 30–60 second resend cooldown per email/IP to prevent abuse.</li>
                    <li>Cap verification attempts per OTP (for example, 5 tries before forcing a resend).</li>
                    <li>Log <code>403</code> rejections as internal configuration alerts, never as user mistakes.</li>
                    <li>Show a generic <em>&quot;Invalid or expired OTP&quot;</em> message when <code>verifyOtp</code> returns <code>false</code>.</li>
                    <li>Remind users to check spam/junk folders if the email does not arrive immediately.</li>
                    <li>Check <code>typeof error === &quot;string&quot;</code> and <code>error?.response?.status</code> in every <code>catch</code>.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
