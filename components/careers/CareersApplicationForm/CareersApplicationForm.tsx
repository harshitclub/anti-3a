"use client";

import React, { useState } from "react";
import "./CareersApplicationForm.css";

const ROLE_GROUPS = [
  {
    group: "Technology & Engineering (B.Tech / M.Tech / BCA / MCA)",
    roles: [
      "Software & Web Developer (B.Tech / BCA / MCA)",
      "Front-End & eLearning Engineer (HTML5 / React / JavaScript)",
      "Cloud, DevOps & Systems Associate (B.Tech / M.Tech)",
      "Data & Analytics Associate (BCA / MCA / B.Tech)",
      "Technical Corporate Trainer Trainee (B.Tech / M.Tech / MCA)",
      "QA & Software Conformance Specialist (BCA / B.Tech)",
    ],
  },
  {
    group: "Management, Operations & Business (BBA / MBA)",
    roles: [
      "Business Development & Enterprise Client Relations (BBA / MBA)",
      "Project Coordinator & Delivery Operations (MBA / BBA)",
      "Human Resources (HR) & Talent Acquisition (BBA / MBA)",
      "Corporate Training Program Operations Executive (MBA / BBA)",
      "Digital Marketing & Corporate Brand Communications (BBA / MBA)",
    ],
  },
  {
    group: "Core Digital Learning & Creative Studio",
    roles: [
      "Instructional Designer & Curriculum Architect",
      "eLearning Authoring Specialist (Articulate Storyline / Rise)",
      "2D & 3D Motion Graphics Animator & Visual Storyteller",
      "Corporate Master Trainer (Executive & Leadership Tracks)",
    ],
  },
  {
    group: "Fresh Graduate Trainees & Internships",
    roles: [
      "Graduate Engineer Trainee - GET (B.Tech / BCA / MCA Fresher)",
      "Management Trainee - MT (BBA / MBA Fresher)",
      "Summer / Winter Corporate Internship (Any Stream)",
      "General Open Application (Unlisted Discipline)",
    ],
  },
];

