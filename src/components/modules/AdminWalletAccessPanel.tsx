import React, { useEffect, useState } from 'react';
import { isOwnerWalletSession, listAdminWalletGrants, changeAdminWalletGrant } from '../../lib/walletAuth';

type Grant = { walletAddress: string; grantedBy: string; createdAt: string };
export function AdminWalletAccessPanel() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [address, setAddress] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const owner = isOwnerWalletSession();

  async function refresh() {
    if (!owner) return;
    try { const result = await listAdminWalletGrants(); setGrants(result.grants || []); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not load administrator wallets.'); }
  }
  useEffect(() => { void refresh(); }, []);

  async function update(action: 'grant' | 'revoke', wallet: string) {
    setBusy(true); setError(''); setMessage('');
    try {
      await changeAdminWalletGrant(wallet, action);
      setMessage(action === 'grant' ? 'Administrator access granted.' : 'Administrator access revoked.');
      setAddress('');
      await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Administrator access could not be updated.'); }
    finally { setBusy(false); }
  }
  if (!owner) return null;
  return (
    <section className="rounded-2xl border border-indigo-300 dark:border-indigo-900 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div>
        <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-300">OWNER-ONLY SECURITY</div>
        <h2 className="text-lg font-bold mt-1">Manage administrator wallets</h2>
        <p className="text-xs text-slate-500 mt-1">Only the permanent owner wallet can grant or revoke delegated administrator access. Changes are enforced by the Worker, not just the page interface.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input value={address} onChange={(event) => setAddress(event.target.value)} placeholder="0x… administrator wallet address" className="flex-1 h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 font-mono text-xs" />
        <button type="button" disabled={busy || !/^0x[a-fA-F0-9]{40}$/.test(address.trim())} onClick={() => void update('grant', address.trim())} className="h-10 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white disabled:opacity-50">Grant access</button>
      </div>
      <div className="space-y-2">
        {grants.length === 0 && <p className="text-xs text-slate-500">No delegated administrator wallets have been added.</p>}
        {grants.map((grant) => <div key={grant.walletAddress} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 p-3"><span className="font-mono text-xs break-all">{grant.walletAddress}</span><button type="button" disabled={busy} onClick={() => void update('revoke', grant.walletAddress)} className="h-8 rounded-lg border border-rose-300 px-3 text-xs font-semibold text-rose-600 disabled:opacity-50">Revoke</button></div>)}
      </div>
      {message && <p role="status" className="text-xs text-teal-600">{message}</p>}
      {error && <p role="alert" className="text-xs text-rose-600">{error}</p>}
    </section>
  );
}
