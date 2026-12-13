import { useMemo, useState } from "react";
import { Activity, ArrowDownUp, BarChart3, Building2, CircleAlert, Database, ExternalLink, Gauge, Globe2, Layers3, Search, ShieldCheck, Wallet, Workflow } from "lucide-react";
import type { Stablecoin } from "../services/intelligence";
import IssuerEvidenceRegistry from "./IssuerEvidenceRegistry";

type StablecoinFeed = {
  data: Stablecoin[];
  status: "live" | "unavailable";
  source: string;
  sourceUrl: string;
  fetchedAt: string | null;
  latencyMs: number | null;
  error: string | null;
};

const money = (value: number | null | undefined) => {
  if (value == null || !Number.isFinite(value)) return "—";
  if (value >= 1e12) return "$" + (value / 1e12).toFixed(2) + "T";
  if (value >= 1e9) return "$" + (value / 1e9).toFixed(2) + "B";
  if (value >= 1e6) return "$" + (value / 1e6).toFixed(1) + "M";
  if (value >= 1e3) return "$" + (value / 1e3).toFixed(1) + "K";
  return "$" + value.toFixed(2);
};
const stamp = (value: string | null) => value ? new Date(value).toLocaleString() : "Not refreshed";

function MetricCard({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: typeof Wallet }) {
  return <article className="metric"><div className="metric-label">{label}<Icon size={16}/></div><strong>{value}</strong><div className="metric-foot"><span>SOURCE-DERIVED</span><span>{note}</span></div></article>;
}

const valueChain = [
  { step: "01", title: "Reserves", owner: "Banks · custodians · asset managers", capture: "Reserve yield, custody and cash-management economics", signals: "Reserve composition, maturity, duration, counterparties, attestations", icon: Building2 },
  { step: "02", title: "Issuer", owner: "Stablecoin issuer", capture: "Reserve income, issuance/redemption fees and enterprise services", signals: "Circulating supply, redemption terms, reserve income disclosures, concentration", icon: ShieldCheck },
  { step: "03", title: "Distribution", owner: "Exchanges · wallets · payment networks", capture: "Trading fees, spreads, conversion, distribution and payout fees", signals: "Venue depth, wallet integrations, merchant reach, geographic availability", icon: Globe2 },
  { step: "04", title: "Applications", owner: "Fintech · merchants · protocols · treasury tools", capture: "Processing, FX, lending, treasury software and workflow revenue", signals: "Payment acceptance, recurring flows, integrations, application revenue models", icon: Workflow },
  { step: "05", title: "Users & networks", owner: "Businesses · consumers · blockchains", capture: "User utility and network fees / blockspace demand", signals: "Adjusted transfers, active counterparties, settlement frequency, fees", icon: Activity },
];

const captureRows = [
  ["Issuer", "Reserve income less operating, distribution and compliance costs", "Disclosures and reserve reports; do not infer profit from supply alone"],
  ["Exchange", "Trading fees, spreads and conversion activity", "Venue-level volume and fee schedules; wash volume may distort"],
  ["Wallet / distribution", "Payment, conversion, custody and embedded-finance economics", "Integrations and user balances are not proof of monetization"],
  ["Payment application", "Processing, FX, treasury and software fees", "Separate stablecoin settlement from total company revenue"],
  ["Blockchain", "Transaction fees and blockspace demand", "Transfers do not automatically equal economic payment activity"],
];

