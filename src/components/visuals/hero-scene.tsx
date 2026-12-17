/** Drawn scene for the homepage: a ticket kiosk, queue display, camera and attendance terminal connected together. */
export function HeroScene() {
  return (
    <svg className="hero-scene" viewBox="0 0 560 460" fill="none" role="img" aria-label="Illustration: a queue display connected to a ticket kiosk, a security camera and a fingerprint attendance terminal.">
      <defs>
        <linearGradient id="scene-panel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1b4063" /><stop offset="1" stopColor="#0d2340" /></linearGradient>
        <linearGradient id="scene-view" x1="1" y1="0" x2="0" y2="1"><stop stopColor="#67e8f9" stopOpacity=".45" /><stop offset="1" stopColor="#67e8f9" stopOpacity="0" /></linearGradient>
        <pattern id="scene-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#31526c" /></pattern>
      </defs>
      <rect x="20" y="20" width="520" height="420" rx="24" fill="url(#scene-dots)" opacity=".7" />
      <g stroke="#3b6484" strokeWidth="2">
        <path d="M280 246v54M146 300h268M146 300v28M414 300v28M482 128v62h-62" />
      </g>
      <g className="scene-signal" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 240">
        <path d="M146 328v-28h134v-54" /><path d="M414 328v-28H280v-54" /><path d="M482 128v62h-62" />
      </g>
      {/* Queue display */}
      <rect x="140" y="104" width="280" height="142" rx="14" fill="url(#scene-panel)" stroke="#5b7f9c" strokeWidth="2" />
      <g fontFamily="var(--font-inter), Arial, sans-serif">
        <text x="166" y="140" fill="#b5c9da" fontSize="15" fontWeight="600">Now serving</text>
        <text x="312" y="140" fill="#b5c9da" fontSize="15" fontWeight="600">Counter</text>
        <g className="scene-number">
          <text x="166" y="204" fill="#7ddce7" fontSize="58" fontWeight="700">024</text>
          <text x="312" y="204" fill="#fff" fontSize="58" fontWeight="700">02</text>
        </g>
      </g>
      <path d="M166 226h228" stroke="#3b6484" strokeWidth="2" />
      {/* Camera */}
      <path className="scene-view" d="M476 104 300 420l216 0Z" fill="url(#scene-view)" />
      <path d="M482 56v24" stroke="#8fb0c9" strokeWidth="6" />
      <path d="M446 80h72v14a36 36 0 0 1-72 0Z" fill="#e7eff7" />
      <path d="M446 80h72v8h-72z" fill="#b9cde0" />
      <circle cx="480" cy="108" r="13" fill="#0b1f3a" stroke="#e7eff7" /><circle cx="480" cy="108" r="6" fill="#67e8f9" />
      {/* Ticket kiosk */}
      <path d="m104 328 84 0 12 92H92Z" fill="#e7eff7" />
      <rect x="114" y="338" width="64" height="30" rx="5" fill="#2563eb" />
      <path d="M124 349h44m-44 9h28" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M114 384h64" stroke="#0b1f3a" strokeWidth="5" strokeLinecap="round" />
      <g className="scene-ticket">
        <path d="M126 386h40v30l-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4Z" fill="#fff" stroke="#9db4c9" />
        <path d="M135 394h22m-22 8h14" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Fingerprint terminal */}
      <rect x="366" y="328" width="96" height="94" rx="12" fill="#e7eff7" />
      <rect x="376" y="338" width="76" height="28" rx="5" fill="#0b1f3a" />
      <path className="scene-check" d="m404 352 7 7 14-14" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      <g stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round"><path d="M399 408v-11c0-21 30-21 30 0v13M406 413v-15c0-11 16-11 16 0v17M414 415v-17" /></g>
      <path className="scene-scan" d="M392 380h44" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
