import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowUpRight, BookOpen, CheckCircle2, CircleAlert, Clock3, Compass, Layers3, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { getWalletConnection, onWalletChange, readBaseWalletBalances, type WalletState, type BaseWalletBalances } from "../lib/evidenceAnchor";
import type { MarketAsset } from "../services/intelligence";
import dealFlowArt from "../assets/dealflow-visual.svg";
import businessPassportArt from "../assets/business-passport-visual.svg";
import grantFlowArt from "../assets/grantflow-visual.svg";
import WalletActivitySummary from "./WalletActivitySummary";

type Page = "userguide" | "faq" | "account" | "testnet" | "markets" | "projects" | "opportunities" | "diligence" | "tokenstudio" | "onchain" | "watchlist" | "approvals" | "wallet" | "defi" | "security" | "developer" | "business" | "settlement";
type Event = { key: string; label: string; at: string; kind: "Learning" | "Safety" | "Campaign" };
type Props = { onNavigate: (page: Page) => void; assets: MarketAsset[] };
const STORAGE_KEY = "qryntex.user-dashboard.v1";
const tasks: { key: string; label: string; description: string; kind: Event["kind"]; target: Page; action: string }[] = [
  { key: "guide", label: "Explore the Qryntex user guide", description: "Understand the platform, its sections and current capabilities.", kind: "Learning", target: "userguide", action: "Open user guide" },
  { key: "faq", label: "Review the frequently asked questions", description: "Learn about data sources, wallets, QRYN and product limitations.", kind: "Learning", target: "faq", action: "Read FAQs" },
  { key: "wallet", label: "Complete wallet safety learning", description: "Understand signatures, permissions and how to protect your wallet.", kind: "Safety", target: "account", action: "Wallet safety" },
  { key: "testnet", label: "Understand testnet safety", description: "Learn the difference between testnet assets and real funds.", kind: "Safety", target: "testnet", action: "Explore testnet" },
  { key: "dealflow-rfq", label: "Run a DealFlow procurement scenario", description: "Record sample RFQs from multiple suppliers, compare entered quote details manually and record a purchase decision in the local workspace.", kind: "Campaign", target: "business", action: "Open DealFlow" },
  { key: "dealflow-invoice", label: "Complete an invoice lifecycle scenario", description: "Create a sample invoice, inspect due status and reconcile a simulated partial payment. No real payment is made.", kind: "Campaign", target: "business", action: "Open DealFlow" },
  { key: "passport-evidence", label: "Build a Business Passport evidence pack", description: "Use the existing Trust tab to organise a sample counterparty and non-sensitive evidence note. The full reusable Business Passport workflow is still being built.", kind: "Campaign", target: "business", action: "Open Business Passport" },
  { key: "grantflow-milestone", label: "Complete a GrantFlow milestone simulation", description: "Explore the GrantFlow model and use existing Work/evidence records to sketch a sample milestone. A dedicated grant-programme builder is not yet implemented.", kind: "Campaign", target: "business", action: "Open GrantFlow" },
  { key: "testnet-business", label: "Explore a Base Sepolia business settlement test", description: "Inspect the testnet settlement workflow and contract configuration. Only sign a transaction if the supported test contract is deployed, verified and you explicitly choose to proceed.", kind: "Campaign", target: "settlement", action: "Open testnet settlement" },
  { key: "dealflow-delivery", label: "Record a delivery and acceptance scenario", description: "Connect a sample order to delivery evidence and buyer acceptance in the business workspace.", kind: "Campaign", target: "business", action: "Open DealFlow" }
];
const shortcuts: { title: string; description: string; target: Page; icon: typeof Activity; label: string }[] = [
  { title: "Portfolio & wallet", description: "Inspect your connected wallet and Base native balances.", target: "wallet", icon: Wallet, label: "Open portfolio" },
  { title: "Approval Guard", description: "Inspect ERC-20 spending permissions and testnet revocation.", target: "approvals", icon: ShieldCheck, label: "Manage approvals" },
  { title: "DeFi workspace", description: "Explore Base protocols, liquidity and reported yield markets.", target: "defi", icon: Layers3, label: "Open DeFi" },
  { title: "Onchain activity", description: "Inspect supported transactions and contract events.", target: "onchain", icon: Activity, label: "View activity" },
  { title: "Token & contract studio", description: "Build and inspect supported Base Sepolia test contracts.", target: "tokenstudio", icon: ShieldCheck, label: "Open studio" },
  { title: "Developer tools", description: "Use Base Sepolia diagnostics and developer utilities.", target: "developer", icon: Compass, label: "Open tools" },
  { title: "Security centre", description: "Review available contract and token risk investigation tools.", target: "security", icon: ShieldCheck, label: "Open security" },
  { title: "Market watchlist", description: "Track selected assets and local price thresholds.", target: "watchlist", icon: Activity, label: "Manage watchlist" }
];
function readEvents(): Event[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    const valid = new Map(tasks.map(task => [task.key, task]));
    const seen = new Set<string>();
    return raw.flatMap((item: unknown) => {
      if (!item || typeof item !== "object") return [];
      const value = item as Partial<Event>;
      const task = typeof value.key === "string" ? valid.get(value.key) : undefined;
      if (!task || seen.has(task.key)) return [];
      seen.add(task.key);
      return [{ key: task.key, label: task.label, kind: task.kind, at: typeof value.at === "string" && !Number.isNaN(Date.parse(value.at)) ? value.at : new Date(0).toISOString() }];
    });
  } catch { return []; }
}
export default function UserDashboard({ onNavigate, assets }: Props) {
  const [savedAssetIds] = useState<string[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("qryntex.watchlist.assets.v1") || "[]");
      if (!Array.isArray(raw)) return [];
      return [...new Set(raw.flatMap((item: unknown) => item && typeof item === "object" && typeof (item as {id?: unknown}).id === "string" ? [(item as {id:string}).id] : []))].slice(0, 100);
    } catch { return []; }
  });
  const watchedAssets = savedAssetIds.map(id => assets.find(asset => asset.id === id)).filter((asset): asset is MarketAsset => Boolean(asset));
  const [events, setEvents] = useState<Event[]>(readEvents);
  const [wallet, setWallet] = useState<WalletState | null>(null);
  const [walletChecked, setWalletChecked] = useState(false);
  const [balances, setBalances] = useState<BaseWalletBalances | null>(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [balanceError, setBalanceError] = useState("");
  const [balanceUpdated, setBalanceUpdated] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState("");
  const [storageReady, setStorageReady] = useState(true);
  const completed = useMemo(() => new Set(events.map(event => event.key)), [events]);
  const learningDone = events.filter(event => event.kind === "Learning").length;
  const safetyDone = events.filter(event => event.kind === "Safety").length;
  const progress = Math.round((events.length / tasks.length) * 100);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
      setStorageReady(true);
      setStorageWarning("");
    } catch {
      setStorageReady(false);
      setStorageWarning("Browser storage is unavailable. Your checklist may not persist after leaving this page.");
    }
  }, [events]);

  useEffect(() => {
    let active = true;
    if (!wallet?.address) {
      setBalances(null);
      setBalanceError("");
      setBalanceUpdated(null);
      setBalanceLoading(false);
      return () => { active = false; };
    }
    setBalanceLoading(true);
    setBalanceError("");
    readBaseWalletBalances(wallet.address)
      .then(result => {
        if (active) {
          setBalances(result);
          setBalanceUpdated(new Date().toISOString());
        }
      })
      .catch(error => {
        if (active) {
          setBalances(null);
          setBalanceError(error instanceof Error ? error.message : "Public Base RPC data could not be loaded.");
        }
      })
      .finally(() => { if (active) setBalanceLoading(false); });
    return () => { active = false; };
  }, [wallet?.address]);

  useEffect(() => {
    let active = true;
    const syncWallet = async () => {
      try {
        const current = await getWalletConnection();
        if (active) setWallet(current);
      } catch {
        if (active) setWallet(null);
      } finally {
        if (active) setWalletChecked(true);
      }
    };
    void syncWallet();
    let unsubscribe = () => {};
    try { unsubscribe = onWalletChange(() => void syncWallet()); } catch { /* No injected wallet provider. */ }
    return () => { active = false; unsubscribe(); };
  }, []);

  const complete = (key: string) => {
    const task = tasks.find(item => item.key === key);
    if (!task) return;
    setEvents(current => current.some(event => event.key === key) ? current : [...current, { key, label: task.label, kind: task.kind, at: new Date().toISOString() }]);
  };
  const reset = () => {
    if (window.confirm("Clear this browser's Qryntex learning checklist and local activity history?")) setEvents([]);
  };

  return <div className="user-dashboard">
    <section className="dashboard-welcome">
      <div className="dashboard-welcome-copy">
        <span className="overline"><Sparkles size={13}/> YOUR QRYNTEX WORKSPACE</span>
        <h2>Good to have you here.</h2>
        <p>Discover, manage, use, build, monitor and verify your onchain world from one place.</p>
        <div className="dashboard-welcome-actions">
          <button className="primary-button" onClick={() => onNavigate("wallet")}>Open wallet workspace <ArrowUpRight size={14}/></button>
          <button className="secondary-button" onClick={() => onNavigate("approvals")}>Inspect approvals</button>
        </div>
      </div>
      <div className="dashboard-score-card">
        <span>TESTNET CHECKLIST PROGRESS</span>
        <strong>{events.length}<small> / {tasks.length}</small></strong>
        <div className="dashboard-progress"><i style={{ width: progress + "%" }}/></div>
        <small>{events.length} of {tasks.length} testnet learning and workflow checks recorded in this browser</small>
        <em>Local checklist only · not QRYN Testnet Points</em>
      </div>
    </section>

    <section className="dashboard-operator-launchpad">
      <div className="dashboard-section-heading"><div><span className="overline">QRYNTEX OPERATING AREAS</span><h2>What do you want to do?</h2><p>Choose one of five operating suites. Each suite groups related workflows without crowding the main navigation.</p></div></div>
      <div className="dashboard-operator-grid dashboard-suite-grid">
        <button onClick={() => onNavigate("wallet")}><span><Wallet size={19}/></span><b>DeFi & Digital Assets</b><small>Wallet, DeFi, swaps and permissions</small><em>Open suite <ArrowUpRight size={12}/></em></button>
        <button onClick={() => onNavigate("projects")}><span><Layers3 size={19}/></span><b>Projects & Capital</b><small>Projects, investors and launch intelligence</small><em>Open suite <ArrowUpRight size={12}/></em></button>
        <button onClick={() => onNavigate("markets")}><span><Activity size={19}/></span><b>Intelligence & Research</b><small>Markets, research and onchain evidence</small><em>Open suite <ArrowUpRight size={12}/></em></button>
        <button onClick={() => onNavigate("testnet")}><span><Sparkles size={19}/></span><b>Build & Test</b><small>Base Sepolia, contracts and developer workflows</small><em>Open suite <ArrowUpRight size={12}/></em></button>
        <button onClick={() => onNavigate("account")}><span><ShieldCheck size={19}/></span><b>Account & Governance</b><small>Wallet access, policy and account controls</small><em>Open suite <ArrowUpRight size={12}/></em></button>
      </div>
    </section>

    <section className="dashboard-operator-launchpad dashboard-business-products">
      <div className="dashboard-section-heading"><div><span className="overline">THE BUSINESS PRODUCT SUITE</span><h2>Three products. One connected operating layer.</h2><p>Start with real-world workflows; use Base Sepolia only where verifiable on-chain events add value.</p></div></div>
      <div className="dashboard-operator-grid dashboard-suite-grid">
        <button onClick={() => onNavigate("business")}><img className="dashboard-business-art" src={dealFlowArt} alt="DealFlow procurement and invoice workflow illustration"/><span><Layers3 size={19}/></span><b>Qryntex DealFlow</b><small>Local foundation: RFQs, suppliers, orders, invoices, delivery and settlement records</small><em>Open product <ArrowUpRight size={12}/></em></button>
        <button onClick={() => onNavigate("business")}><img className="dashboard-business-art" src={businessPassportArt} alt="Business Passport credential and evidence illustration"/><span><ShieldCheck size={19}/></span><b>Qryntex Business Passport</b><small>Local-first trust-note workflow; independent credential verification is not active</small><em>Open product <ArrowUpRight size={12}/></em></button>
        <button onClick={() => onNavigate("business")}><img className="dashboard-business-art" src={grantFlowArt} alt="GrantFlow funding milestones illustration"/><span><Sparkles size={19}/></span><b>Qryntex GrantFlow</b><small>Planned grant-programme workflow; explore current Work and evidence records</small><em>Open product <ArrowUpRight size={12}/></em></button>
      </div>
    </section>

    <section className="dashboard-metrics">
      <article className="dashboard-metric"><span><BookOpen size={16}/> LEARNING</span><strong>{learningDone}<small> / 2</small></strong><p>Guide and FAQ activities</p></article>
      <article className="dashboard-metric"><span><ShieldCheck size={16}/> SAFETY</span><strong>{safetyDone}<small> / 2</small></strong><p>Wallet and testnet education</p></article>
      <article className="dashboard-metric"><span><Wallet size={16}/> WALLET</span><strong className="dashboard-status-value">{!walletChecked ? "Checking" : wallet ? "Connected" : "Not connected"}</strong><p>{wallet ? wallet.address.slice(0, 6) + "…" + wallet.address.slice(-4) + " · Chain " + wallet.chainId : "Connect only when a workflow needs it"}</p></article>
      <article className="dashboard-metric"><span><Activity size={16}/> POINTS LEDGER</span><strong className="dashboard-status-value">Not active</strong><p>Verified wallet-event indexing and synced QRYN Testnet Points are not live</p></article>
    </section>

    <section className="panel dashboard-panel">
      <div className="panel-head"><div><span className="overline">PERSONAL MARKET RADAR</span><h2>Your watchlist</h2><p>Saved assets matched against the current market-feed snapshot in this session.</p></div><button className="text-button" onClick={() => onNavigate("watchlist")}>Manage watchlist <ArrowUpRight size={13}/></button></div>
      {savedAssetIds.length === 0 ? <div className="dashboard-empty"><Activity size={22}/><b>Your market radar is empty</b><p>Save assets in Watchlist to see their latest provider-reported snapshot here.</p><button className="secondary-button" onClick={() => onNavigate("watchlist")}>Build your watchlist <ArrowUpRight size={13}/></button></div> :
        watchedAssets.length > 0 ? <div className="dashboard-watchlist">{watchedAssets.slice(0, 4).map(asset => <article className="dashboard-watchlist-row" key={asset.id}><div className="dashboard-watchlist-identity"><img src={asset.image} alt="" loading="lazy"/><span><b>{asset.name}</b><small>{asset.symbol.toUpperCase()}</small></span></div><strong>{asset.current_price.toLocaleString("en-US", {style:"currency",currency:"USD",maximumFractionDigits:asset.current_price < 1 ? 6 : 2})}</strong><span className={(asset.price_change_percentage_24h ?? 0) >= 0 ? "positive" : "negative"}>{asset.price_change_percentage_24h == null ? "—" : (asset.price_change_percentage_24h >= 0 ? "+" : "") + asset.price_change_percentage_24h.toFixed(2) + "%"}</span></article>)}</div> :
        <div className="dashboard-empty"><CircleAlert size={20}/><b>Saved assets are not in the current feed</b><p>{savedAssetIds.length} saved entries exist locally, but none currently match the available top-assets response. No substitute prices are shown.</p></div>}
      <div className="dashboard-history-footer"><span>{savedAssetIds.length} saved locally · {watchedAssets.length} matched to current feed</span><span>Market data may be delayed or unavailable</span></div>
      <p className="table-note">Prices and 24-hour changes are provider-reported snapshots, not executable quotes. This view does not execute trades or send background alerts. Saved watchlist data remains in this browser and is not synchronized.</p>
    </section>

    <section className="panel dashboard-panel dashboard-wallet-snapshot">
      <div className="panel-head"><div><span className="overline">WALLET ACTIVITY CONTEXT</span><h2>Base network overview</h2><p>Wallet connection refreshes public Base ETH balances and account transaction counts. It does not yet provide a complete transaction history or award points.</p></div><Wallet size={18}/></div>
      {!wallet ? <div className="dashboard-empty"><Wallet size={22}/><b>Connect a wallet to view its public snapshot</b><p>Qryntex checks existing wallet permission only. This dashboard does not request a connection or sign messages.</p></div> :
        <div className="dashboard-balance-grid">
          <article className="dashboard-balance-card"><span>BASE MAINNET · 8453</span><strong>{balanceLoading ? "Loading…" : balances ? balances.mainnet.balanceEth + " ETH" : "Unavailable"}</strong><small>{balances ? "Account transaction count (nonce): " + balances.mainnet.transactionCount : "Mainnet read-only · no write actions"}</small></article>
          <article className="dashboard-balance-card"><span>BASE SEPOLIA · 84532</span><strong>{balanceLoading ? "Loading…" : balances ? balances.sepolia.balanceEth + " ETH" : "Unavailable"}</strong><small>{balances ? "Account transaction count (nonce): " + balances.sepolia.transactionCount : "Testnet ETH has no intended monetary value"}</small></article>
        </div>}
      {balanceError && <div className="dashboard-storage-warning">{balanceError} Public RPC providers may be unavailable or rate-limited.</div>}
      <div className="dashboard-history-footer"><span>{balanceUpdated ? "Last checked " + new Date(balanceUpdated).toLocaleString() + " · Public RPC observations" : "Balances load only when a wallet is already connected"}</span>{wallet && <button className="text-button" disabled={balanceLoading} onClick={() => { const address = wallet.address; setBalanceLoading(true); setBalanceError(""); readBaseWalletBalances(address).then(result => { setBalances(result); setBalanceUpdated(new Date().toISOString()); }).catch(error => setBalanceError(error instanceof Error ? error.message : "Public RPC data could not be loaded.")).finally(() => setBalanceLoading(false)); }}> {balanceLoading ? "Refreshing…" : "Refresh snapshot"} </button>}</div>
      <p className="table-note">Data source: public Base RPC endpoints (mainnet.base.org and sepolia.base.org). Balances are native ETH only; they exclude ERC-20 tokens, NFTs, bridged positions and other networks. Transaction count is the account nonce, not a complete activity history. Full wallet-event indexing and QRYN Testnet Points attribution are not active. RPC observations can be delayed or unavailable.</p>
    </section>
    <WalletActivitySummary wallet={wallet} onNavigate={() => onNavigate("onchain")}/>

    <section className="panel dashboard-panel">
      <div className="panel-head"><div><span className="overline">TESTNET PRODUCT ACTIVITY</span><h2>Explore. Execute. Verify.</h2><p>Complete realistic DealFlow, Business Passport and GrantFlow scenarios. This local checklist is separate from QRYN Testnet Points, which are not being issued yet.</p></div><span className="dashboard-count">{events.length}/{tasks.length} CHECKS RECORDED</span></div>
      <div className="dashboard-points-status"><div><span>QRYN TESTNET POINTS</span><b>Issuance not active</b><p>When activated, eligible points will be attributed to verified Qryntex product events. Wallet connection alone, balances, arbitrary transfers, trading volume and referrals do not qualify.</p></div><div><span>WALLET LINK</span><b>{wallet ? wallet.address.slice(0, 6) + "…" + wallet.address.slice(-4) : "Not connected"}</b><p>{wallet ? "Connected address is available for wallet-dependent features; complete event indexing is not active." : "Connect only when a wallet-dependent testnet workflow requires it."}</p></div></div>
      <div className="dashboard-checklist">{tasks.map((task, index) => {
        const done = completed.has(task.key);
        return <article className={"dashboard-checklist-item " + (done ? "is-complete" : "")} key={task.key}>
          <div className="dashboard-task-index">{done ? <CheckCircle2 size={18}/> : String(index + 1).padStart(2, "0")}</div>
          <div className="dashboard-task-copy"><b>{task.label}</b><p>{task.description}</p><span>{task.kind} · local checklist · once per browser profile</span></div>
          <div className="dashboard-task-actions"><button className="secondary-button" onClick={() => onNavigate(task.target)}>{task.action} <ArrowUpRight size={13}/></button><button className={done ? "dashboard-complete-button" : "primary-button"} disabled={done} onClick={() => complete(task.key)}>{done ? "Completed" : "Mark complete"}</button></div>
        </article>;
      })}</div>
      <div className="dashboard-policy-note"><CircleAlert size={16}/><span>Checklist completions are self-attested and stored in this browser. They are not verified campaign activity, QRYN Testnet Points, airdrop eligibility, governance rights or promised rewards.</span></div>
    </section>

    <section className="dashboard-section-heading"><div><span className="overline">BUILD & DISCOVER</span><h2>More operating tools</h2><p>Continue into contract, developer, security and discovery workflows.</p></div></section>
    <section className="dashboard-shortcuts">{shortcuts.map(item => <button className="dashboard-shortcut" key={item.target} onClick={() => onNavigate(item.target)}><span className="dashboard-shortcut-icon"><item.icon size={18}/></span><span><b>{item.title}</b><small>{item.description}</small><em>{item.label} <ArrowUpRight size={12}/></em></span></button>)}</section>

    <section className="panel dashboard-panel">
      <div className="panel-head"><div><span className="overline">RECENT ACTIVITY</span><h2>Your learning history</h2><p>Only local checklist activity recorded in this browser is shown here.</p></div><Clock3 size={18}/></div>
      {events.length ? <div className="dashboard-activity-list">{[...events].sort((a, b) => b.at.localeCompare(a.at)).map(event => <article key={event.key}><CheckCircle2 size={17}/><div><b>{event.label}</b><small>{event.kind} · {new Date(event.at).toLocaleString()}</small></div><strong>RECORDED</strong></article>)}</div> : <div className="dashboard-empty"><Activity size={22}/><b>Your activity will appear here</b><p>Record a testnet checklist step to create your first local activity entry.</p></div>}
      <div className="dashboard-history-footer"><span>{storageReady ? "Browser storage available" : "Browser storage unavailable"} · {events.length} local records</span>{events.length > 0 && <button className="text-button" onClick={reset}>Clear local history</button>}</div>
      {storageWarning && <p className="dashboard-storage-warning">{storageWarning}</p>}
    </section>

    <section className="dashboard-bottom-grid">
      <article className="dashboard-info-card"><span className="overline"><ShieldCheck size={13}/> WALLET & SAFETY</span><h3>You stay in control.</h3><p>Qryntex does not ask for seed phrases or private keys. Wallet connection does not grant custody. Review every signature and transaction in your wallet.</p><button className="text-button" onClick={() => onNavigate("account")}>Review wallet access <ArrowUpRight size={13}/></button></article>
      <article className="dashboard-info-card"><span className="overline"><Layers3 size={13}/> NETWORK STATUS</span><h3>Testnet first. Mainnet read-only.</h3><p>Supported writes are restricted to Base Sepolia. Mainnet write actions and production deployments remain disabled.</p><button className="text-button" onClick={() => onNavigate("testnet")}>Open Base Sepolia <ArrowUpRight size={13}/></button></article>
    </section>
    <p className="dashboard-disclaimer">The checklist shown here is local, self-attested and may be erased when browser data is cleared. It is not QRYN Testnet Points. No QRYN Testnet Points are currently issued. Future points attribution requires verified, deduplicated Qryntex activity, an operational event indexer and a server-side ledger. Wallet connection, balances, arbitrary transfers, transaction value, trading volume and referrals do not earn points. No airdrop, allocation or reward is guaranteed.</p>
  </div>;
}
