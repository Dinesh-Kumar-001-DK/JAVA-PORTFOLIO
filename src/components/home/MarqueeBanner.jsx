import { usePortfolio } from '../../context/PortfolioContext';

export default function MarqueeBanner() {
  const { profile } = usePortfolio();
  const items = profile.marqueeItems || [];
  const repeatedItems = [...items, ...items];

  return (
    <div
      className="bento-card flex items-center overflow-hidden rounded-full px-5 py-3.5"
      aria-label="Featured highlights ticker"
    >
      <div className="animate-marquee flex items-center gap-6 whitespace-nowrap">
        {repeatedItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-6 text-xs font-medium uppercase tracking-[0.12em] text-[#9f9f9f]"
          >
            <span>
              {item.split(' ').slice(0, -1).join(' ')}{' '}
              <strong className="font-semibold text-white">
                {item.split(' ').slice(-1)}
              </strong>
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