export default function CareersApplicationForm() {
  const [selectedDiscipline, setSelectedDiscipline] = useState(
    "Software & Web Developer (B.Tech / BCA / MCA)"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [qualification, setQualification] = useState("B.Tech / B.E.");
  const [experience, setExperience] = useState("Fresher / Entry-Level (0 Years)");
  const [noticePeriod, setNoticePeriod] = useState("Immediate");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [fileName, setFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean network dispatch
    setTimeout(() => {
      const generatedRef = `3A-TALENT-${Math.floor(10000 + Math.random() * 90000)}`;
      setSubmittedRef(generatedRef);
      setIsSubmitting(false);
    }, 600);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <div id="apply-form" className="c-careers-form-card">
      <div className="c-careers-form-header">
        <span className="c-careers-form-eyebrow">Direct Talent Intake</span>
        <h3 className="c-careers-form-title">Submit Your Candidate Profile</h3>
        <p className="c-careers-form-subhead">
          We welcome fresh graduates and experienced professionals across BBA, MBA, B.Tech, M.Tech, BCA, MCA, and creative disciplines. We review every profile carefully and respond within 48 business hours.
        </p>
      </div>

      {submittedRef ? (
        <div className="c-careers-success-card">
          <div className="c-careers-success-icon">✓</div>
          <h4 className="c-careers-success-title">Application Submitted Successfully</h4>
          <p className="c-careers-success-desc">
            Thank you, <strong>{fullName}</strong>. Your candidate file for <strong>{selectedDiscipline}</strong> has been received by our talent acquisition team.
          </p>
          <div className="c-careers-success-ref">
            Application ID: <span style={{ color: "var(--color-primary)" }}>{submittedRef}</span>
          </div>
          <div>
            <button
              type="button"
              onClick={() => {
                setSubmittedRef(null);
                setFullName("");
                setEmail("");
                setPhone("");
                setLocation("");
                setFileName("");
                setCoverNote("");
                setPortfolioUrl("");
              }}
              className="c-careers-reset-btn"
            >
              Submit Another Profile
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="c-careers-form-grid">
            {/* Position / Discipline Selection with Grouping */}
            <div className="c-careers-form-full c-careers-field-group">
              <label className="c-careers-label">
                <span>Role / Area of Interest <span className="c-careers-required">*</span></span>
              </label>
              <select
                className="c-careers-select"
                value={selectedDiscipline}
                onChange={(e) => setSelectedDiscipline(e.target.value)}
                required
              >
                {ROLE_GROUPS.map((rg) => (
                  <optgroup key={rg.group} label={rg.group}>
                    {rg.roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Full Name */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Full Name <span className="c-careers-required">*</span></span>
              </label>
              <input
                type="text"
                className="c-careers-input"
                placeholder="e.g. Priya Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            {/* Email Address */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Email Address <span className="c-careers-required">*</span></span>
              </label>
              <input
                type="email"
                className="c-careers-input"
                placeholder="e.g. priya.sharma@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Phone Number */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Phone Number <span className="c-careers-required">*</span></span>
              </label>
              <input
                type="tel"
                className="c-careers-input"
                placeholder="e.g. +91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {/* Current Location */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Current Location / City <span className="c-careers-required">*</span></span>
              </label>
              <input
                type="text"
                className="c-careers-input"
                placeholder="e.g. New Delhi, Bengaluru, Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            {/* Highest Qualification */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Highest Qualification <span className="c-careers-required">*</span></span>
              </label>
              <select
                className="c-careers-select"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                required
              >
                <option value="B.Tech / B.E.">B.Tech / B.E. (Computer Science, IT, Electronics, etc.)</option>
                <option value="M.Tech / M.E.">M.Tech / M.E.</option>
                <option value="BCA">BCA (Bachelor of Computer Applications)</option>
                <option value="MCA">MCA (Master of Computer Applications)</option>
                <option value="BBA">BBA (Bachelor of Business Administration)</option>
                <option value="MBA / PGDM">MBA / PGDM (Marketing, HR, Ops, Finance)</option>
                <option value="B.Sc / M.Sc">B.Sc / M.Sc (IT / Computer Science / Media)</option>
                <option value="Other Degree">Other Degree / Diploma</option>
              </select>
            </div>

            {/* Total Experience (Freshers Welcome) */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Experience Level <span className="c-careers-required">*</span></span>
              </label>
              <select
                className="c-careers-select"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                <option value="Fresher / Entry-Level (0 Years)">Fresher / Entry-Level (0 Years)</option>
                <option value="0–1 Year">0–1 Year (Internship / Junior)</option>
                <option value="1–2 Years">1–2 Years</option>
                <option value="3–5 Years">3–5 Years</option>
                <option value="6–9 Years">6–9 Years</option>
                <option value="10+ Years">10+ Years</option>
              </select>
            </div>

            {/* Notice Period */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>Availability / Notice Period <span className="c-careers-required">*</span></span>
              </label>
              <select
                className="c-careers-select"
                value={noticePeriod}
                onChange={(e) => setNoticePeriod(e.target.value)}
              >
                <option value="Immediate">Immediate / Fresher Ready to Join</option>
                <option value="15 Days">15 Days</option>
                <option value="30 Days">30 Days</option>
                <option value="60+ Days">60+ Days</option>
                <option value="Student / Final Year">Currently in Final Year / College</option>
              </select>
            </div>

            {/* Portfolio / LinkedIn / GitHub URL */}
            <div className="c-careers-field-group">
              <label className="c-careers-label">
                <span>LinkedIn or GitHub / Portfolio URL</span>
              </label>
              <input
                type="url"
                className="c-careers-input"
                placeholder="https://linkedin.com/in/username or https://github.com/..."
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
              />
            </div>

            {/* Resume Upload / File Zone */}
            <div className="c-careers-form-full c-careers-field-group">
              <label className="c-careers-label">
                <span>Resume / CV (PDF, DOCX)</span>
              </label>
              <div className="c-careers-file-zone">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="c-careers-file-input"
                  onChange={handleFileChange}
                />
                <div className="c-careers-file-label">
                  <div className="c-careers-file-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </div>
                  <div>
                    {fileName ? (
                      <span className="c-careers-file-name">Selected: {fileName}</span>
                    ) : (
                      <span>Click or drag your resume here (Max 10MB)</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Cover Note / Brief Skills */}
            <div className="c-careers-form-full c-careers-field-group">
              <label className="c-careers-label">
                <span>Brief Note or Key Skills Summary</span>
              </label>
              <textarea
                className="c-careers-textarea"
                placeholder="Freshers: mention your college, degree, key coursework or projects. Experienced: highlight key tools (e.g. React, Python, Storyline, HRMS, CRM, Cloud)..."
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="c-careers-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting Application..." : "Submit Candidate Application →"}
          </button>

          <p className="c-careers-privacy-note">
            Your candidate information is kept strictly confidential under our data protection guidelines.
          </p>
        </form>
      )}
    </div>
  );
}
