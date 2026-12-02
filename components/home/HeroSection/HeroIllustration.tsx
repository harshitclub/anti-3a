"use client";

import "./HeroIllustration.css";

export default function HeroIllustration() {
  return (
    <div className="c-hero-art">
      <svg
        viewBox="0 0 620 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="c-hero-art__svg"
        aria-label="3A Learning Solutions Custom Digital Learning Architecture"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="art-bg-glow" x1="100" y1="50" x2="520" y2="450" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1d4ed8" stopOpacity="0.12" />
            <stop offset="0.5" stopColor="#0d9488" stopOpacity="0.08" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.03" />
          </linearGradient>

          <linearGradient id="art-card-grad" x1="0" y1="0" x2="380" y2="280" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#f8fafc" />
          </linearGradient>

          <linearGradient id="art-blue-grad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#1d4ed8" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>

          <linearGradient id="art-teal-grad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#0d9488" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>

          <linearGradient id="art-dark-grad" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#0f172a" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="art-accent-grad" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#1d4ed8" />
            <stop offset="0.5" stopColor="#0d9488" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>

          {/* Shadows */}
          <filter id="art-drop-shadow" x="-10%" y="-10%" width="125%" height="130%" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#0f172a" floodOpacity="0.10" />
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.05" />
          </filter>

          <filter id="art-pill-shadow" x="-20%" y="-20%" width="140%" height="150%" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Ambient Radial Mesh & Network Lines */}
        <circle cx="310" cy="240" r="210" fill="url(#art-bg-glow)" />

        {/* Technical Circuit & Architectural Grid Lines */}
        <g stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" opacity="0.6">
          <line x1="80" y1="240" x2="540" y2="240" />
          <line x1="310" y1="60" x2="310" y2="440" />
          <circle cx="310" cy="240" r="140" fill="none" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="310" cy="240" r="210" fill="none" strokeWidth="1" strokeDasharray="6 6" />
        </g>

        {/* Decorative Circuit Nodes */}
        <circle cx="170" cy="240" r="4" fill="#1d4ed8" />
        <circle cx="450" cy="240" r="4" fill="#0d9488" />
        <circle cx="310" cy="100" r="4" fill="#3b82f6" />
        <circle cx="310" cy="380" r="4" fill="#10b981" />

        {/* ========================================================
            CENTRAL LEARNING ARCHITECTURE DISPLAY (Main Screen)
            ======================================================== */}
        <g filter="url(#art-drop-shadow)">
          {/* Device Chassis */}
          <rect
            x="110"
            y="70"
            width="400"
            height="310"
            rx="12"
            fill="url(#art-card-grad)"
            stroke="#e2e8f0"
            strokeWidth="2"
          />

          {/* Top Window Navigation Bar */}
          <rect x="110" y="70" width="400" height="38" rx="12" fill="url(#art-dark-grad)" />
          {/* Square bottom corners for header bar */}
          <rect x="110" y="96" width="400" height="12" fill="#1e293b" />

          {/* Window Action Dots */}
          <circle cx="132" cy="89" r="4.5" fill="#ef4444" />
          <circle cx="147" cy="89" r="4.5" fill="#f59e0b" />
          <circle cx="162" cy="89" r="4.5" fill="#10b981" />

          {/* Simulated Title / Path */}
          <rect x="185" y="81" width="190" height="16" rx="4" fill="#334155" />
          <text x="195" y="93" fill="#94a3b8" fontSize="9" fontFamily="monospace" fontWeight="600">
            3A::COURSEWARE_STUDIO_v4
          </text>

          {/* Studio Live Pill */}
          <rect x="420" y="80" width="76" height="18" rx="3" fill="#065f46" />
          <circle cx="430" cy="89" r="3" fill="#34d399" />
          <text x="438" y="92.5" fill="#a7f3d0" fontSize="8.5" fontWeight="700" letterSpacing="0.05em">
            SCORM 2004
          </text>

          {/* Internal Canvas: Interactive Course Flowchart & Branching Trees */}
          {/* Left Sub-Panel: Instructional Hierarchy */}
          <rect x="130" y="122" width="105" height="236" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="140" y="136" width="65" height="10" rx="2" fill="#1e293b" />
          <rect x="140" y="152" width="85" height="5" rx="1" fill="#e2e8f0" />

          {/* Tree Modules */}
          <g>
            <rect x="140" y="168" width="85" height="34" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <rect x="148" y="176" width="45" height="7" rx="2" fill="#1d4ed8" />
            <rect x="148" y="187" width="60" height="4" rx="1" fill="#93c5fd" />

            <rect x="140" y="210" width="85" height="34" rx="4" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
            <rect x="148" y="218" width="55" height="7" rx="2" fill="#0d9488" />
            <rect x="148" y="229" width="65" height="4" rx="1" fill="#5eead4" />

            <rect x="140" y="252" width="85" height="34" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="148" y="260" width="40" height="7" rx="2" fill="#64748b" />
            <rect x="148" y="271" width="55" height="4" rx="1" fill="#cbd5e1" />

            <rect x="140" y="294" width="85" height="34" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="148" y="302" width="50" height="7" rx="2" fill="#64748b" />
            <rect x="148" y="313" width="45" height="4" rx="1" fill="#cbd5e1" />
          </g>

          {/* Right Main Stage: Interactive Decision Simulation */}
          <rect x="245" y="122" width="245" height="236" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

          {/* Scenario Banner */}
          <rect x="260" y="136" width="140" height="8" rx="2" fill="#0f172a" />
          <rect x="260" y="150" width="215" height="5" rx="1" fill="#cbd5e1" />
          <rect x="260" y="159" width="180" height="5" rx="1" fill="#e2e8f0" />

          {/* Branching Tree Nodes Diagram Inside Stage */}
          <g>
            {/* Start Node */}
            <circle cx="367" cy="190" r="14" fill="#1d4ed8" />
            <text x="367" y="194" fill="#ffffff" fontSize="9" fontWeight="800" textAnchor="middle">01</text>

            {/* Connecting Lines */}
            <path d="M357 202 L310 240" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M377 202 L424 240" stroke="#10b981" strokeWidth="2" />

            {/* Decision A (Pathways) */}
            <rect x="275" y="235" width="70" height="38" rx="4" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.5" />
            <text x="310" y="250" fill="#991b1b" fontSize="8" fontWeight="700" textAnchor="middle">Branch A</text>
            <text x="310" y="262" fill="#b91c1c" fontSize="7" textAnchor="middle">Error SOP</text>

            {/* Decision B (Optimal Remediation) */}
            <rect x="389" y="235" width="70" height="38" rx="4" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
            <text x="424" y="250" fill="#166534" fontSize="8" fontWeight="800" textAnchor="middle">Branch B ✓</text>
            <text x="424" y="262" fill="#15803d" fontSize="7" textAnchor="middle">Mastery Path</text>

            {/* Final Target Node */}
            <path d="M424 273 L367 310" stroke="#10b981" strokeWidth="2" />
            <rect x="330" y="302" width="74" height="24" rx="4" fill="url(#art-blue-grad)" />
            <text x="367" y="318" fill="#ffffff" fontSize="8" fontWeight="800" textAnchor="middle">xAPI Emit</text>
          </g>

          {/* Waveform Telemetry Strip */}
          <path
            d="M260 342 Q280 334 300 342 T340 342 T380 330 T420 346 T460 338 T490 342"
            fill="none"
            stroke="#0d9488"
            strokeWidth="2"
          />
        </g>

        {/* ========================================================
            FLOATING ENTERPRISE AUTHORITY PODS (Creative Callouts)
            ======================================================== */}

        {/* Floating Pod 1: Top-Left (100% Source Handover) */}
        <g filter="url(#art-pill-shadow)">
          <rect x="30" y="90" width="180" height="64" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="30" y="90" width="5" height="64" rx="2" fill="#1d4ed8" />
          {/* Icon */}
          <rect x="46" y="104" width="34" height="34" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
          <path d="M57 114L53 121L57 128M69 114L73 121L69 128M65 112L61 130" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Label */}
          <text x="90" y="116" fill="#0f172a" fontSize="11" fontWeight="800">100% Source Files</text>
          <text x="90" y="130" fill="#64748b" fontSize="9" fontWeight="600">.story / .cptx / HTML5</text>
          <text x="90" y="142" fill="#0d9488" fontSize="8.5" fontWeight="700">Zero Licensing Royalties</text>
        </g>

        {/* Floating Pod 2: Top-Right (98.4% Conformance Rate) */}
        <g filter="url(#art-pill-shadow)">
          <rect x="410" y="50" width="180" height="64" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="410" y="50" width="5" height="64" rx="2" fill="#0d9488" />
          {/* Shield Icon */}
          <rect x="426" y="65" width="34" height="34" rx="6" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1" />
          <path d="M443 73S433 77 433 82C433 89 443 93 443 93S453 89 453 82C453 77 443 73 443 73Z" stroke="#0d9488" strokeWidth="1.5" fill="none" />
          <path d="M439 83L442 86L447 80" stroke="#0d9488" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Text */}
          <text x="470" y="77" fill="#0f172a" fontSize="12" fontWeight="800">98.4% First-Pass</text>
          <text x="470" y="91" fill="#64748b" fontSize="9" fontWeight="600">LMS Conformance Rate</text>
          <text x="470" y="103" fill="#1d4ed8" fontSize="8.5" fontWeight="700">SCORM Cloud Validated</text>
        </g>

        {/* Floating Pod 3: Bottom-Left (Instructional Rigor ADDIE / SAM) */}
        <g filter="url(#art-pill-shadow)">
          <rect x="40" y="340" width="190" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="40" y="340" width="5" height="62" rx="2" fill="#f59e0b" />
          {/* Brain / Strategy Icon */}
          <rect x="56" y="354" width="34" height="34" rx="6" fill="#fef3c7" stroke="#fde68a" strokeWidth="1" />
          <circle cx="73" cy="366" r="6" stroke="#d97706" strokeWidth="1.5" fill="none" />
          <path d="M68 376C68 373 70 371 73 371C76 371 78 373 78 376" stroke="#d97706" strokeWidth="1.5" />
          <circle cx="73" cy="366" r="2" fill="#d97706" />
          {/* Text */}
          <text x="100" y="367" fill="#0f172a" fontSize="11" fontWeight="800">Bloom&apos;s Level 3</text>
          <text x="100" y="380" fill="#64748b" fontSize="9" fontWeight="600">Scenario Decision Trees</text>
          <text x="100" y="392" fill="#d97706" fontSize="8.5" fontWeight="700">Applied Adult Learning</text>
        </g>

        {/* Floating Pod 4: Bottom-Right (Universal LMS Integration) */}
        <g filter="url(#art-pill-shadow)">
          <rect x="390" y="340" width="195" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="390" y="340" width="5" height="62" rx="2" fill="#10b981" />
          {/* Cloud LMS Sync Icon */}
          <rect x="406" y="354" width="34" height="34" rx="6" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
          <path d="M417 375C415 375 413 373 413 371C413 369 415 367 417 367C418 364 421 362 424 362C427 362 429 363 430 365C432 365 434 367 434 369C434 372 432 375 429 375Z" stroke="#059669" strokeWidth="1.5" fill="none" />
          <path d="M423 371L423 366M420 368L423 366L426 368" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Text */}
          <text x="450" y="366" fill="#0f172a" fontSize="11" fontWeight="800">Universal LMS Ready</text>
          <text x="450" y="379" fill="#64748b" fontSize="9" fontWeight="600">SAP • Workday • Cornerstone</text>
          <text x="450" y="392" fill="#059669" fontSize="8.5" fontWeight="700">Moodle • Docebo • Canvas</text>
        </g>
      </svg>
    </div>
  );
}

