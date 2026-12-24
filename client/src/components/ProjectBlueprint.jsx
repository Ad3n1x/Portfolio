export default function ProjectBlueprint({ name = "", code = "00" }) {
  const norm = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  return (
    <div className={`project-blueprint blueprint-${norm || "default"}`} aria-hidden="true">
      <svg className="blueprint-svg" viewBox="0 0 440 184" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`bp-grad-${code}`} x1="0" y1="0" x2="440" y2="184" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
            <stop offset="55%" stopColor="var(--accent-2)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--accent-3)" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id={`bp-glow-${code}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Precision blueprint background mesh */}
        <g opacity="0.24" stroke="var(--accent)" strokeWidth="0.6">
          <line x1="0" y1="46" x2="440" y2="46" strokeDasharray="3 6" />
          <line x1="0" y1="138" x2="440" y2="138" strokeDasharray="3 6" />
          <line x1="110" y1="0" x2="110" y2="184" strokeDasharray="3 6" />
          <line x1="220" y1="0" x2="220" y2="184" strokeDasharray="3 6" />
          <line x1="330" y1="0" x2="330" y2="184" strokeDasharray="3 6" />
        </g>

        <ellipse cx="220" cy="92" rx="155" ry="76" fill={`url(#bp-glow-${code})`} />

        {norm.includes("adverse") && (
          <g className="bp-anim-slow">
            {/* Radar concentric rings */}
            <circle cx="220" cy="92" r="66" stroke="var(--accent)" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 5" />
            <circle cx="220" cy="92" r="44" stroke="var(--accent-2)" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="220" cy="92" r="22" fill="rgba(56,242,255,0.12)" stroke="var(--accent)" strokeWidth="1.6" />
            {/* Intent-to-Evidence Graph Nodes */}
            <path d="M220 92 L128 56 M220 92 L332 54 M220 92 L142 136 M220 92 L318 132 M220 92 L220 26" stroke={`url(#bp-grad-${code})`} strokeWidth="1.4" strokeOpacity="0.7" />
            <rect x="116" y="47" width="22" height="16" rx="4" fill="rgba(56,242,255,0.14)" stroke="var(--accent)" strokeWidth="1.2" />
            <rect x="320" y="45" width="22" height="16" rx="4" fill="rgba(139,92,246,0.18)" stroke="var(--accent-2)" strokeWidth="1.2" />
            <rect x="130" y="128" width="22" height="16" rx="4" fill="rgba(94,255,186,0.14)" stroke="var(--accent-3)" strokeWidth="1.2" />
            <rect x="306" y="124" width="22" height="16" rx="4" fill="rgba(56,242,255,0.14)" stroke="var(--accent)" strokeWidth="1.2" />
            <polygon points="220,18 228,28 220,38 212,28" fill="var(--accent)" />
            <circle cx="220" cy="92" r="6" fill="var(--accent)" />
          </g>
        )}

        {norm.includes("quickcart") && (
          <g className="bp-anim-slow">
            {/* Distributed Commerce & Storefront-to-Business-OS Mesh */}
            <path d="M78 62 H156 V38 H264 V62 H362" stroke={`url(#bp-grad-${code})`} strokeWidth="1.4" strokeOpacity="0.75" />
            <path d="M78 122 H156 V146 H264 V122 H362" stroke={`url(#bp-grad-${code})`} strokeWidth="1.4" strokeOpacity="0.75" />
            <rect x="52" y="50" width="26" height="26" rx="6" fill="rgba(56,242,255,0.15)" stroke="var(--accent)" strokeWidth="1.3" />
            <rect x="362" y="50" width="26" height="26" rx="6" fill="rgba(139,92,246,0.18)" stroke="var(--accent-2)" strokeWidth="1.3" />
            <rect x="52" y="110" width="26" height="26" rx="6" fill="rgba(94,255,186,0.15)" stroke="var(--accent-3)" strokeWidth="1.3" />
            <rect x="362" y="110" width="26" height="26" rx="6" fill="rgba(56,242,255,0.15)" stroke="var(--accent)" strokeWidth="1.3" />
            {/* Central Business OS Core */}
            <rect x="162" y="54" width="116" height="76" rx="10" fill="rgba(11,18,32,0.9)" stroke={`url(#bp-grad-${code})`} strokeWidth="1.8" />
            <line x1="162" y1="76" x2="278" y2="76" stroke="var(--accent)" strokeOpacity="0.35" />
            <rect x="176" y="88" width="30" height="28" rx="4" fill="rgba(56,242,255,0.22)" />
            <rect x="214" y="84" width="18" height="32" rx="4" fill="rgba(139,92,246,0.28)" />
            <rect x="240" y="94" width="24" height="22" rx="4" fill="rgba(94,255,186,0.24)" />
          </g>
        )}

        {norm.includes("unitrack") && (
          <g className="bp-anim-slow">
            {/* Encrypted Habit & Progress Telemetry Matrix */}
            {[0, 1, 2, 3, 4, 5, 6].map((col) =>
              [0, 1, 2].map((row) => {
                const x = 96 + col * 36;
                const y = 40 + row * 36;
                const lit = (col + row * 2) % 3 !== 0;
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={x}
                    y={y}
                    width="22"
                    height="22"
                    rx="4"
                    fill={lit ? "rgba(56,242,255,0.2)" : "rgba(139,92,246,0.08)"}
                    stroke={lit ? "var(--accent)" : "rgba(148,198,255,0.28)"}
                    strokeWidth="1.1"
                  />
                );
              })
            )}
            <path d="M84 126 Q150 72 220 98 T356 50" stroke="var(--accent-3)" strokeWidth="2" fill="none" />
          </g>
        )}

        {norm.includes("quiz") && (
          <g className="bp-anim-slow">
            {/* STEM Knowledge Constellation */}
            <polygon points="220,28 308,92 220,156 132,92" stroke={`url(#bp-grad-${code})`} strokeWidth="1.6" fill="rgba(56,242,255,0.06)" />
            <circle cx="220" cy="92" r="48" stroke="var(--accent-2)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="5 4" />
            <circle cx="220" cy="28" r="5" fill="var(--accent)" />
            <circle cx="308" cy="92" r="5" fill="var(--accent-2)" />
            <circle cx="220" cy="156" r="5" fill="var(--accent-3)" />
            <circle cx="132" cy="92" r="5" fill="var(--accent)" />
            <text x="220" y="96" textAnchor="middle" fill="#eef7ff" fontFamily="JetBrains Mono, monospace" fontSize="12">STEM</text>
          </g>
        )}

        {norm.includes("cuewise") && (
          <g className="bp-anim-slow">
            {/* Dual-Signal Dialogue Prism */}
            <path d="M82 66 L180 84 M82 118 L180 100" stroke="var(--accent)" strokeWidth="1.6" />
            <polygon points="180,50 272,92 180,134" fill="rgba(139,92,246,0.16)" stroke="var(--accent-2)" strokeWidth="1.6" />
            <path d="M272 76 L358 56 M272 92 L358 92 M272 108 L358 128" stroke="var(--accent-3)" strokeWidth="1.5" />
            <circle cx="82" cy="66" r="5" fill="var(--accent)" />
            <circle cx="82" cy="118" r="5" fill="var(--accent-2)" />
            <rect x="344" y="48" width="24" height="14" rx="3" fill="rgba(94,255,186,0.2)" stroke="var(--accent-3)" />
            <rect x="344" y="85" width="24" height="14" rx="3" fill="rgba(56,242,255,0.2)" stroke="var(--accent)" />
            <rect x="344" y="121" width="24" height="14" rx="3" fill="rgba(139,92,246,0.2)" stroke="var(--accent-2)" />
          </g>
        )}

        {!["adverse", "quickcart", "unitrack", "quiz", "cuewise"].some((k) => norm.includes(k)) && (
          <g className="bp-anim-slow">
            <circle cx="220" cy="92" r="54" stroke={`url(#bp-grad-${code})`} strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="220" cy="92" r="30" fill="rgba(56,242,255,0.12)" stroke="var(--accent)" strokeWidth="1.4" />
            <line x1="120" y1="92" x2="320" y2="92" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1.2" />
            <line x1="220" y1="26" x2="220" y2="158" stroke="var(--accent-2)" strokeOpacity="0.4" strokeWidth="1.2" />
          </g>
        )}
      </svg>

      <div className="blueprint-hud-bar">
        <span>SCHEMATIC // {name.toUpperCase()}</span>
        <span>SYS.{code}</span>
      </div>
    </div>
  );
}
