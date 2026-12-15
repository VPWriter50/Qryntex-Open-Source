import { ArrowRight, CheckCircle2, CircleDashed, ShieldCheck } from "lucide-react";
import "./GlobalPlatformRoadmap.css";

const stages = [
  { number: "00", title: "Inventory & product truth", status: "CURRENT BUILD", detail: "Map the six divisions, existing workflows and ten shared foundations. Preserve production and avoid duplicate systems.", gate: "Route inventory complete · capability statuses accurate · CI green" },
  { number: "01", title: "Smart Account", status: "FOUNDATION", detail: "Unify wallet identity, supported balances, network context, permissions and safe transaction preflight. Passkeys and recovery remain planned until implemented and reviewed.", gate: "Wallet ownership clear · Sepolia writes only · Mainnet read-only" },
  { number: "02", title: "Payments & business", status: "NEXT", detail: "Connect existing escrow, invoices, DealFlow obligations, payment intents, local links/QR and receipt reconciliation.", gate: "A testnet receipt reconciles to one business obligation" },
  { number: "03", title: "Markets & conversion", status: "AFTER CORE", detail: "Improve market and FX provenance, corridor comparisons, quote disclosures and supported testnet swap reuse.", gate: "Every quote is labelled reference, simulation or executable" },
  { number: "04", title: "Trust & financial operations", status: "AFTER CORE", detail: "Add issuer-scoped credentials, policy controls, business roles, canonical events and idempotent reconciliation.", gate: "Fail-closed policy and traceable event lifecycle" },
  { number: "05", title: "Partners & production readiness", status: "FUNDING + REVIEW", detail: "Complete legal, privacy, security, partner, operational and support readiness for each specific product and jurisdiction.", gate: "Separate approval for each commercial capability and release" },
];

const foundations = [
  ["Smart Account", "Wallet ownership, account abstraction, recovery design and permissions"],
  ["Identity & attestations", "Wallet-linked identity, issuer scope, expiry and revocation"],
  ["Token & vault layer", "Supported assets, test representations and future vault interfaces"],
  ["Escrow engine", "Milestones, conditional release, refund and dispute states"],
  ["Payment router", "Intents, links, QR payloads, splits and recurring obligations"],
  ["Swap & conversion", "Token routes, FX references, fees, slippage and quote expiry"],
  ["Simulation engine", "Paper portfolios and hypothetical scenarios isolated from real assets"],
  ["Data & intelligence", "Chain and market data with source lineage and freshness"],
  ["Policy & compliance", "Capability registry, jurisdiction gates and transaction preflight"],
  ["Event, ledger & reconciliation", "Canonical IDs, idempotent events and auditable status history"],
];

const tiers = [
  { tier: "TIER A · HERO", name: "Smart Account", detail: "Self-custody experience, supported token balances, safe send/receive and account controls.", status: "FOUNDATION" },
  { tier: "TIER A · HERO", name: "Freelancer & payroll workspace", detail: "Work, invoices, milestones, existing testnet escrow and local payroll planning.", status: "LOCAL / TESTNET" },
  { tier: "TIER A · HERO", name: "Cross-border money discovery", detail: "Sourced corridor comparisons and FX references; fiat execution remains partner-dependent.", status: "READ ONLY / RESEARCH" },
  { tier: "TIER B · PLATFORM", name: "DEX, merchant gateway & treasury", detail: "Reuse supported swap, settlement and business workflows; no fake liquidity or live fiat acquiring.", status: "TESTNET / PLANNED" },
  { tier: "TIER B · PLATFORM", name: "Recurring billing, markets & tax tools", detail: "Local schedules, provider-attributed market data and read-only export foundations.", status: "LOCAL / READ ONLY" },
  { tier: "TIER C · FUTURE", name: "Tokenized assets, finance & credit", detail: "Paper trading, supply-chain finance, reputation, savings circles and lending concepts.", status: "SIMULATION / RESEARCH" },
];

export default function GlobalPlatformRoadmap() {
  return <div className="global-roadmap">
    <section className="roadmap-hero">
      <div className="roadmap-kicker"><ShieldCheck size={14}/> QRYNTEX · GLOBAL ON-CHAIN FINANCIAL PLATFORM</div>
      <h2>One account. Six divisions. Shared financial infrastructure.</h2>
      <p>Build a non-custodial financial operating platform around real user jobs—not a collection of disconnected demos. Existing workflows are reused first; new money movement stays testnet-only until the required reviews and approvals exist.</p>
      <div className="roadmap-hero-meta"><span>BASE SEPOLIA · TESTNET WRITES</span><span>BASE MAINNET · READ ONLY</span><span>$0 INCREMENTAL BUILD BUDGET</span></div>
    </section>

    <section className="roadmap-section">
      <div className="roadmap-section-head"><div><span>DELIVERY SEQUENCE</span><h3>Dependency-led build plan</h3></div><small>Gates matter more than dates.</small></div>
      <div className="roadmap-stages">{stages.map((stage, index) => <article className="roadmap-stage" key={stage.number}>
        <div className="roadmap-stage-index">{stage.number}</div><div className="roadmap-stage-body">
          <div className="roadmap-stage-title"><h4>{stage.title}</h4><span className={index===0?"current":""}>{stage.status}</span></div>
          <p>{stage.detail}</p><div className="roadmap-gate"><CheckCircle2 size={14}/><span>{stage.gate}</span></div>
        </div>{index<stages.length-1&&<ArrowRight className="roadmap-stage-arrow" size={16}/>}
      </article>)}</div>
    </section>

    <section className="roadmap-section">
      <div className="roadmap-section-head"><div><span>SHARED CORE</span><h3>Ten reusable foundations</h3></div><small>One platform layer across all six divisions.</small></div>
      <div className="roadmap-foundations">{foundations.map(([name, detail], index)=><article className="roadmap-foundation" key={name}><span>{String(index+1).padStart(2,"0")}</span><div><b>{name}</b><p>{detail}</p></div></article>)}</div>
    </section>

    <section className="roadmap-section">
      <div className="roadmap-section-head"><div><span>PRODUCT PORTFOLIO</span><h3>Build broadly. Prove three hero journeys.</h3></div><small>Every card has an honest capability boundary.</small></div>
      <div className="roadmap-products">{tiers.map(item=><article className="roadmap-product" key={item.name}><span>{item.tier}</span><h4>{item.name}</h4><p>{item.detail}</p><b>{item.status}</b></article>)}</div>
    </section>

    <section className="roadmap-boundaries">
      <div className="roadmap-boundary-icon"><ShieldCheck size={20}/></div><div><h3>Release boundaries are part of the product</h3>
      <p>Qryntex is not a licensed bank, payment processor, remittance provider, custodian, broker or lender. Test assets and points have no monetary value. Fiat rails, cards, UPI, payroll payouts, off-ramp, KYC/AML and other regulated services require qualified providers, jurisdiction-specific review, funding and separate approval.</p>
      <p>No seed phrase or private-key collection. No hidden signing, blanket approvals, fabricated liquidity, fake activity or unsupported compliance claims. Production deployment and mainnet writes remain separately gated.</p></div>
    </section>
    <p className="roadmap-footnote"><CircleDashed size={13}/> This is the product roadmap, not a claim that every capability is live. See <code>docs/GLOBAL_ONCHAIN_FINANCIAL_PLATFORM_ROADMAP.md</code> for the full operating, compliance, funding and security plan.</p>
  </div>;
}
