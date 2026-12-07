export default function SignatureArtwork({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 64C42 40 58 18 68 18C74 18 66 56 60 66C57 71 67 60 76 47C84 36 90 34 89 45C88 56 98 52 106 42C112 35 117 37 115 47C114 54 122 50 130 41C137 33 142 36 140 46C139 53 148 48 156 39C162 32 167 38 164 49C161 60 156 72 152 78"
        stroke="url(#sigGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 55C65 44 128 38 196 42"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="sigGrad" x1="28" y1="18" x2="170" y2="78" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#8fa4ff" stopOpacity="0.65" />
        </linearGradient>
      </defs>
    </svg>
  );
}
