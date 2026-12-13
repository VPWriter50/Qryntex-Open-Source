import type { ChainTvl } from "../services/intelligence";

const SEGMENT_COLORS = [
  "#5B8DEF",
  "#39B9D6",
  "#28B58A",
  "#E6A84B",
  "#9675D8",
  "#D978A8",
  "#718096"
];

const compactUsd = (value: number): string => {
  if (value >= 1e12) return "$" + (value / 1e12).toFixed(2) + "T";
  if (value >= 1e9) return "$" + (value / 1e9).toFixed(2) + "B";
  if (value >= 1e6) return "$" + (value / 1e6).toFixed(1) + "M";
  if (value >= 1e3) return "$" + (value / 1e3).toFixed(1) + "K";
  return "$" + value.toFixed(0);
};

export default function ChainTvlDominance({ chains }: { chains: ChainTvl[] }) {
  const valid = chains
    .filter(chain => Number.isFinite(chain.tvl) && chain.tvl > 0)
    .sort((a, b) => b.tvl - a.tvl);
  const total = valid.reduce((sum, chain) => sum + chain.tvl, 0);
  if (!valid.length || total <= 0) {
    return (
      <section className="panel" aria-label="Chain TVL distribution">
        <div className="panel-head">
          <div>
            <h2>Chain TVL distribution</h2>
            <p>Multi-chain mainnet TVL share from the current provider snapshot.</p>
          </div>
        </div>
        <div className="empty-state">
          <b>Chain distribution unavailable</b>
          <span>No positive TVL values were returned by the current source.</span>
        </div>
      </section>
    );
  }

  const top = valid.slice(0, 6);
  const remainder = valid.slice(6).reduce((sum, chain) => sum + chain.tvl, 0);
  const segments = [
    ...top.map((chain, index) => ({
      name: chain.name,
      tvl: chain.tvl,
      share: (chain.tvl / total) * 100,
      color: SEGMENT_COLORS[index % SEGMENT_COLORS.length]
    })),
    ...(remainder > 0
      ? [{ name: "Other networks", tvl: remainder, share: (remainder / total) * 100, color: "#718096" }]
      : [])
  ];

  return (
    <section className="panel chain-tvl-panel" aria-label="Chain TVL distribution">
      <div className="panel-head">
        <div>
          <h2>Chain TVL distribution</h2>
          <p>Share of indexed multi-chain mainnet TVL · {compactUsd(total)} combined across returned networks</p>
        </div>
        <span className="environment-chip">PROVIDER-REPORTED</span>
      </div>
      <div className="chain-tvl-bar" role="img" aria-label={segments.map(segment => `${segment.name}: ${segment.share.toFixed(1)} percent`).join(", ")}>
        {segments.map(segment => (
          <span
            key={segment.name}
            className="chain-tvl-segment"
            style={{ width: `${segment.share}%`, backgroundColor: segment.color }}
            title={`${segment.name}: ${compactUsd(segment.tvl)} · ${segment.share.toFixed(1)}%`}
          />
        ))}
      </div>
      <div className="chain-tvl-legend">
        {segments.map(segment => (
          <div className="chain-tvl-legend-item" key={segment.name}>
            <span className="chain-tvl-swatch" style={{ backgroundColor: segment.color }} />
            <span className="chain-tvl-name">{segment.name}</span>
            <strong>{segment.share.toFixed(1)}%</strong>
            <small>{compactUsd(segment.tvl)}</small>
          </div>
        ))}
      </div>
      <p className="panel-source">TVL is a provider-reported snapshot, not net inflows, unique users, audited assets or proof of adoption.</p>
    </section>
  );
}
