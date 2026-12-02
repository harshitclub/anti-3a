"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./VideoProductionShowcase.css";

type StudioModeId = "2d-motion" | "3d-technical" | "ai-avatar";
type LangCode = "EN" | "HI" | "ES" | "AR";

interface StudioModeConfig {
  id: StudioModeId;
  tabLabel: string;
  hudLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  offerings: string[];
  formats: string[];
  timelineClips: {
    v3: string[];
    v2: string[];
  };
  subtitles: Record<LangCode, string>;
}

const STUDIO_MODES: StudioModeConfig[] = [
  {
    id: "2d-motion",
    tabLabel: "2D Motion Explainer",
    hudLabel: "COMP: 2D_MOTION_MASTER // 1920x1080",
    eyebrow: "2D Vector & Kinetic Video Studio",
    title: "2D Animated Explainers & Software Walkthroughs",
    description:
      "We script, illustrate, and animate custom 2D motion graphics, character scenarios, and kinetic UI explainers that simplify complex corporate workflows, compliance rules, and product features.",
    offerings: [
      "Two-column instructional script & custom storyboarding",
      "Bespoke 2D vector illustration, iconography & brand styling",
      "Kinetic typography, UI screen callouts & character rigging",
      "Synchronized AI or human studio voiceover & closed captions",
    ],
    formats: ["MP4 (4K / 1080p)", "SCORM Interactive Video", "SRT / VTT Captions"],
    timelineClips: {
      v3: ["01_INTRO_HOOK", "02_PROCESS_FLOW_ANIM", "03_SCENARIO_CALLOUT"],
      v2: ["KINETIC_TITLES", "BRAND_LOWER_THIRD", "CHAPTER_QUIZ_GATE"],
    },
    subtitles: {
      EN: "Step 2: Verify customer identity protocols before approving the digital transaction.",
      HI: "चरण 2: डिजिटल लेनदेन को स्वीकृत करने से पहले ग्राहक पहचान प्रोटोकॉल सत्यापित करें।",
      ES: "Paso 2: Verifique los protocolos de identidad del cliente antes de aprobar la transacción.",
      AR: "الخطوة 2: تحقق من بروتوكولات هوية العميل قبل الموافقة على المعاملة الرقمية.",
    },
  },
  {
    id: "3d-technical",
    tabLabel: "3D Technical & Industrial",
    hudLabel: "VIEWPORT: 3D_ISO_CAD // SHADED + WIRE",
    eyebrow: "3D Visualization & Spatial Simulation",
    title: "3D Machinery, Safety & Medical Visualization",
    description:
      "High-precision 3D modeling and exploded-view animation for industrial SOPs, Lockout/Tagout (LOTO) safety, cleanroom procedures, and pharmaceutical Mechanisms of Action (MoA).",
    offerings: [
      "3D CAD & equipment modeling with exploded-view cutaways",
      "Zero-risk visual walkthroughs of hazardous machinery & LOTO",
      "Cleanroom aseptic gowning & pharmaceutical MoA animations",
      "Frame-accurate camera orbit, lighting & hazard highlight layers",
    ],
    formats: ["MP4 (4K UHD)", "WebGL / HTML5 Embed", "SCORM 1.2 / xAPI"],
    timelineClips: {
      v3: ["CAM_ORBIT_01", "ROTOR_EXPLODED_VIEW", "LOTO_ISOLATION_SEQ"],
      v2: ["PART_CALLOUT_HUD", "SAFETY_WARNING_OVERLAY", "CHECKLIST_SYNC"],
    },
    subtitles: {
      EN: "Isolate Valve B-14 and verify zero residual hydraulic pressure before maintenance.",
      HI: "रखरखाव से पहले वाल्व B-14 को बंद करें और शून्य हाइड्रोलिक दबाव सत्यापित करें।",
      ES: "Aísle la válvula B-14 y verifique presión hidráulica cero antes del mantenimiento.",
      AR: "اعزل الصمام B-14 وتحقق من انعدام الضغط الهيدروليكي قبل بدء الصيانة.",
    },
  },
  {
    id: "ai-avatar",
    tabLabel: "AI Avatar & Multilingual VO",
    hudLabel: "AI_SYNTH: NEURAL_PRESENTER // 20+ LANG",
    eyebrow: "AI Presenter & Global Dubbing Pipeline",
    title: "AI Presenter Videos & Multilingual Localization",
    description:
      "Scalable AI-assisted video production combining realistic studio presenters, neural voice synthesis, and culturally adapted multilingual dubbing—enabling rapid curriculum updates across 20+ languages.",
    offerings: [
      "AI studio presenter & executive avatar video production",
      "Neural AI voiceovers or native human voice actor dubbing",
      "Lip-sync adaptation & localized on-screen text across 20+ languages",
      "Rapid script-to-video updates when SOPs or policies change",
    ],
    formats: ["MP4 Multi-Language", "Dual-Audio SCORM", "Translated SRT / VTT"],
    timelineClips: {
      v3: ["AI_STUDIO_PRESENTER", "SLIDE_PICTURE_IN_PIC", "KEY_TAKEAWAY_CARD"],
      v2: ["LIP_SYNC_TRACK", "AUTO_SUBS_MULTI_LANG", "POLICY_SIGN_OFF"],
    },
    subtitles: {
      EN: "Welcome to our global onboarding series—available in 20+ localized enterprise languages.",
      HI: "हमारी वैश्विक ऑनबोर्डिंग श्रृंखला में आपका स्वागत है—20+ भाषाओं में उपलब्ध।",
      ES: "Bienvenido a nuestra serie de incorporación global, disponible en más de 20 idiomas.",
      AR: "مرحبًا بكم في سلسلة التأهيل العالمية المتوفرة بأكثر من 20 لغة مؤسسية.",
    },
  },
];

