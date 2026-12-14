import { useEffect, useRef, useState } from "react";
import { Activity, ArrowUpRight, RefreshCw, ShieldCheck } from "lucide-react";
import { formatEther } from "viem";
import type { WalletState } from "../lib/evidenceAnchor";

type Tx = { hash?: string; method?: string; status?: string; timestamp?: string; value?: string; to?: { hash?: string } | null };
type Transfer = { transaction_hash?: string; timestamp?: string; from?: { hash?: string }; to?: { hash?: string }; token?: { name?: string; symbol?: string; decimals?: string }; total?: { value?: string } };
type ActivityData = { transactions: Tx[]; transfers: Transfer[] };
type ExplorerPage<T> = { items?: T[] };
const API = "https://base-sepolia.blockscout.com/api/v2";
const EXPLORER = "https://base-sepolia.blockscout.com";
const short = (value?: string) => value ? value.slice(0, 8) + "…" + value.slice(-6) : "—";
const time = (value?: string) => value ? new Date(value).toLocaleString() : "Time unavailable";
const nativeValue = (value?: string) => { try { return formatEther(BigInt(value ?? "0")) + " ETH"; } catch { return "—"; } };
const tokenValue = (value?: string, decimals?: string) => {
  try {
    const d = Math.max(0, Math.min(36, Number(decimals ?? "18")));
    const n = BigInt(value ?? "0"), base = 10n ** BigInt(d);
    const fraction = (n % base).toString().padStart(d, "0").replace(/0+$/, "");
    return (n / base).toString() + (fraction ? "." + fraction : "");
  } catch { return "—"; }
};

export default function WalletActivitySummary({ wallet, onNavigate }: { wallet: WalletState | null; onNavigate: () => void }) {
  const requestSequence = useRef(0);
  const [data, setData] = useState<ActivityData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshed, setRefreshed] = useState<string | null>(null);

  const load = async (address: string) => {
    const sequence = ++requestSequence.current;
    setLoading(true); setError(""); setData(null);
    const base = "/addresses/" + address;
    const results = await Promise.allSettled([
      fetch(API + base + "/transactions", { headers: { accept: "application/json" }, signal: AbortSignal.timeout(12000) }).then(async response => {
        if (!response.ok) throw new Error("Transactions HTTP " + response.status);
        return await response.json() as ExplorerPage<Tx>;
      }),
      fetch(API + base + "/token-transfers?type=ERC-20,ERC-721,ERC-1155", { headers: { accept: "application/json" }, signal: AbortSignal.timeout(12000) }).then(async response => {
        if (!response.ok) throw new Error("Token transfers HTTP " + response.status);
        return await response.json() as ExplorerPage<Transfer>;
      })
    ]);
    const transactions = results[0].status === "fulfilled" ? (results[0].value.items ?? []) : [];
    const transfers = results[1].status === "fulfilled" ? (results[1].value.items ?? []) : [];
    const failures = results.flatMap((result, index) => result.status === "rejected" ? [index === 0 ? "Transaction history" : "Token transfer history"] : []);
    if (sequence !== requestSequence.current) return;
    setData({ transactions, transfers });
    setError(failures.length === 2 ? "Base Sepolia explorer activity is unavailable. Try again later." : failures.length ? failures.join(" and ") + " could not be loaded." : "");
    setRefreshed(new Date().toISOString());
    setLoading(false);
  };

  useEffect(() => {
    requestSequence.current++;
    setData(null); setError(""); setRefreshed(null);
    if (wallet?.chainId === 84532) void load(wallet.address);
    else setLoading(false);
    return () => { requestSequence.current++; };
  }, [wallet?.address, wallet?.chainId]);

  return <section className="panel dashboard-panel dashboard-wallet-activity">
    <div className="panel-head"><div><span className="overline">OBSERVED WALLET ACTIVITY · BASE SEPOLIA</span><h2>Recent testnet activity</h2><p>When a wallet is connected on Base Sepolia, Qryntex automatically reads recent public transactions and token transfers from Blockscout.</p></div><button type="button" className="text-button" onClick={onNavigate}>Full activity <ArrowUpRight size={13}/></button></div>
    {!wallet ? <div className="dashboard-empty"><Activity size={22}/><b>Connect a wallet to inspect its testnet activity</b><p>Only public explorer records are read. Qryntex does not request a signature or send a transaction for this view.</p></div>
      : wallet.chainId !== 84532 ? <div className="dashboard-empty"><ShieldCheck size={22}/><b>Switch to Base Sepolia</b><p>Current wallet chain: {wallet.chainId}. Testnet activity is shown only for chain ID 84532.</p></div>
      : <><div className="dashboard-history-footer"><span>{refreshed ? "Explorer checked " + time(refreshed) : "Checking public explorer…"}</span><button className="text-button" disabled={loading} onClick={() => void load(wallet.address)}><RefreshCw size={13}/>{loading ? "Refreshing…" : "Refresh activity"}</button></div>
        {error && <div className="dashboard-storage-warning">{error} Explorer data can be delayed, rate-limited or incomplete.</div>}
        {loading && !data ? <div className="dashboard-empty"><Activity size={20}/><b>Loading wallet activity</b><p>Reading recent transactions and token transfers from the Base Sepolia explorer.</p></div> : data && <div className="dashboard-activity-grid">
          <div className="dashboard-activity-column"><div className="dashboard-activity-heading"><b>Transactions</b><span>{data.transactions.length} returned</span></div>
            {data.transactions.length ? data.transactions.slice(0, 5).map((tx, index) => <article className="dashboard-chain-row" key={tx.hash ?? index}><div><b>{tx.method || "Contract / transfer"}</b><small>{time(tx.timestamp)} · {tx.status || "Status unavailable"}</small></div><strong>{nativeValue(tx.value)}</strong>{tx.hash ? <a href={EXPLORER + "/tx/" + tx.hash} target="_blank" rel="noreferrer" aria-label="Open transaction in Base Sepolia explorer">{short(tx.hash)} <ArrowUpRight size={12}/></a> : <span>—</span>}</article>) : <p className="table-note">No indexed transactions returned for this address.</p>}
          </div>
          <div className="dashboard-activity-column"><div className="dashboard-activity-heading"><b>Token transfers</b><span>{data.transfers.length} returned</span></div>
            {data.transfers.length ? data.transfers.slice(0, 5).map((transfer, index) => <article className="dashboard-chain-row" key={(transfer.transaction_hash ?? "transfer") + index}><div><b>{transfer.token?.symbol || transfer.token?.name || "Token transfer"}</b><small>{time(transfer.timestamp)} · To {short(transfer.to?.hash)}</small></div><strong>{tokenValue(transfer.total?.value, transfer.token?.decimals)} {transfer.token?.symbol || ""}</strong>{transfer.transaction_hash ? <a href={EXPLORER + "/tx/" + transfer.transaction_hash} target="_blank" rel="noreferrer" aria-label="Open transfer in Base Sepolia explorer">{short(transfer.transaction_hash)} <ArrowUpRight size={12}/></a> : <span>—</span>}</article>) : <p className="table-note">No indexed token transfers returned for this address.</p>}
          </div>
        </div>}
        <p className="table-note">Source: Base Sepolia Blockscout API. This is observed wallet activity, not a complete index of all networks and not a QRYN Testnet Points balance. Arbitrary wallet transactions, balances and transfer volume do not earn points. Points issuance remains inactive until Qryntex-specific events are verified and the campaign ledger is live.</p>
      </>}
  </section>;
}
