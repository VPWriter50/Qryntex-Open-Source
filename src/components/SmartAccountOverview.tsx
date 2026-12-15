import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight, ShieldCheck, Wallet, RefreshCw, CircleHelp, Landmark, Globe2, CreditCard, BriefcaseBusiness, Clock3 } from "lucide-react";
import { readBaseWalletBalances, type BaseWalletBalances, type WalletState } from "../lib/evidenceAnchor";
import "./SmartAccountOverview.css";

type Props = { wallet: WalletState | null };

const capabilities = [
  { name: "Send & receive", detail: "Wallet-confirmed token transfers", status: "TESTNET SCOPE", icon: ArrowUpRight },
  { name: "Currency conversion", detail: "Reference rates and quote comparison", status: "PLANNED", icon: ArrowLeftRight },
  { name: "Payment links & QR", detail: "Payment request workflows", status: "LOCAL / SIMULATION", icon: ArrowDownLeft },
  { name: "Business account", detail: "Invoices, obligations and approvals", status: "LOCAL WORKSPACE", icon: BriefcaseBusiness },
  { name: "Cards & bank rails", detail: "Requires regulated partner integrations", status: "PARTNER DEPENDENCY", icon: CreditCard },
  { name: "Savings & vaults", detail: "Goals first; no live yield promise", status: "PLANNED", icon: Landmark },
];

export default function SmartAccountOverview({ wallet }: Props) {
  const [balances, setBalances] = useState<BaseWalletBalances | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    if (!wallet) { setBalances(null); setError(""); return; }
    setLoading(true); setError("");
    void readBaseWalletBalances(wallet.address)
      .then(value => { if (active) setBalances(value); })
      .catch(reason => { if (active) setError(reason instanceof Error ? reason.message : "Wallet balances are unavailable."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [wallet?.address]);

  const refresh = () => {
    if (!wallet) return;
    setLoading(true); setError("");
    void readBaseWalletBalances(wallet.address)
      .then(value => setBalances(value))
      .catch(reason => setError(reason instanceof Error ? reason.message : "Wallet balances are unavailable."))
      .finally(() => setLoading(false));
  };

  return <section className="panel qx-smart-account">
    <div className="panel-head">
      <div><span className="overline">QRYNTEX MONEY · FLAGSHIP EXPERIENCE</span><h2>Smart Account</h2><p>One self-custodied account experience across payments, business and markets.</p></div>
      <span className="qx-smart-account-mark"><Wallet size={20}/></span>
    </div>
    <div className="qx-account-banner">
      <div><span>ACCOUNT MODEL</span><b>Self-custodied wallet</b><small>{wallet ? "Connected wallet context" : "Connect a wallet to inspect your balances"}</small></div>
      <div className="qx-account-banner-status"><ShieldCheck size={15}/> NON-CUSTODIAL DESIGN</div>
    </div>
    <div className="qx-account-balances">
      <article><div><span>BASE SEPOLIA</span><span className="qx-account-state">TESTNET</span></div><strong>{loading ? "Loading…" : balances ? balances.sepolia.balanceEth + " ETH" : "—"}</strong><small>{balances ? "Native test ETH · no monetary value" : error || "Wallet connection required"}</small></article>
      <article><div><span>BASE MAINNET</span><span className="qx-account-state read">READ ONLY</span></div><strong>{loading ? "Loading…" : balances ? balances.mainnet.balanceEth + " ETH" : "—"}</strong><small>{balances ? "Native ETH · public RPC observation" : "Wallet connection required"}</small></article>
    </div>
    <div className="qx-account-balance-foot"><span>{error ? "Balance read unavailable: " + error : "Native ETH only · ERC-20 and fiat balances are not aggregated here."}</span><button type="button" onClick={refresh} disabled={!wallet || loading}><RefreshCw size={13}/> Refresh</button></div>
    <div className="qx-account-capability-head"><div><b>Account capabilities</b><small>Product roadmap, with current availability shown honestly</small></div><span><CircleHelp size={14}/> Status guide</span></div>
    <div className="qx-account-capabilities">
      {capabilities.map(item => { const Icon = item.icon; return <article key={item.name}><span className="qx-account-cap-icon"><Icon size={16}/></span><div><b>{item.name}</b><small>{item.detail}</small></div><span className="qx-account-cap-status">{item.status}</span></article>; })}
    </div>
    <div className="qx-account-disclosure"><Globe2 size={15}/><span>Qryntex is a Web3 software project, not a licensed bank. Fiat accounts, UPI, cards, payroll payouts and crypto-to-fiat redemption require eligible regulated partners. No fiat balance or deposit is represented here.</span></div>
  </section>;
}
