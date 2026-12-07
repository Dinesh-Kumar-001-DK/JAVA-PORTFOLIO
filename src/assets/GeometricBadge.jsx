export default function GeometricBadge({ className = '' }) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Original abstract geometric stack emblem */}
      <circle cx="38" cy="36" r="14" fill="#ef4444" />
      <path d="M28 96L64 30H86L50 96H28Z" fill="#f59e0b" />
      <rect x="66" y="24" width="22" height="72" rx="11" fill="#3b82f6" />
      <circle cx="96" cy="44" r="18" fill="#60a5fa" fillOpacity="0.9" />
      <circle cx="98" cy="76" r="20" fill="#fb7185" fillOpacity="0.92" />
      <path
        d="M74 60H116"
        stroke="#0f0f0f"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
    </svg>
  );
}
