import { ArrowRight, BriefcaseBusiness, ChartNoAxesCombined, Compass, Fingerprint, FlaskConical, WalletCards } from "lucide-react";

const journeys = [
  { id: "payments", title: "Explore a settlement flow", division: "PAYMENTS", description: "Understand a milestone workflow, inspect its testnet boundary and review the preflight path.", destination: "settlement", action: "Open settlement", icon: WalletCards, mode: "TESTNET" },
  { id: "business", title: "Connect a business lifecycle", division: "BUSINESS", description: "Move from a counterparty and work item through procurement, evidence and invoice records.", destination: "business", action: "Open DealFlow", icon: BriefcaseBusiness, mode: "LOCAL" },
  { id: "markets", title: "Research an asset or protocol", division: "MARKETS", description: "Start with attributed market observations, then continue into deeper diligence.", destination: "markets", action: "Explore markets", icon: ChartNoAxesCombined, mode: "READ ONLY" },
  { id: "trust", title: "Review wallet permissions", division: "IDENTITY & TRUST", description: "Inspect approvals and understand what a wallet permission allows before acting.", destination: "approvals", action: "Open Approval Guard", icon: Fingerprint, mode: "TESTNET" },
  { id: "intelligence", title: "Trace a research claim", division: "INTELLIGENCE", description: "Explore the evidence graph and distinguish provider observations from verified facts.", destination: "engine", action: "Open evidence graph", icon: FlaskConical, mode: "RESEARCH" },
  { id: "community", title: "Learn through a test scenario", division: "COMMUNITY", description: "Choose an educational campaign and review its local progress and limitations.", destination: "campaign", action: "Explore learning", icon: Compass, mode: "LOCAL" },
];

export default function ConnectedJourneys({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <section className="connected-journeys" aria-labelledby="connected-journeys-title">
      <div className="connected-journeys-heading">
        <div><span>START WITH A GOAL</span><h2 id="connected-journeys-title">Connected journeys across Qryntex</h2><p>Choose an outcome and follow a guided route into the relevant workspace.</p></div>
        <span className="connected-journeys-count">06 DIVISIONS</span>
      </div>
      <div className="connected-journeys-grid">
        {journeys.map((journey) => {
          const Icon = journey.icon;
          return (
            <article className="connected-journey-card" key={journey.id}>
              <div className="connected-journey-top"><span className="connected-journey-icon"><Icon size={17} /></span><span className="connected-journey-division">{journey.division}</span></div>
              <h3>{journey.title}</h3>
              <p>{journey.description}</p>
              <div className="connected-journey-foot"><span>{journey.mode}</span><button type="button" onClick={() => onNavigate(journey.destination)}>{journey.action}<ArrowRight size={14} /></button></div>
            </article>
          );
        })}
      </div>
      <p className="connected-journeys-note">These are guided navigation paths, not automated transfers of data between workspaces. Each feature retains its stated storage and capability limits.</p>
    </section>
  );
}
