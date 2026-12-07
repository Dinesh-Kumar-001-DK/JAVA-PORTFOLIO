export default function ProjectMockup({ className = '' }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[190px] overflow-hidden rounded-xl border border-white/10 bg-[#14151a] p-2.5 shadow-xl ${className}`}
      aria-hidden="true"
    >
      {/* Top browser bar */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="h-1.5 w-14 rounded-full bg-white/10" />
      </div>
      {/* Miniature dashboard preview */}
      <div className="rounded-lg bg-gradient-to-br from-[#1f2437] to-[#13151d] p-2.5">
        <div className="mb-1.5 flex items-center justify-between">
          <div className="h-2 w-12 rounded bg-[#5b78f6]" />
          <div className="h-2 w-6 rounded bg-white/15" />
        </div>
        <div className="mb-2 h-1.5 w-20 rounded bg-white/25" />
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-8 rounded bg-white/8 p-1">
            <div className="h-1 w-4 rounded bg-[#5b78f6]/70" />
          </div>
          <div className="h-8 rounded bg-white/8 p-1">
            <div className="h-1 w-5 rounded bg-emerald-400/70" />
          </div>
          <div className="h-8 rounded bg-white/8 p-1">
            <div className="h-1 w-3 rounded bg-amber-400/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
