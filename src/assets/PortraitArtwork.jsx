export default function PortraitArtwork({ className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-tl-[28px] rounded-br-[28px] bg-gradient-to-br from-[#6d87ff] via-[#5b78f6] to-[#a8b8ff] shadow-lg ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.65), transparent 55%)',
        }}
      />
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
      >
        {/* Subtle stylized portrait silhouette */}
        <circle cx="120" cy="84" r="38" fill="#141418" />
        <path
          d="M84 74C86 50 102 38 122 38C142 38 156 50 158 72C150 62 138 58 122 58C106 58 92 63 84 74Z"
          fill="#262833"
        />
        {/* Minimal eyewear accent */}
        <rect x="97" y="79" width="19" height="12" rx="4" stroke="#e4e8ff" strokeWidth="2.2" />
        <rect x="124" y="79" width="19" height="12" rx="4" stroke="#e4e8ff" strokeWidth="2.2" />
        <line x1="116" y1="84" x2="124" y2="84" stroke="#e4e8ff" strokeWidth="2.2" />
        {/* Shoulders & jacket */}
        <path
          d="M44 240C48 182 76 150 120 150C164 150 192 182 196 240H44Z"
          fill="#111115"
        />
        <path
          d="M104 150L120 194L136 150"
          stroke="#5b78f6"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M86 164L108 214M154 164L132 214"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
