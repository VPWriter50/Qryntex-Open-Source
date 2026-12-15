import React, { useEffect, useState } from 'react';
import { Loader2, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import {
  getAdminStatus,
  getStoredWalletSession,
  grantAdminWallet,
  listAdminWallets,
  revokeAdminWallet,
  AdminWallet,
} from '../../lib/chain/walletAuth';

export function WalletAdminAccessPanel() {
  const [owner, setOwner] = useState(false);
  const [wallets, setWallets] = useState<AdminWallet[]>([]);
  const [address, setAddress] = useState('');
  const [label, setLabel] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const token = getStoredWalletSession();

  const refresh = async () => {
    setLoading(true);
    setError('');
    try {
      const access = await getAdminStatus(token);
      setOwner(access.owner === true);
      if (access.owner) setWallets(await listAdminWallets(token));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not verify owner access.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void refresh(); }, []);

  const grant = async () => {
    setSaving(true);
    setError('');
    try {
      await grantAdminWallet(address.trim(), label.trim(), token);
      setAddress('');
      setLabel('');
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not grant admin access.');
    } finally {
      setSaving(false);
    }
  };

  const revoke = async (walletAddress: string) => {
    setSaving(true);
    setError('');
    try {
      await revokeAdminWallet(walletAddress, token);
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not revoke admin access.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center gap-2 text-xs text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Verifying owner permissions…</div>;
  if (!owner) return null;

  return (
    <section className="rounded-2xl border border-rose-300/50 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-rose-500" />
        <div>
          <h2 className="text-sm font-bold">Administrator wallet access</h2>
          <p className="text-[11px] text-slate-500">Only your owner wallet can grant or revoke additional administrators.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_180px_auto] gap-2">
        <input value={address} onChange={e => setAddress(e.target.value)} placeholder="0x… wallet address" className="h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono" />
        <input value={label} onChange={e => setLabel(e.target.value)} placeholder="Name / access note" maxLength={80} className="h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs" />
        <button type="button" onClick={grant} disabled={saving || !/^0x[0-9a-fA-F]{40}$/.test(address.trim())} className="h-10 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"><Plus className="h-3.5 w-3.5" /> Grant access</button>
      </div>
      {error && <p role="alert" className="text-xs text-rose-600">{error}</p>}
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {wallets.map(wallet => (
          <div key={wallet.walletAddress} className="py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold">{wallet.owner ? 'Owner wallet' : wallet.label || 'Administrator'}</div>
              <div className="font-mono text-[10px] text-slate-500 truncate">{wallet.walletAddress}</div>
            </div>
            {wallet.owner ? <span className="text-[10px] font-semibold text-rose-600">Permanent owner</span> : <button type="button" onClick={() => revoke(wallet.walletAddress)} disabled={saving} className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-600 hover:underline disabled:opacity-50 cursor-pointer"><Trash2 className="h-3 w-3" /> Revoke</button>}
          </div>
        ))}
        {wallets.length === 0 && <p className="py-3 text-xs text-slate-500">No administrator wallets configured.</p>}
      </div>
      <p className="text-[10px] leading-relaxed text-slate-500">Wallet access is checked by the Worker API against its D1 allowlist. Changes take effect on the next authenticated request. This manager requires the wallet-auth and delegated-admin migrations to be applied to the Worker database.</p>
    </section>
  );
}
