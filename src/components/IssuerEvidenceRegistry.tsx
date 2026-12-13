import { useMemo, useState } from "react";
import { ArrowUpRight, BadgeCheck, Building2, CalendarClock, FileCheck2, Search, ShieldAlert } from "lucide-react";

type IssuerRecord = {
  id: string;
  name: string;
  assets: string[];
  model: string;
  disclosure: string;
  cadence: string;
  sourceLabel: string;
  sourceUrl: string;
  checks: string[];
  caveat: string;
};

const records: IssuerRecord[] = [
  {
    id: "circle",
    name: "Circle",
    assets: ["USDC", "EURC"],
    model: "Centralized issuer · fiat and cash-equivalent reserve model",
    disclosure: "Circle Transparency & Stability",
    cadence: "Weekly reserve holdings and mint/burn flows; monthly third-party reserve assurance, as described by Circle.",
    sourceLabel: "Official transparency portal",
    sourceUrl: "https://www.circle.com/transparency",
    checks: ["Reserve assets and custody locations", "Circulation versus reserve balances", "Issued and redeemed flows", "Assurance provider, scope and report date"],
    caveat: "Issuer-published statements and assurance reports must be reviewed individually. Reserve assurance is not the same as a full issuer financial-statement audit."
  },
  {
    id: "tether",
    name: "Tether",
    assets: ["USDT"],
    model: "Centralized issuer · multi-asset reserve disclosures",
    disclosure: "Tether Transparency",
    cadence: "Circulation information is typically updated daily; reserve reports are published quarterly, according to Tether.",
    sourceLabel: "Official transparency portal",
    sourceUrl: "https://tether.to/en/transparency/",
    checks: ["Reserve composition and asset categories", "Liabilities and tokens in circulation", "Report date and assurance scope", "Issuer legal entity named in each report"],
    caveat: "Do not equate a reserve report with proof of immediate liquidity for every holder or a full financial audit. Entity and asset coverage can vary by report."
  },
  {
    id: "paxos",
    name: "Paxos",
    assets: ["PYUSD"],
    model: "Regulated trust-company issuer · USD-backed stablecoin",
    disclosure: "Paxos PYUSD Transparency Reports",
    cadence: "Monthly reserve composition reports and independent third-party attestations, according to Paxos.",
    sourceLabel: "Official PYUSD report portal",
    sourceUrl: "https://www.paxos.com/transparency/pyusd",
    checks: ["Reserve composition and segregation disclosures", "Attestation provider and examination period", "Outstanding PYUSD versus reserve assets", "Issuer, distributor and redemption roles"],
    caveat: "PYUSD is issued by Paxos, not PayPal or Venmo. Distribution partnerships and issuer responsibilities should be recorded separately."
  },
  {
    id: "ethena",
    name: "Ethena",
    assets: ["USDe"],
    model: "Synthetic dollar protocol · crypto and derivatives-based backing model",
    disclosure: "Ethena Transparency Dashboard",
    cadence: "Dashboard metrics and custodian / proof-of-reserves materials are published on the transparency portal; check each metric's own timestamp.",
    sourceLabel: "Official transparency dashboard",
    sourceUrl: "https://app.ethena.fi/dashboards/transparency",
    checks: ["Backing assets and protocol backing ratio", "Hedge / delta-neutral exposure and counterparties", "Custodian attestations and timestamp", "Reserve fund treatment and liquidation assumptions"],
    caveat: "USDe is not a conventional bank-deposit stablecoin. Derivatives, custody, funding, counterparty and liquidation risks require separate analysis."
  }
];

export default function IssuerEvidenceRegistry() {
  const [query, setQuery] = useState("");
  const [model, setModel] = useState("All models");
  const models = useMemo(() => ["All models", ...Array.from(new Set(records.map(item => item.model.split(" · ")[0])))], []);
  const visible = records.filter(item => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || [item.name, ...item.assets, item.model, item.disclosure].join(" ").toLowerCase().includes(q);
    const matchesModel = model === "All models" || item.model.startsWith(model);
    return matchesQuery && matchesModel;
  });

  return <section className="panel issuer-registry">
    <div className="panel-head">
      <div><h2>Issuer & reserve evidence registry</h2><p>Curated primary-source routes. These are source links and issuer-stated disclosure descriptions — not a live-ingested assurance database.</p></div>
      <span className="stablecoin-tag">PRIMARY SOURCES</span>
    </div>
    <div className="issuer-registry-tools">
      <label><Search size={14}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search issuer or stablecoin"/></label>
      <select value={model} onChange={event => setModel(event.target.value)}>{models.map(item => <option key={item}>{item}</option>)}</select>
    </div>
    <div className="issuer-grid">{visible.map(item => <article className="issuer-card" key={item.id}>
      <div className="issuer-card-top"><span className="issuer-mark"><Building2 size={17}/></span><span className="issuer-assets">{item.assets.join(" · ")}</span></div>
      <h3>{item.name}</h3>
      <p className="issuer-model">{item.model}</p>
      <div className="issuer-disclosure"><FileCheck2 size={15}/><span><b>{item.disclosure}</b><small>{item.cadence}</small></span></div>
      <div className="issuer-checks"><b>Evidence checklist</b>{item.checks.map(check => <span key={check}><BadgeCheck size={12}/>{check}</span>)}</div>
      <p className="issuer-caveat"><ShieldAlert size={13}/>{item.caveat}</p>
      <a href={item.sourceUrl} target="_blank" rel="noreferrer">{item.sourceLabel}<ArrowUpRight size={13}/></a>
    </article>)}</div>
    {visible.length === 0 && <p className="empty-state">No issuer matches this search.</p>}
    <div className="issuer-registry-note"><CalendarClock size={14}/><span>Registry reviewed 13 Dec 2026. Source pages can change; record the exact report date, coverage, assurance standard and retrieval timestamp when a report is ingested.</span></div>
  </section>;
}
