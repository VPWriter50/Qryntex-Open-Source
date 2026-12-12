import { useCallback, useEffect, useState } from "react";
import { Activity, ArrowUpRight, Blocks, CircleCheck, CircleX, Clock3, Copy, ExternalLink, Gauge, RefreshCw, Wallet } from "lucide-react";
import { BASE_SEPOLIA, formatEth, rpc, shortenAddress } from "./lib/baseSepolia";

type WalletProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: string, callback: (...args: unknown[]) => void) => void;
};

declare global {
  interface Window { ethereum?: WalletProvider }
}

type NetworkData = {
  blockNumber: number;
  blockTime: string;
  gasGwei: string;
  latency: number;
};

export default function App() {
  const [data, setData] = useState<NetworkData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [wallet, setWallet] = useState("");
  const [walletChain, setWalletChain] = useState("");
  const [balance, setBalance] = useState("");
  const [copied, setCopied] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    const started = performance.now();
    try {
      const [blockHex, gasHex] = await Promise.all([
        rpc<string>("eth_blockNumber"),
        rpc<string>("eth_gasPrice"),
      ]);
      const block = await rpc<{ timestamp: string }>("eth_getBlockByNumber", [blockHex, false]);
      setData({
        blockNumber: Number.parseInt(blockHex, 16),
        blockTime: new Date(Number.parseInt(block.timestamp, 16) * 1000).toLocaleString(),
        gasGwei: (Number.parseInt(gasHex, 16) / 1e9).toFixed(4),
        latency: Math.round(performance.now() - started),
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to reach Base Sepolia RPC");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadBalance = useCallback(async (address: string) => {
    if (!window.ethereum) return;
    try {
      const result = await window.ethereum.request({
        method: "eth_getBalance",
        params: [address, "latest"],
      }) as string;
      setBalance(formatEth(result));
    } catch {
      setBalance("");
    }
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError("No injected wallet found. Install a compatible EVM wallet to connect.");
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" }) as string[];
      const chain = await window.ethereum.request({ method: "eth_chainId" }) as string;
      if (accounts[0]) {
        setWallet(accounts[0]);
        setWalletChain(chain);
        await loadBalance(accounts[0]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Wallet connection was not completed");
    }
  };

  const switchNetwork = async () => {
    if (!window.ethereum) return;
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BASE_SEPOLIA.chainIdHex }],
      });
      const chain = await window.ethereum.request({ method: "eth_chainId" }) as string;
      setWalletChain(chain);
      if (wallet) await loadBalance(wallet);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not switch network");
    }
  };

  useEffect(() => {
    void refresh();
    if (!window.ethereum?.on) return;
    const onAccounts = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      setWallet(accounts?.[0] || "");
      if (accounts?.[0]) void loadBalance(accounts[0]);
      else setBalance("");
    };
    const onChain = (...args: unknown[]) => setWalletChain(String(args[0] || ""));
    window.ethereum.on("accountsChanged", onAccounts);
    window.ethereum.on("chainChanged", onChain);
  }, [refresh, loadBalance]);

  const copyAddress = async () => {
    if (!wallet) return;
    await navigator.clipboard.writeText(wallet);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const correctChain = walletChain.toLowerCase() === BASE_SEPOLIA.chainIdHex;

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Qryntex home"><span className="brand-mark">Q</span><span>qryntex<span className="brand-dot">.</span></span></a>
        <div className="top-meta"><span className="live-dot" /> TESTNET ENVIRONMENT <span className="top-divider" /> BASE SEPOLIA</div>
        <a className="top-link" href={BASE_SEPOLIA.explorerUrl} target="_blank" rel="noreferrer">Explorer <ExternalLink size={14} /></a>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-line" /> DEVELOPER TOOLKIT / 001</div>
        <h1>Build on Base.<br /><span>Verify every layer.</span></h1>
        <p className="hero-copy">A read-only network intelligence console for Base Sepolia. Inspect network health, block production, gas conditions, and your connected wallet.</p>
        <div className="hero-actions">
          <button className="button button-primary" onClick={() => void refresh()} disabled={loading}><RefreshCw size={16} className={loading ? "spin" : ""} /> {loading ? "Refreshing…" : "Refresh network"}</button>
          <span className="network-pill"><span className="live-dot" /> Base Sepolia · 84532</span>
        </div>
      </section>

      {error && <div className="error-banner"><CircleX size={17} /> {error}</div>}

      <section className="section-heading"><div><div className="eyebrow">LIVE NETWORK TELEMETRY</div><h2>Network overview</h2></div><span className="updated-label">{data ? "RPC response received" : "Awaiting RPC response"}</span></section>

      <section className="metrics-grid">
        <article className="metric-card"><div className="metric-top"><span>Latest block</span><Blocks size={17} /></div><strong>{data ? data.blockNumber.toLocaleString() : "—"}</strong><small>Base Sepolia height</small></article>
        <article className="metric-card"><div className="metric-top"><span>RPC latency</span><Gauge size={17} /></div><strong>{data ? `${data.latency} ms` : "—"}</strong><small>Measured round-trip time</small></article>
        <article className="metric-card"><div className="metric-top"><span>Gas price</span><Activity size={17} /></div><strong>{data ? data.gasGwei : "—"}</strong><small>Gwei · current estimate</small></article>
        <article className="metric-card"><div className="metric-top"><span>Network status</span>{data ? <CircleCheck size={17} /> : <Clock3 size={17} />}</div><strong className={data ? "status-good" : ""}>{data ? "Operational" : loading ? "Checking" : "Unknown"}</strong><small>{data ? "Public RPC responding" : "Waiting for response"}</small></article>
      </section>

      <section className="lower-grid">
        <article className="panel">
          <div className="panel-heading"><div><div className="eyebrow">NETWORK DETAILS</div><h3>Chain diagnostics</h3></div><Blocks size={19} /></div>
          <div className="detail-row"><span>Network</span><strong>Base Sepolia</strong></div>
          <div className="detail-row"><span>Chain ID</span><strong>84532</strong></div>
          <div className="detail-row"><span>Native currency</span><strong>Ether (ETH)</strong></div>
          <div className="detail-row"><span>Latest block time</span><strong>{data?.blockTime || "—"}</strong></div>
          <div className="detail-row"><span>RPC endpoint</span><strong className="mono">sepolia.base.org</strong></div>
          <a className="panel-link" href={BASE_SEPOLIA.explorerUrl} target="_blank" rel="noreferrer">Open Base Sepolia explorer <ArrowUpRight size={15} /></a>
        </article>

        <article className="panel wallet-panel">
          <div className="panel-heading"><div><div className="eyebrow">OPTIONAL CONNECTION</div><h3>Wallet inspector</h3></div><Wallet size={19} /></div>
          <p className="panel-copy">Connect an injected EVM wallet to inspect its address, active chain, and testnet balance. This tool never signs or sends transactions.</p>
          {!wallet ? <button className="button button-primary full-button" onClick={() => void connectWallet()}><Wallet size={16} /> Connect wallet</button> : <>
            <div className="wallet-address"><span>{shortenAddress(wallet)}</span><button className="icon-button" onClick={() => void copyAddress()} aria-label="Copy wallet address"><Copy size={15} /></button>{copied && <small>Copied</small>}</div>
            <div className="detail-row"><span>Active chain</span><strong>{correctChain ? "Base Sepolia" : `Chain ${Number.parseInt(walletChain || "0x0", 16)}`}</strong></div>
            <div className="detail-row"><span>Testnet balance</span><strong>{balance ? `${balance} ETH` : "Unavailable"}</strong></div>
            {!correctChain && <button className="button button-secondary full-button" onClick={() => void switchNetwork()}>Switch to Base Sepolia</button>}
          </>}
          <div className="safety-note"><CircleCheck size={15} /> Read-only wallet inspection · No signing · No transactions</div>
        </article>
      </section>

      <footer><span>QRYNTEX <span className="brand-dot">/</span> THE INTELLIGENCE LAYER FOR WEB3</span><span>EARLY DEVELOPMENT BUILD · NOT A COMMERCIAL RELEASE</span></footer>
    </main>
  );
}
