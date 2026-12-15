import React, { useEffect, useMemo, useState } from 'react';
import { Award, ChevronDown, Copy, ExternalLink, Loader2, LogOut, Wallet, X } from 'lucide-react';
import { isAddress } from 'viem';
import { hasWalletSession, loadWalletProfile, saveWalletProfile, signInQryntexWallet, signOutQryntexWallet } from '../../lib/walletAuth';
import { REGION_LIST } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

const BASE_SEPOLIA_EXPLORER = 'https://sepolia-explorer.base.org/address/';
const POINTS_PER_QRYN = 1000;

function shortAddress(address: string) {
  return address ? `${address.slice(0, 6)}…${address.slice(-4)}` : '';
}

export function WalletRewardsMenu({ onAdminAuthorized }: { onAdminAuthorized?: (authorized: boolean) => void }) {
  const { identity, seasonPoints } = useOnChainOneStore();
  const [address, setAddress] = useState('');
  const [open, setOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState('');
  const [usernameDraft, setUsernameDraft] = useState('');
  const [displayNameDraft, setDisplayNameDraft] = useState('');
  const [regionDraft, setRegionDraft] = useState('IND');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.ethereum) return;
    const provider = window.ethereum as typeof window.ethereum & {
      on?: (event: string, listener: (...args: unknown[]) => void) => void;
      removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
    };

    const syncWallet = async () => {
      try {
        const accounts = await provider.request({ method: 'eth_accounts' });
        const chainId = Number.parseInt(String(await provider.request({ method: 'eth_chainId' })), 16);
        const first = Array.isArray(accounts) ? accounts[0] : '';
        setAddress(chainId === 84532 && typeof first === 'string' && isAddress(first) ? first : '');
      } catch {
        setAddress('');
      }
    };

    const onAccountsChanged = (accounts: unknown) => {
      const first = Array.isArray(accounts) ? accounts[0] : '';
      setAddress(typeof first === 'string' && isAddress(first) ? first : '');
    };
    const onChainChanged = () => { void syncWallet(); };

    void syncWallet();
    provider.on?.('accountsChanged', onAccountsChanged);
    provider.on?.('chainChanged', onChainChanged);
    return () => {
      provider.removeListener?.('accountsChanged', onAccountsChanged);
      provider.removeListener?.('chainChanged', onChainChanged);
    };
  }, []);

  const points = Math.max(0, Number(seasonPoints) || 0);
  const eligibleQryn = Math.floor(points / POINTS_PER_QRYN);
  const progress = points % POINTS_PER_QRYN;
  const username = usernameDraft.trim() || identity.username?.trim();
  const displayName = username ? `@${username.replace(/^@/, '')}` : shortAddress(address);

  const connect = async () => {
    setConnecting(true);
    setError('');
    try {
      const result = await signInQryntexWallet();
      setAddress(result.address);
      onAdminAuthorized?.(result.admin);
      const profile = await loadWalletProfile();
      setUsernameDraft(profile.username || '');
      setDisplayNameDraft(profile.displayName || '');
      setRegionDraft(profile.regionCode || 'IND');
      setOpen(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Wallet connection failed.');
    } finally {
      setConnecting(false);
    }
  };

  const disconnect = async () => {
    signOutQryntexWallet();
    setAddress('');
    setOpen(false);
    setUsernameDraft('');
    setDisplayNameDraft('');
    setRegionDraft('IND');
    setProfileMessage('');
    setError('');
    onAdminAuthorized?.(false);
    // Revoke the site's account permission when the wallet supports EIP-2255.
    // Local Qryntex sign-out still succeeds if the provider does not implement it.
    try {
      if (window.ethereum) {
        await window.ethereum.request({
          method: 'wallet_revokePermissions',
          params: [{ eth_accounts: {} }],
        });
      }
    } catch {
      // Some injected wallets do not expose permission revocation to dapps.
    }
  };

  const saveProfile = async () => {
    setProfileSaving(true); setProfileMessage(''); setError('');
    try {
      const profile = await saveWalletProfile({ username: usernameDraft, displayName: displayNameDraft, regionCode: regionDraft });
      setUsernameDraft(profile.username); setDisplayNameDraft(profile.displayName); setRegionDraft(profile.regionCode);
      setProfileMessage('Profile saved to your wallet account. It will load again when you sign in with this wallet.');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Profile could not be saved.'); }
    finally { setProfileSaving(false); }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      setError('Could not copy the address from this browser.');
    }
  };

  const progressPct = useMemo(() => Math.min(100, (progress / POINTS_PER_QRYN) * 100), [progress]);

  return (
    <div className="relative">
      {address ? (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="h-9 inline-flex items-center gap-2 rounded-lg border border-teal-500/40 bg-teal-500/10 px-2.5 sm:px-3 text-xs font-semibold text-teal-800 dark:text-teal-200 hover:bg-teal-500/15 cursor-pointer max-w-[190px]"
        >
          <Wallet className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{displayName}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
        </button>
      ) : (
        <button
          type="button"
          onClick={connect}
          disabled={connecting}
          className="h-9 inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 px-3 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
        >
          {connecting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Wallet className="h-3.5 w-3.5" />}
          <span>{connecting ? 'Connecting…' : 'Connect Wallet'}</span>
        </button>
      )}

      {open && address && (
        <div className="absolute right-0 top-11 z-50 w-[min(340px,calc(100vw-24px))] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-2xl space-y-4">
          {!hasWalletSession() && <button type="button" onClick={connect} disabled={connecting} className="w-full h-9 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-50">{connecting ? 'Signing in…' : 'Sign in to load your saved profile'}</button>}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Connected wallet · Base Sepolia</div>
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white truncate">{displayName}</div>
              <div className="font-mono text-[11px] text-slate-500 truncate">{address}</div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close rewards dashboard" className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-2">
            <div className="text-xs font-bold text-slate-900 dark:text-white">Your Qryntex profile</div>
            <label className="block text-[10px] text-slate-500">Username</label>
            <input value={usernameDraft} onChange={(event) => setUsernameDraft(event.target.value)} placeholder="e.g. qryntex_user" className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-2.5 text-xs" />
            <label className="block text-[10px] text-slate-500">Display name</label>
            <input value={displayNameDraft} onChange={(event) => setDisplayNameDraft(event.target.value)} placeholder="Your display name" className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-2.5 text-xs" />
            <label className="block text-[10px] text-slate-500">Primary region</label>
            <select value={regionDraft} onChange={(event) => setRegionDraft(event.target.value)} className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs">{REGION_LIST.map((region) => <option key={region.code} value={region.code}>{region.label}</option>)}</select>
            <button type="button" disabled={profileSaving} onClick={saveProfile} className="w-full h-9 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-50">{profileSaving ? 'Saving profile…' : 'Save profile'}</button>
            {profileMessage && <p role="status" className="text-[10px] text-teal-700 dark:text-teal-300">{profileMessage}</p>}
          </div>

          <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Award className="h-4 w-4" />
              <span>Your activity rewards</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-[10px] text-slate-500">Earned points</div>
                <div className="mt-0.5 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">{points.toLocaleString('en-IN')}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500">QRYN equivalent</div>
                <div className="mt-0.5 text-2xl font-bold font-mono tabular-nums text-teal-600 dark:text-teal-300">{eligibleQryn.toLocaleString('en-IN')}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span>{progress.toLocaleString('en-IN')} / 1,000 points to next QRYN</span>
              <span>{Math.floor(progressPct)}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-500" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2 text-[10px] leading-relaxed text-amber-800 dark:text-amber-200">
            New profiles start at 0 points. Campaign points are currently disabled: Qryntex will only add points after verified activity is recorded by the server-side campaign ledger. Local checklist actions, wallet connection and social self-reports do not earn points. Testnet points are not QRYN tokens and have no monetary value.
          </div>

          <p className="text-[10px] leading-relaxed text-slate-500">Qryntex verifies wallet ownership with a one-time message signature. It never asks for your recovery phrase or private key. Review the message before signing.</p>
          {error && <p role="alert" className="text-[11px] text-rose-600">{error}</p>}
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <button type="button" onClick={copyAddress} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer">
              <Copy className="h-3.5 w-3.5" /> Copy address
            </button>
            <a href={`${BASE_SEPOLIA_EXPLORER}${address}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-teal-400 hover:underline">
              Explorer <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3 space-y-2">
            <div className="text-xs font-bold text-slate-900 dark:text-white">Base Sepolia testnet faucets</div>
            <p className="text-[10px] leading-relaxed text-slate-500">Request test funds directly from the faucet providers. Qryntex does not custody funds or submit faucet claims for you.</p>
            <a href="https://portal.cdp.coinbase.com/products/faucet" target="_blank" rel="noreferrer" className="w-full h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2">
              Get test ETH · Coinbase <ExternalLink className="h-3 w-3" />
            </a>
            <a href="https://faucet.circle.com/" target="_blank" rel="noreferrer" className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800">
              Get test USDC · Circle <ExternalLink className="h-3 w-3" />
            </a>
            <div className="text-[10px] text-slate-500">Circle Base Sepolia USDC contract</div>
            <div className="flex items-center gap-1.5">
              <code className="min-w-0 flex-1 truncate text-[10px] font-mono">0x036CbD53842c5426634e7929541eC2318f3dCF7e</code>
              <button type="button" onClick={async () => { try { await navigator.clipboard.writeText('0x036CbD53842c5426634e7929541eC2318f3dCF7e'); setProfileMessage('Official Base Sepolia USDC contract address copied.'); } catch { setError('Could not copy the USDC contract address.'); } }} className="shrink-0 rounded-md border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 hover:text-indigo-600" aria-label="Copy USDC contract address">
                <Copy className="h-3 w-3" />
              </button>
            </div>
            <p className="text-[10px] text-amber-700 dark:text-amber-300">Testnet assets only; no monetary value. Faucet quotas, eligibility and availability are controlled by the providers.</p>
          </div>
          <button type="button" onClick={connect} disabled={connecting} className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 cursor-pointer">
            {connecting ? 'Verifying wallet…' : 'Switch wallet / account'}
          </button>
          <button type="button" onClick={() => { void disconnect(); }} className="w-full h-9 rounded-lg border border-rose-300/70 dark:border-rose-900/70 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 inline-flex items-center justify-center gap-2 cursor-pointer">
            <LogOut className="h-3.5 w-3.5" /> Disconnect wallet
          </button>
        </div>
      )}
      {error && !open && <span role="alert" className="sr-only">{error}</span>}
    </div>
  );
}
