export default function MarketSparkline({ prices }: { prices?: number[] }) {
  if (!prices || prices.length < 2 || prices.some(value => !Number.isFinite(value))) {
    return <span className="market-sparkline-empty" aria-label="Seven-day trend unavailable">—</span>;
  }

  const step = Math.max(1, Math.floor(prices.length / 24));
  const sampled = prices.filter((_, index) => index % step === 0);
  if (sampled[sampled.length - 1] !== prices[prices.length - 1]) sampled.push(prices[prices.length - 1]);

  const min = Math.min(...sampled);
  const max = Math.max(...sampled);
  const span = max - min || 1;
  const width = 88;
  const height = 26;
  const points = sampled.map((value, index) => {
    const x = 2 + (index / Math.max(1, sampled.length - 1)) * (width - 4);
    const y = height - 3 - ((value - min) / span) * (height - 6);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const rising = sampled[sampled.length - 1] >= sampled[0];

  return (
    <svg
      className={`market-sparkline ${rising ? "rising" : "falling"}`}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Seven-day price trend ${rising ? "up" : "down"}`}
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
