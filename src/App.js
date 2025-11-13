import React from 'react';
import './App.css';

// Header Component
const Header = () => (
  <header className="header">
    <div className="container">
      <h1 className="header-title">Symptom Storyteller</h1>
      <p className="header-subtitle">AI-Powered Clinical Workflow System</p>
    </div>
  </header>
);

// Badge Component
const Badge = ({ children, variant = 'secondary' }) => (
  <span className={`badge badge-${variant}`}>{children}</span>
);

// Progress Bar Component
const ProgressBar = ({ value, label, variant = 'primary' }) => (
  <div className="progress-bar-container">
    <div 
      className={`progress-bar progress-bar-${variant}`}
      style={{ width: `${value}%` }}
    >
      <span className="progress-label">{label}</span>
    </div>
  </div>
);

// Alert Box Component
const AlertBox = ({ icon, title, children, variant = 'info' }) => (
  <div className={`alert-box alert-${variant}`}>
    <div className="alert-icon">{icon}</div>
    <div className="alert-content">
      <strong>{title}</strong>
      {children && <p>{children}</p>}
    </div>
  </div>
);

// Card Component
const Card = ({ title, badge, children, step }) => (
  <div className="card">
    <div className="card-header">
      <div className="card-header-left">
        <span className="step-number">{step}</span>
        <h3 className="card-title">{title}</h3>
      </div>
      {badge && <Badge variant={badge.variant}>{badge.text}</Badge>}
    </div>
    <div className="card-body">
      {children}
    </div>
  </div>
);

// Step 1: Book Appointment
const BookAppointment = () => (
  <Card 
    step="1"
    title="Book an Appointment" 
    badge={{ text: 'Patient View', variant: 'secondary' }}
  >
    <div className="form-grid">
      <div className="form-group">
        <label>Select Doctor</label>
        <input 
          type="text" 
          className="form-input" 
          value="Dr. Evelyn Reed (Cardiology)" 
          disabled 
        />
      </div>
      <div className="form-group">
        <label>Select Date & Time</label>
        <input 
          type="text" 
          className="form-input" 
          value="November 4, 2025 - 10:30 AM" 
          disabled 
        />
      </div>
    </div>
    <button className="btn btn-primary" disabled>
      📅 Book Appointment
    </button>
  </Card>
);

// Step 2: Symptom Input
const SymptomInput = () => (
  <Card 
    step="2"
    title="Patient Symptom Input" 
    badge={{ text: 'Patient View', variant: 'secondary' }}
  >
    <div className="form-group">
      <label className="form-label-bold">Patient's Description (from Speech-to-Text):</label>
      <textarea 
        className="form-textarea" 
        rows="3" 
        disabled
        value={`"Ugh, I don't know... my head is just killing me. It's like, sharp. And my stomach feels awful, like right after I ate. I've been so stressed... and I'm dizzy. Yeah, really dizzy when I stand up."`}
      />
    </div>

    <div className="form-group">
      <label className="form-label-bold">LLM-Organized Summary (For Doctor):</label>
      <div className="llm-output">
        <strong>Patient reports 3 primary symptoms:</strong>
        <ul>
          <li><strong>Headache:</strong> Described as "sharp."</li>
          <li><strong>Stomach Discomfort:</strong> Onset was "right after eating."</li>
          <li><strong>Dizziness:</strong> Occurs "when standing up."</li>
        </ul>
        <strong>Context:</strong> Patient mentions feeling "so stressed."
      </div>
    </div>
  </Card>
);

// Step 3: Clarifying Questions
const ClarifyingQuestions = () => (
  <Card 
    step="3"
    title="LLM Clarifying Questions" 
    badge={{ text: 'Patient View', variant: 'secondary' }}
  >
    <p className="section-intro">To help your doctor, the system has a few follow-up questions:</p>
    <div className="questions-list">
      <div className="question-item">
        <p className="question-text">1. On a scale of 1-10, how severe is your "sharp headache"?</p>
        <input 
          type="text" 
          className="form-input-sm" 
          value="Patient Answer: 8" 
          disabled 
        />
      </div>
      <div className="question-item">
        <p className="question-text">2. When you say "dizzy," does the room feel like it's spinning, or do you feel light-headed?</p>
        <input 
          type="text" 
          className="form-input-sm" 
          value="Patient Answer: Light-headed, definitely." 
          disabled 
        />
      </div>
    </div>
  </Card>
);

