import React, { useEffect, useMemo, useState } from 'react';
import { Award, ChevronDown, Copy, ExternalLink, Loader2, Wallet, X } from 'lucide-react';
import { isAddress } from 'viem';
import { connectBaseSepolia } from '../../lib/chain/baseSepolia';
import {
  authenticateWallet,
  getAdminStatus,
  getStoredWalletSession,
  getWalletProfile,
  getWalletSessionMe,
  saveWalletProfile,
  WalletProfile,
} from '../../lib/chain/walletAuth';
import { REGION_LIST, RegionCode } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

const BASE_SEPOLIA_EXPLORER = 'https://sepolia-explorer.base.org/address/';
const POINTS_PER_QRYN = 1000;

function shortAddress(address: string) {
  return address ? `${address.slice(0, 6)}…${address.slice(-4)}` : '';
}

export function WalletRewardsMenu({
  onAdminAccessChange,
}: {
  onAdminAccessChange?: (authorized: boolean, owner: boolean) => void;
}) {
  const { seasonPoints } = useOnChainOneStore();
  const [address, setAddress] = useState('');
  const [profile, setProfile] = useState<WalletProfile | null>(null);
  const [profileName, setProfileName] = useState('');
  const [profileRegion, setProfileRegion] = useState<RegionCode>('IND');
  const [needsProfile, setNeedsProfile] = useState(false);
  const [open, setOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const applySession = async (walletAddress: string, token: string) => {
    try {
      const me = await getWalletSessionMe(token);
      if (me.user.address.toLowerCase() !== walletAddress.toLowerCase()) throw new Error('The saved session belongs to a different wallet.');
      let admin = false;
      let owner = false;
      try {
        const access = await getAdminStatus(token);
        admin = access.admin === true;
        owner = access.owner === true;
      } catch {
        // A normal user is expected to receive 401/403 from the admin endpoint.
      }
      onAdminAccessChange?.(admin, owner);
      const savedProfile = await getWalletProfile(token);
      setProfile(savedProfile);
      setNeedsProfile(!savedProfile);
      if (savedProfile) {
        setProfileName(savedProfile.username);
        setProfileRegion(savedProfile.region as RegionCode);
      }
    } catch {
      onAdminAccessChange?.(false, false);
      setNeedsProfile(true);
    }
  };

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
        if (chainId === 84532 && typeof first === 'string' && isAddress(first)) {
          setAddress(first);
          const token = getStoredWalletSession();
          if (token) await applySession(first, token);
          else onAdminAccessChange?.(false, false);
        } else {
          setAddress('');
          setProfile(null);
          onAdminAccessChange?.(false, false);
        }
      } catch {
        setAddress('');
        onAdminAccessChange?.(false, false);
      }
    };

    const onAccountsChanged = (accounts: unknown) => {
      const first = Array.isArray(accounts) ? accounts[0] : '';
      setAddress(typeof first === 'string' && isAddress(first) ? first : '');
      setProfile(null);
      setNeedsProfile(false);
      onAdminAccessChange?.(false, false);
    };
    const onChainChanged = () => { void syncWallet(); };

    void syncWallet();
    provider.on?.('accountsChanged', onAccountsChanged);
    provider.on?.('chainChanged', onChainChanged);
    return () => {
      provider.removeListener?.('accountsChanged', onAccountsChanged);
      provider.removeListener?.('chainChanged', onChainChanged);
    };
  }, [onAdminAccessChange]);

  const points = Math.max(0, Number(seasonPoints) || 0);
  const eligibleQryn = Math.floor(points / POINTS_PER_QRYN);
  const progress = points % POINTS_PER_QRYN;
  const displayName = profile?.username ? `@${profile.username.replace(/^@/, '')}` : shortAddress(address);

  const connect = async () => {
    setConnecting(true);
    setError('');
    setNotice('');
    try {
      const result = await connectBaseSepolia();
      setAddress(result.address);
      const token = await authenticateWallet(result.address);
      await applySession(result.address, token);
      setOpen(true);
      setNotice('Wallet verified. Your Qryntex profile is linked to this wallet.');
    } catch (cause) {
      onAdminAccessChange?.(false, false);
      setError(cause instanceof Error ? cause.message : 'Wallet connection or sign-in failed.');
    } finally {
      setConnecting(false);
    }
  };

  const createProfile = async () => {
    setSavingProfile(true);
    setError('');
    try {
      const saved = await saveWalletProfile({ username: profileName, region: profileRegion });
      setProfile(saved);
      setNeedsProfile(false);
      setNotice('Profile saved to your wallet account. Reconnect this wallet to restore it.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save your profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const copyAddress = async () => {
    try { await navigator.clipboard.writeText(address); }
    catch { setError('Could not copy the address from this browser.'); }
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
        <div className="absolute right-0 top-11 z-50 w-[min(360px,calc(100vw-24px))] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-2xl space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Wallet account · Base Sepolia</div>
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white truncate">{displayName}</div>
              <div className="font-mono text-[11px] text-slate-500 truncate">{address}</div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close wallet menu" className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </div>

          {needsProfile && (
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3 space-y-3">
              <div className="text-xs font-bold">Create your Qryntex profile</div>
              <p className="text-[10px] text-slate-500">This profile is saved to your wallet account and restored when you reconnect the same wallet.</p>
              <input value={profileName} onChange={e => setProfileName(e.target.value)} maxLength={24} placeholder="Choose a username" className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs" />
              <select value={profileRegion} onChange={e => setProfileRegion(e.target.value as RegionCode)} className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs">
                {REGION_LIST.map(region => <option key={region.code} value={region.code}>{region.label}</option>)}
              </select>
              <button type="button" onClick={createProfile} disabled={savingProfile || profileName.trim().length < 3} className="w-full h-9 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer">
                {savingProfile ? 'Saving profile…' : 'Save wallet profile'}
              </button>
            </div>
          )}

          {!needsProfile && profile && (
            <>
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3 space-y-2">
                <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">Your activity rewards</div>
                <div className="grid grid-cols-2 gap-3">
                  <div><div className="text-[10px] text-slate-500">Earned points (this browser)</div><div className="mt-0.5 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">{points.toLocaleString('en-IN')}</div></div>
                  <div><div className="text-[10px] text-slate-500">QRYN equivalent</div><div className="mt-0.5 text-2xl font-bold font-mono tabular-nums text-teal-600 dark:text-teal-300">{eligibleQryn.toLocaleString('en-IN')}</div></div>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500"><span>{progress.toLocaleString('en-IN')} / 1,000 points to next QRYN</span><span>{Math.floor(progressPct)}%</span></div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-500" style={{ width: `${progressPct}%` }} /></div>
              </div>
              <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2 text-[10px] leading-relaxed text-amber-800 dark:text-amber-200">
                1,000 points = 1 QRYN testnet token. Points are currently stored in this browser's demo state; cross-device points sync and verified activity accounting are not active yet. Periodic testnet distributions are not automated.
              </div>
            </>
          )}

          {error && <p role="alert" className="text-[11px] text-rose-600">{error}</p>}
          {notice && <p role="status" className="text-[10px] text-emerald-600">{notice}</p>}
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <button type="button" onClick={copyAddress} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"><Copy className="h-3.5 w-3.5" /> Copy address</button>
            <a href={`${BASE_SEPOLIA_EXPLORER}${address}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-teal-400 hover:underline">Explorer <ExternalLink className="h-3 w-3" /></a>
          </div>
          <button type="button" onClick={connect} disabled={connecting} className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 cursor-pointer">
            {connecting ? 'Opening wallet…' : 'Reconnect / switch wallet'}
          </button>
        </div>
      )}
    </div>
  );
}