const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "EN", label: "EN" },
  { code: "HI", label: "HI" },
  { code: "ES", label: "ES" },
  { code: "AR", label: "AR" },
];

const WAVE_HEIGHTS = [30, 65, 45, 85, 55, 90, 40, 75, 60, 95, 50, 70, 35, 80, 55, 65, 40, 88, 52, 74, 42, 68, 82, 48];

export default function VideoProductionShowcase() {
  const [activeMode, setActiveMode] = useState<StudioModeId>("2d-motion");
  const [activeLang, setActiveLang] = useState<LangCode>("EN");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(38);
  const [wireframeOverlay, setWireframeOverlay] = useState<boolean>(false);

  const current = STUDIO_MODES.find((m) => m.id === activeMode) || STUDIO_MODES[0];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.2));
    }, 180);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTimecode = (pct: number) => {
    const totalSeconds = Math.floor((pct / 100) * 45);
    const secs = String(totalSeconds).padStart(2, "0");
    const frames = String(Math.floor((pct * 2.4) % 24)).padStart(2, "0");
    return `00:00:${secs}:${frames}`;
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setProgress(Math.round((clickX / rect.width) * 100));
  };

  return (
    <section className="c-vstudio-section" aria-label="2D, 3D and AI Video Production Showcase">
      <div className="c-vstudio-container">
        <div className="c-section-header">
          <span className="c-eyebrow">2D, 3D &amp; AI Video Studio</span>
          <h2 className="c-section-title">
            Interactive 2D, 3D &amp; AI Video Production
          </h2>
          <p className="c-section-subhead">
            From 2D motion explainers and 3D industrial cutaways to AI presenter videos and 20+ language voiceovers—preview how we engineer visual learning for enterprise teams.
          </p>
        </div>

        <div className={`c-vstudio-shell ${isPlaying ? "c-vstudio--playing" : ""}`}>
          {/* Top Studio Toolbar */}
          <div className="c-vstudio-toolbar">
            <div className="c-vstudio-brand">
              <span className="c-vstudio-rec-dot" />
              <span className="c-vstudio-brand-title">
                3A 2D / 3D &amp; AI Video Production Studio
              </span>
            </div>

            {/* Interactive Mode Switcher */}
            <div className="c-vstudio-tabs" role="tablist" aria-label="Video Production Formats">
              {STUDIO_MODES.map((mode) => {
                const isActive = mode.id === activeMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveMode(mode.id);
                      setProgress(18);
                    }}
                    className={`c-vstudio-tab ${isActive ? "c-vstudio-tab--active" : ""}`}
                  >
                    <span>{mode.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <span className="c-vstudio-specs-pill">4K UHD · 60 FPS · AI &amp; STUDIO VO</span>
          </div>

          {/* Main Workspace: Live 16:9 Viewport + Production Offerings Inspector */}
          <div className="c-vstudio-workspace">
            {/* Left: Live Video Production Viewport */}
            <div className="c-vstudio-viewport-pane">
              <div className="c-vstudio-canvas-frame">
                <div className="c-vstudio-safe-guides" />

                <div className="c-vstudio-hud-top">
                  <span className="c-vstudio-hud-tag">{current.hudLabel}</span>
                  <span className="c-vstudio-hud-tc">
                    {isPlaying ? "● LIVE PREVIEW" : "❚❚ PAUSED"} · {formatTimecode(progress)}
                  </span>
                </div>

                {/* Scene 1: 2D Motion Explainer */}
                {activeMode === "2d-motion" && (
                  <svg
                    className="c-vstudio-scene-svg"
                    viewBox="0 0 640 360"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="2D Motion Graphics Explainer Video Preview"
                  >
                    {/* Subtle Studio Grid */}
                    <path d="M0 90H640M0 180H640M0 270H640M160 0V360M320 0V360M480 0V360" stroke="#1e293b" strokeWidth="0.75" strokeOpacity="0.6" />

                    {/* Animated Flow Connector */}
                    <path d="M170 165 L260 165" stroke="#60a5fa" strokeWidth="2.5" className="anim-dash" />
                    <path d="M380 165 L470 165" stroke="#72ac43" strokeWidth="2.5" className="anim-dash" />

                    {/* Card 1: Script & Storyboard */}
                    <g transform="translate(55, 110)" className="anim-float">
                      <rect width="120" height="110" rx="4" fill="#111e38" stroke="#3b82f6" strokeWidth="1.5" />
                      <rect x="0" y="0" width="120" height="22" rx="4" fill="#1e3a8a" />
                      <text x="12" y="15" fill="#bfdbfe" fontSize="9" fontFamily="monospace" fontWeight="700">01 // SCENARIO</text>
                      <rect x="14" y="36" width="92" height="10" rx="2" fill="#334155" />
                      <rect x="14" y="54" width="72" height="8" rx="2" fill="#1e293b" />
                      <rect x="14" y="70" width="84" height="8" rx="2" fill="#1e293b" />
                      <circle cx="96" cy="92" r="8" fill="rgba(96, 165, 250, 0.25)" stroke="#60a5fa" strokeWidth="1.5" />
                    </g>

                    {/* Card 2: Interactive Decision / Vector UI */}
                    <g transform="translate(255, 95)">
                      <rect width="130" height="135" rx="4" fill="#152547" stroke="#60a5fa" strokeWidth="2" />
                      <rect x="0" y="0" width="130" height="24" rx="4" fill="#1d4ed8" />
                      <text x="12" y="16" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="700">02 // VERIFY KYC</text>
                      <circle cx="65" cy="64" r="22" fill="rgba(29, 78, 216, 0.3)" stroke="#93c5fd" strokeWidth="2" className="anim-pulse" />
                      <path d="M56 64 L62 70 L75 57" stroke="#72ac43" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="16" y="100" width="98" height="8" rx="2" fill="#334155" />
                      <rect x="28" y="114" width="74" height="8" rx="2" fill="#1e293b" />
                    </g>

                    {/* Card 3: LMS / Compliance Output */}
                    <g transform="translate(465, 110)" className="anim-float">
                      <rect width="120" height="110" rx="4" fill="#111e38" stroke="#72ac43" strokeWidth="1.5" />
                      <rect x="0" y="0" width="120" height="22" rx="4" fill="rgba(114, 172, 67, 0.25)" />
                      <text x="12" y="15" fill="#bbf7d0" fontSize="9" fontFamily="monospace" fontWeight="700">03 // APPROVED</text>
                      <rect x="16" y="38" width="88" height="28" rx="3" fill="#091326" stroke="#1e293b" />
                      <text x="26" y="56" fill="#72ac43" fontSize="11" fontFamily="monospace" fontWeight="700">PASS · 100%</text>
                      <rect x="16" y="78" width="60" height="8" rx="2" fill="#334155" />
                    </g>

                    {/* Animated Cursor Callout */}
                    <g transform="translate(335, 168)" className="anim-float">
                      <path d="M0 0 L12 18 L6 18 L9 26 L5 28 L2 20 L-3 24 Z" fill="#ffffff" stroke="#060c1a" strokeWidth="1.5" />
                    </g>
                  </svg>
                )}

                {/* Scene 2: 3D Technical & Industrial Isometric Viewport */}
                {activeMode === "3d-technical" && (
                  <svg
                    className="c-vstudio-scene-svg"
                    viewBox="0 0 640 360"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="3D Isometric Technical Simulation Viewport"
                  >
                    {/* Isometric Floor Grid */}
                    <path d="M120 250 L320 150 L520 250 L320 350 Z" fill="rgba(15, 29, 58, 0.55)" stroke="#1e293b" strokeWidth="1" />
                    <path d="M170 275 L370 175 M220 300 L420 200 M270 325 L470 225" stroke="#1e293b" strokeWidth="0.75" />
                    <path d="M170 225 L370 325 M220 200 L420 300 M270 175 L470 275" stroke="#1e293b" strokeWidth="0.75" />

                    {/* 3D Isometric Base Housing */}
                    <g transform="translate(320, 210)">
                      {/* Bottom Block */}
                      <polygon points="0,-35 90,10 0,55 -90,10" fill={wireframeOverlay ? "none" : "#1e3a8a"} stroke="#60a5fa" strokeWidth="1.5" />
                      <polygon points="-90,10 0,55 0,90 -90,45" fill={wireframeOverlay ? "none" : "#0f224a"} stroke="#3b82f6" strokeWidth="1.5" />
                      <polygon points="90,10 0,55 0,90 90,45" fill={wireframeOverlay ? "none" : "#172e66"} stroke="#3b82f6" strokeWidth="1.5" />
                    </g>

                    {/* 3D Exploded Upper Rotor Assembly (Floating) */}
                    <g transform="translate(320, 125)" className="anim-float">
                      {/* Cylinder / Turbine Core */}
                      <ellipse cx="0" cy="24" rx="52" ry="24" fill={wireframeOverlay ? "none" : "#1e293b"} stroke="#60a5fa" strokeWidth="1.5" />
                      <path d="M-52 -12 L-52 24 M52 -12 L52 24" stroke="#60a5fa" strokeWidth="1.5" />
                      <ellipse cx="0" cy="-12" rx="52" ry="24" fill={wireframeOverlay ? "none" : "#2563eb"} fillOpacity={wireframeOverlay ? "0" : "0.45"} stroke="#93c5fd" strokeWidth="1.75" />
                      {/* Inner Shaft */}
                      <ellipse cx="0" cy="-12" rx="18" ry="8" fill="#091124" stroke="#72ac43" strokeWidth="2" className="anim-pulse" />
                    </g>

                    {/* Vertical Exploded Assembly Guide Lines */}
                    <line x1="320" y1="150" x2="320" y2="205" stroke="#72ac43" strokeWidth="1.5" className="anim-dash" />

                    {/* 3D Component Callout Pins */}
                    <g transform="translate(95, 92)">
                      <rect width="142" height="36" rx="2" fill="rgba(6, 12, 26, 0.88)" stroke="#60a5fa" strokeWidth="1" />
                      <text x="10" y="15" fill="#93c5fd" fontSize="9" fontFamily="monospace" fontWeight="700">PART_01 // ROTOR CORE</text>
                      <text x="10" y="28" fill="#cbd5e1" fontSize="9">Exploded clearance: 42mm</text>
                      <line x1="142" y1="18" x2="176" y2="28" stroke="#60a5fa" strokeWidth="1.2" />
                      <circle cx="176" cy="28" r="3" fill="#60a5fa" />
                    </g>

                    <g transform="translate(415, 195)">
                      <rect width="155" height="36" rx="2" fill="rgba(6, 12, 26, 0.88)" stroke="#72ac43" strokeWidth="1" />
                      <text x="10" y="15" fill="#86efac" fontSize="9" fontFamily="monospace" fontWeight="700">VALVE B-14 // LOTO LOCK</text>
                      <text x="10" y="28" fill="#cbd5e1" fontSize="9">Zero-energy state verified</text>
                      <line x1="0" y1="18" x2="-40" y2="18" stroke="#72ac43" strokeWidth="1.2" />
                      <circle cx="-40" cy="18" r="3" fill="#72ac43" />
                    </g>

                    {/* 3D XYZ Axis Gizmo */}
                    <g transform="translate(48, 285)">
                      <line x1="0" y1="0" x2="0" y2="-26" stroke="#60a5fa" strokeWidth="2" />
                      <text x="-3" y="-30" fill="#60a5fa" fontSize="9" fontFamily="monospace" fontWeight="700">Z</text>
                      <line x1="0" y1="0" x2="24" y2="12" stroke="#72ac43" strokeWidth="2" />
                      <text x="27" y="16" fill="#72ac43" fontSize="9" fontFamily="monospace" fontWeight="700">X</text>
                      <line x1="0" y1="0" x2="-24" y2="12" stroke="#f87171" strokeWidth="2" />
                      <text x="-34" y="16" fill="#f87171" fontSize="9" fontFamily="monospace" fontWeight="700">Y</text>
                    </g>
                  </svg>
                )}

                {/* Scene 3: AI Avatar & Multilingual Voiceover Studio */}
                {activeMode === "ai-avatar" && (
                  <svg
                    className="c-vstudio-scene-svg"
                    viewBox="0 0 640 360"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="AI Studio Presenter and Multilingual Dubbing Preview"
                  >
                    {/* Studio Backdrop */}
                    <rect x="40" y="48" width="240" height="236" rx="4" fill="#111e38" stroke="#263554" strokeWidth="1.5" />
                    <circle cx="160" cy="128" r="38" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.75" />
                    <path d="M104 252 C104 202, 216 202, 216 252" fill="#1d4ed8" fillOpacity="0.45" stroke="#60a5fa" strokeWidth="1.75" />
                    {/* Face Silhouette Detail */}
                    <circle cx="160" cy="122" r="18" fill="#93c5fd" fillOpacity="0.25" />
                    <path d="M132 162 C142 152, 178 152, 188 162" stroke="#93c5fd" strokeWidth="1.5" />
                    {/* AI Lip-Sync Target Box */}
                    <rect x="132" y="96" width="56" height="58" rx="2" stroke="#72ac43" strokeWidth="1" strokeDasharray="3 3" className="anim-pulse" />
                    <text x="54" y="70" fill="#86efac" fontSize="9" fontFamily="monospace" fontWeight="700">● AI PRESENTER // LIP-SYNC</text>

                    {/* Right Side: Neural Audio & Multilingual Slide Sync */}
                    <g transform="translate(305, 48)">
                      <rect width="295" height="124" rx="4" fill="#0f1d38" stroke="#334155" strokeWidth="1.5" />
                      <text x="16" y="24" fill="#93c5fd" fontSize="9.5" fontFamily="monospace" fontWeight="700">NEURAL VOICE SYNTHESIS // {activeLang}</text>

                      {/* Animated Voice Waveform Bars */}
                      {WAVE_HEIGHTS.slice(0, 18).map((h, i) => (
                        <rect
                          key={i}
                          x={16 + i * 14.5}
                          y={88 - h * 0.45}
                          width="8"
                          height={h * 0.45}
                          rx="1.5"
                          fill={i % 3 === 0 ? "#72ac43" : "#60a5fa"}
                          className="anim-wave"
                          style={{ animationDelay: `${(i % 6) * 0.12}s` }}
                        />
                      ))}

                      <text x="16" y="110" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                        VOICE: STUDIO NEURAL · 48kHz WAV · 0ms DRIFT
                      </text>
                    </g>

                    {/* Multilingual Slide Deck Sync */}
                    <g transform="translate(305, 188)">
                      <rect width="295" height="96" rx="4" fill="#111e38" stroke="#1e293b" strokeWidth="1.5" />
                      <text x="16" y="24" fill="#e2e8f0" fontSize="10" fontWeight="700">ON-SCREEN SLIDE SYNC ({activeLang})</text>
                      <rect x="16" y="38" width="210" height="10" rx="2" fill="#334155" />
                      <rect x="16" y="56" width="165" height="10" rx="2" fill="#1e293b" />
                      <rect x="16" y="74" width="90" height="10" rx="2" fill="rgba(114, 172, 67, 0.35)" />
                    </g>
                  </svg>
                )}

                {/* Lower Third Synchronized Subtitle */}
                <div className="c-vstudio-subtitle-bar">
                  <span className="c-vstudio-subtitle-text">{current.subtitles[activeLang]}</span>
                  <span className="c-vstudio-lang-tag">CC · {activeLang}</span>
                </div>
              </div>

              {/* Transport Controls */}
              <div className="c-vstudio-controls">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="c-vstudio-play-btn"
                  aria-label={isPlaying ? "Pause preview" : "Play preview"}
                >
                  {isPlaying ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  )}
                </button>

                <div className="c-vstudio-scrubber-wrap">
                  <div
                    className="c-vstudio-scrubber-track"
                    onClick={handleTrackClick}
                    role="slider"
                    aria-label="Video preview timeline"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress)}
                    tabIndex={0}
                  >
                    <div className="c-vstudio-scrubber-fill" style={{ width: `${progress}%` }} />
                  </div>
                  <div className="c-vstudio-scrubber-labels">
                    <span>00:00:00:00</span>
                    <span>CLICK TIMELINE TO SCRUB</span>
                    <span>00:00:45:00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Inspector & Service Offerings */}
            <div className="c-vstudio-inspector">
              <span className="c-vstudio-inspector-eyebrow">{current.eyebrow}</span>
              <h3 className="c-vstudio-inspector-title">{current.title}</h3>
              <p className="c-vstudio-inspector-desc">{current.description}</p>

              {/* Contextual Interactive Sub-Control */}
              {activeMode === "3d-technical" ? (
                <div className="c-vstudio-subbar">
                  <span className="c-vstudio-subbar-label">3D Viewport Render Pass</span>
                  <div className="c-vstudio-pill-group">
                    <button
                      type="button"
                      onClick={() => setWireframeOverlay(false)}
                      className={`c-vstudio-mini-btn ${!wireframeOverlay ? "c-vstudio-mini-btn--active" : ""}`}
                    >
                      Shaded + Cutaway
                    </button>
                    <button
                      type="button"
                      onClick={() => setWireframeOverlay(true)}
                      className={`c-vstudio-mini-btn ${wireframeOverlay ? "c-vstudio-mini-btn--active" : ""}`}
                    >
                      CAD Wireframe
                    </button>
                  </div>
                </div>
              ) : (
                <div className="c-vstudio-subbar">
                  <span className="c-vstudio-subbar-label">Preview Caption &amp; Dubbing Language</span>
                  <div className="c-vstudio-pill-group">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => setActiveLang(lang.code)}
                        className={`c-vstudio-mini-btn ${activeLang === lang.code ? "c-vstudio-mini-btn--active" : ""}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="c-vstudio-offer-title">What We Produce &amp; Deliver:</div>
              <ul className="c-vstudio-offer-list">
                {current.offerings.map((item, idx) => (
                  <li key={idx} className="c-vstudio-offer-item">
                    <span className="c-vstudio-check">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="c-vstudio-formats">
                {current.formats.map((fmt) => (
                  <span key={fmt} className="c-vstudio-format-badge">
                    {fmt}
                  </span>
                ))}
              </div>

              <Link
                href={`/contact?subject=${encodeURIComponent(current.tabLabel + " Production")}`}
                className="c-vstudio-cta-btn"
              >
                Request {current.tabLabel} Scope →
              </Link>
            </div>
          </div>

          {/* Bottom NLE Multi-Track Timeline */}
          <div className="c-vstudio-timeline" aria-hidden="true">
            <div className="c-vstudio-track-row">
              <span className="c-vstudio-track-label">V3 // VISUAL</span>
              <div className="c-vstudio-track-lane">
                {current.timelineClips.v3.map((clip, i) => (
                  <div
                    key={clip}
                    className="c-vstudio-clip c-vstudio-clip--video"
                    style={{ flex: i === 1 ? 1.6 : 1 }}
                  >
                    {clip}
                  </div>
                ))}
              </div>
            </div>

            <div className="c-vstudio-track-row">
              <span className="c-vstudio-track-label">V2 // AI &amp; SUBS</span>
              <div className="c-vstudio-track-lane">
                {current.timelineClips.v2.map((clip, i) => (
                  <div
                    key={clip}
                    className="c-vstudio-clip c-vstudio-clip--ai"
                    style={{ flex: i === 0 ? 1.4 : 1 }}
                  >
                    {clip}
                  </div>
                ))}
              </div>
            </div>

            <div className="c-vstudio-track-row">
              <span className="c-vstudio-track-label">A1 // VOICEOVER</span>
              <div className="c-vstudio-track-lane">
                <div className="c-vstudio-wave-bars">
                  {WAVE_HEIGHTS.map((h, idx) => (
                    <span
                      key={idx}
                      className="c-vstudio-wave-bar"
                      style={{ height: `${Math.max(20, h * 0.14)}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