export default function StablecoinIntelligence({ f }: { f: StablecoinFeed }) {
  const [query, setQuery] = useState("");
  const [chain, setChain] = useState("All chains");
  const rows = f.data ?? [];
  const total = rows.reduce((sum, item) => sum + (item.circulating?.peggedUSD ?? 0), 0);
  const baseCount = rows.filter(item => (item.chains ?? []).some(value => value.toLowerCase() === "base")).length;
  const pricedUsd = rows.filter(item => item.pegType?.toLowerCase() === "peggedusd" && typeof item.price === "number");
  const depegs = pricedUsd.filter(item => Math.abs((item.price ?? 1) - 1) >= 0.01).length;
  const topFive = [...rows].sort((a, b) => (b.circulating?.peggedUSD ?? 0) - (a.circulating?.peggedUSD ?? 0)).slice(0, 5);
  const topFiveShare = total > 0 ? topFive.reduce((sum, item) => sum + (item.circulating?.peggedUSD ?? 0), 0) / total * 100 : null;
  const chains = useMemo(() => ["All chains", ...Array.from(new Set(rows.flatMap(item => item.chains ?? []))).sort((a, b) => a.localeCompare(b))], [rows]);
  const visible = useMemo(() => rows.filter(item => {
    const matchesQuery = !query || [item.name, item.symbol, item.pegType, ...(item.chains ?? [])].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesChain = chain === "All chains" || (item.chains ?? []).some(value => value.toLowerCase() === chain.toLowerCase());
    return matchesQuery && matchesChain;
  }).sort((a, b) => (b.circulating?.peggedUSD ?? 0) - (a.circulating?.peggedUSD ?? 0)), [rows, query, chain]);

  return <>
    <div className="stablecoin-hero">
      <div><span className="hero-kicker"><i className="pulse"/> QRYNTEX · STABLECOIN VALUE-CHAIN INTELLIGENCE</span>
        <h2>Supply is the starting point.<br/><em>Value capture is the real story.</em></h2>
        <p>Map who earns, who distributes, where stablecoins move and which financial workflows create durable demand. Provider-reported supply is only one layer of the analysis.</p>
        <div className="hero-tags"><span>ISSUER ECONOMICS</span><span>DISTRIBUTION</span><span>REAL USAGE</span><span>VALUE CAPTURE</span></div>
      </div>
      <div className="stablecoin-hero-mark"><Wallet size={34}/><small>RESERVES → USERS</small></div>
    </div>

    <div className="metric-grid">
      <MetricCard label="Tracked stablecoins" value={String(rows.length)} note="PROVIDER DIRECTORY" icon={Wallet}/>
      <MetricCard label="Reported circulation" value={money(total)} note="RETURNED SET · ALL CHAINS" icon={BarChart3}/>
      <MetricCard label="With Base presence" value={String(baseCount)} note="CHAIN FOOTPRINT" icon={Globe2}/>
      <MetricCard label="USD peg deviations ≥ 1%" value={String(depegs)} note={pricedUsd.length + " PRICED USD-PEGGED ASSETS"} icon={Gauge}/>
    </div>

    <section className="panel stablecoin-panel">
      <div className="panel-head"><div><h2>Stablecoin value chain</h2><p>Where economic value can accrue — not a claim that Qryntex has measured each revenue stream yet.</p></div><span className="stablecoin-tag">ANALYTICAL FRAMEWORK</span></div>
      <div className="stablecoin-chain">{valueChain.map(({ step, title, owner, capture, signals, icon: Icon }) => <article className="stablecoin-chain-card" key={step}>
        <div className="stablecoin-chain-top"><span>{step}</span><Icon size={17}/></div><h3>{title}</h3><small>{owner}</small><p>{capture}</p><div className="stablecoin-signal"><b>Signals to collect</b><span>{signals}</span></div>
      </article>)}</div>
      <div className="stablecoin-equation">More supply → stronger distribution → more usage → more financial activity → value captured across multiple layers</div>
    </section>

    <IssuerEvidenceRegistry/>

    <div className="stablecoin-split">
      <section className="panel"><div className="panel-head"><div><h2>Supply concentration</h2><p>Concentration across the assets returned by the current provider feed.</p></div></div>
        <div className="stablecoin-concentration"><strong>{topFiveShare == null ? "—" : topFiveShare.toFixed(1) + "%"}</strong><span>Top five assets' share of returned pegged circulation</span></div>
        <div className="stablecoin-bars">{topFive.map(item => <div className="stablecoin-bar-row" key={item.id}><div><b>{item.symbol.toUpperCase()}</b><span>{money(item.circulating?.peggedUSD)}</span></div><div className="stablecoin-bar-track"><i style={{ width: total > 0 ? ((item.circulating?.peggedUSD ?? 0) / total * 100) + "%" : "0%" }}/></div></div>)}</div>
        <p className="panel-source">This is asset-level supply concentration, not issuer-level concentration. Pegged circulation is provider-reported and may be incomplete or revised.</p>
      </section>
      <section className="panel"><div className="panel-head"><div><h2>What we still need to measure</h2><p>Metrics that distinguish economic activity from token supply.</p></div></div>
        <div className="stablecoin-measure-list">
          <div><ArrowDownUp size={16}/><span><b>Adjusted velocity</b><small>Transfers adjusted for exchange churn, bridge movements and contract mechanics.</small></span><em>NOT YET INDEXED</em></div>
          <div><Activity size={16}/><span><b>Payment & settlement usage</b><small>Merchant, payroll, remittance and corporate treasury flows where identifiable.</small></span><em>NOT YET INDEXED</em></div>
          <div><Layers3 size={16}/><span><b>Distribution strength</b><small>Wallet, exchange, payment and application integrations plus switching costs.</small></span><em>NOT YET INDEXED</em></div>
          <div><Database size={16}/><span><b>Issuer economics</b><small>Reserve assets, disclosed income, redemption terms and operating costs.</small></span><em>NOT YET INDEXED</em></div>
        </div>
      </section>
    </div>

    <section className="panel"><div className="panel-head"><div><h2>Who captures the economics?</h2><p>Revenue mechanisms to investigate, with evidence requirements and common analytical traps.</p></div></div>
      <div className="table-wrap"><table><thead><tr><th>VALUE LAYER</th><th>POTENTIAL CAPTURE</th><th>EVIDENCE / CAVEAT</th></tr></thead><tbody>{captureRows.map(row=><tr key={row[0]}><td><b>{row[0]}</b></td><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody></table></div>
    </section>

    <section className="panel"><div className="panel-head"><div><h2>Stablecoin coverage explorer</h2><p>Provider-reported pegged circulation and chain footprint. No synthetic fallback values.</p></div><span className={"source-status " + f.status}><i/>{f.status === "live" ? "LIVE SOURCE" : "UNAVAILABLE"}</span></div>
      <div className="stablecoin-filters"><label><Search size={15}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search stablecoin, symbol or chain"/></label><select value={chain} onChange={event => setChain(event.target.value)}>{chains.map(value=><option key={value}>{value}</option>)}</select></div>
      <div className="table-wrap"><table><thead><tr><th>ASSET</th><th>PEG</th><th>PRICE</th><th>REPORTED CIRCULATION</th><th>CHAIN FOOTPRINT</th></tr></thead><tbody>{visible.map(item=><tr key={item.id}><td><b>{item.name}</b><small className="stablecoin-symbol">{item.symbol.toUpperCase()}</small></td><td>{item.pegType ?? "Not supplied"}</td><td>{item.price == null ? "—" : "$" + item.price.toFixed(4)}</td><td>{money(item.circulating?.peggedUSD)}</td><td>{(item.chains ?? []).join(", ") || "Not supplied"}</td></tr>)}</tbody></table>{visible.length === 0 && <p className="empty-state">No stablecoins match this filter, or the provider has no current records.</p>}</div>
      <p className="panel-source">{f.source} · fetched {stamp(f.fetchedAt)} · {f.latencyMs == null ? "latency unavailable" : f.latencyMs + " ms"} · <a href={f.sourceUrl} target="_blank" rel="noreferrer">Original provider endpoint <ExternalLink size={12}/></a></p>
      {f.error && <p className="table-note">Provider error: {f.error}</p>}
    </section>

    <div className="callout warning"><CircleAlert size={18}/><div><b>Interpretation and data limits</b><span>Supply is not transaction volume, economic velocity, payment adoption, revenue or profit. Transfer counts can include exchange churn, bots, bridges, internal treasury movements and contract operations. A price deviation is a monitoring signal, not proof of insolvency or redemption failure. Reserve quality and yield-source risk require primary issuer disclosures and independent review.</span></div></div>
  </>;
}
