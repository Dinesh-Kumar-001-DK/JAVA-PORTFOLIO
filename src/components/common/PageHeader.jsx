function SparkStar() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-white/40"
    >
      <path
        d="M14 2L16.2 11.8L26 14L16.2 16.2L14 26L11.8 16.2L2 14L11.8 11.8L14 2Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="mb-10 flex flex-col items-center text-center">
      {eyebrow && (
        <span className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5b78f6]">
          {eyebrow}
        </span>
      )}
      <div className="flex items-center justify-center gap-4">
        <SparkStar />
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <SparkStar />
      </div>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9f9f9f] sm:text-base">
          {subtitle}
        </p>
      )}
    </header>
  );
}