// Step 4: Clinical Analysis
const ClinicalAnalysis = () => (
  <Card 
    step="4"
    title="Clinical Analysis" 
    badge={{ text: 'Doctor View', variant: 'primary' }}
  >
    <div className="risk-score-section">
      <h4 className="risk-score-title">ML-Generated Risk Score: 7.5 / 10</h4>
      <ProgressBar value={75} label="7.5 (High Risk)" variant="danger" />
    </div>

    <div className="divider" />

    <div className="analysis-grid">
      <div className="analysis-column">
        <h5 className="section-subtitle">⚠️ ML-Derived Alerts</h5>
        <AlertBox 
          icon="⚠️" 
          title="Patient History Match:" 
          variant="warning"
        >
          Patient has a history of Hypertension.
        </AlertBox>
        <AlertBox 
          icon="⚠️" 
          title="High-Risk Symptom Combo:" 
          variant="warning"
        >
          "Sharp headache" (Severity 8/10) + "Light-headed when standing" (Postural Dizziness) + History of Hypertension.
        </AlertBox>
      </div>
      
      <div className="analysis-column">
        <h5 className="section-subtitle">💡 LLM-Derived Highlights</h5>
        <div className="llm-output">
          <blockquote>
            Patient correlates symptoms with high stress and a recent meal. The primary complaint appears to be the "sharp headache," but the postural dizziness is a significant secondary factor.
          </blockquote>
        </div>
      </div>
    </div>

    <div className="divider" />

    <div className="form-group">
      <h5 className="section-subtitle">Related Medical Terms</h5>
      <div className="tags-container">
        <span className="tag">Orthostatic Hypotension</span>
        <span className="tag">Hypertensive Crisis</span>
        <span className="tag">Gastritis</span>
      </div>
    </div>

    <div className="form-group">
      <h5 className="section-subtitle">Schedule Follow-up</h5>
      <div className="button-group">
        <button className="btn btn-outline">After 2 Days</button>
        <button className="btn btn-outline">After 1 Week</button>
        <button className="btn btn-outline">After 1 Month</button>
      </div>
    </div>
  </Card>
);

// Step 5: Prescription
const Prescription = () => (
  <Card 
    step="5"
    title="Doctor's Prescription" 
    badge={{ text: 'Doctor View', variant: 'primary' }}
  >
    <p className="info-text">This section is manually filled by the doctor, not AI-generated.</p>
    <div className="form-grid">
      <div className="form-group">
        <label>Drug Name</label>
        <input 
          type="text" 
          className="form-input" 
          value="Lisinopril (10mg)" 
          disabled 
        />
      </div>
      <div className="form-group">
        <label>Dosage</label>
        <input 
          type="text" 
          className="form-input" 
          value="1 tablet per day, in the morning" 
          disabled 
        />
      </div>
    </div>
    <button className="btn btn-success" disabled>
      📤 Send Prescription to Patient & Pharmacy
    </button>
  </Card>
);

// Step 6: Consultation Summary
const ConsultationSummary = () => (
  <Card step="6" title="Consultation Summary (Saved to History)">
    <div className="form-group">
      <label className="form-label-bold">A summary of this consultation is generated and saved for future reference:</label>
      <textarea 
        className="form-textarea summary-textarea" 
        rows="12" 
        disabled
        value={`--- CONSULTATION SUMMARY ---
Patient: John Doe (ID: 45A-882)
Provider: Dr. Evelyn Reed
Date: 2025-11-04

Chief Complaints:
- Sharp headache (8/10 severity)
- Stomach discomfort after eating
- Dizziness (light-headedness) when standing

System Analysis:
- Patient History: Hypertension
- ML Risk Score: 7.5/10 (High)
- Key Alerts: Postural dizziness combined with known hypertension.

Outcome:
- Doctor's Action: Prescribed Lisinopril (10mg), 1/day.
- Follow-up: Scheduled for 1 week.`}
      />
    </div>
    <button className="btn btn-secondary">
      📥 Download Summary
    </button>
  </Card>
);

// Footer Component
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <p>© 2025 Symptom Storyteller. AI-powered healthcare workflow system.</p>
    </div>
  </footer>
);

// Main App Component
function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          <BookAppointment />
          <SymptomInput />
          <ClarifyingQuestions />
          <ClinicalAnalysis />
          <Prescription />
          <ConsultationSummary />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;