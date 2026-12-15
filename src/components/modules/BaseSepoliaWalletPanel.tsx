import React, { useState } from 'react';
import {
  asErrorMessage,
  connectBaseSepolia,
  refreshBaseSepoliaBalance,
  sendBaseSepoliaTestEth,
} from '../../lib/chain/baseSepolia';

export function BaseSepoliaWalletPanel() {
  const [address, setAddress] = useState<`0x${string}` | null>(null);
  const [balance, setBalance] = useState('');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('0.0001');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [explorerUrl, setExplorerUrl] = useState('');

  async function connect() {
    setBusy(true); setMessage(''); setExplorerUrl('');
    try {
      const result = await connectBaseSepolia();
      setAddress(result.address); setBalance(result.balance);
      setMessage('Connected to Base Sepolia. Testnet ETH only; no real-value assets.');
    } catch (error) { setMessage(asErrorMessage(error)); }
    finally { setBusy(false); }
  }

  async function refresh() {
    if (!address) return;
    setBusy(true); setMessage('');
    try { setBalance(await refreshBaseSepoliaBalance(address)); }
    catch (error) { setMessage(asErrorMessage(error)); }
    finally { setBusy(false); }
  }

  async function send() {
    if (!address) return;
    const confirmed = window.confirm(`Send ${amount} test ETH on Base Sepolia to ${recipient}? This is a public testnet transaction and cannot be reversed.`);
    if (!confirmed) return;
    setBusy(true); setMessage('Waiting for wallet confirmation and Base Sepolia receipt…'); setExplorerUrl('');
    try {
      const result = await sendBaseSepoliaTestEth(address, recipient, amount);
      setExplorerUrl(result.explorerUrl);
      setBalance(await refreshBaseSepoliaBalance(address));
      setMessage('Transaction confirmed on Base Sepolia. Testnet ETH has no monetary value.');
    } catch (error) { setMessage(asErrorMessage(error)); }
    finally { setBusy(false); }
  }

  return (
    <section className="rounded-2xl border border-cyan-300 dark:border-cyan-900/60 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div>
        <div className="text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-300">LIVE TESTNET CONNECTION · CHAIN ID 84532</div>
        <h2 className="text-lg font-bold mt-1">Base Sepolia Wallet & Native Transfer</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Connect an injected wallet, read its test ETH balance, and send native test ETH. Every transfer requires wallet approval. No private key or seed phrase is requested by Qryntex.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={connect} className="h-9 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white disabled:opacity-50">{busy ? 'Working…' : address ? 'Reconnect wallet' : 'Connect wallet'}</button>
        <button type="button" disabled={busy || !address} onClick={refresh} className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold disabled:opacity-50">Refresh balance</button>
      </div>
      {address && <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-xs space-y-1"><div className="font-mono break-all">{address}</div><div>Base Sepolia balance: <strong>{balance} ETH</strong></div></div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-xs space-y-1"><span>Recipient address</span><input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="0x…" className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 font-mono"/></label>
        <label className="text-xs space-y-1"><span>Amount (test ETH)</span><input value={amount} onChange={e => setAmount(e.target.value)} inputMode="decimal" className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 font-mono"/></label>
      </div>
      <button type="button" disabled={busy || !address} onClick={send} className="h-10 rounded-lg bg-teal-700 px-4 text-xs font-semibold text-white disabled:opacity-50">Review & send test ETH</button>
      {message && <p role="status" className="text-xs text-slate-700 dark:text-slate-300 break-words">{message}</p>}
      {explorerUrl && <a href={explorerUrl} target="_blank" rel="noreferrer" className="block text-xs text-cyan-700 dark:text-cyan-300 underline">View confirmed transaction on Base Sepolia Explorer</a>}
      <p className="text-[11px] text-amber-700 dark:text-amber-300">Testnet only. Do not send real funds. Faucet availability and public RPC service are not guaranteed. This first milestone supports native test ETH only; stablecoin contracts and escrow are separate follow-up work.</p>
    </section>
  );
}
