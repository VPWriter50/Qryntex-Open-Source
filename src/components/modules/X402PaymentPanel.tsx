import React, { useState } from 'react';
import { ExternalLink, RefreshCw, Wallet, Zap } from 'lucide-react';
import { connectBaseSepolia, asErrorMessage } from '../../lib/chain/baseSepolia';
import {
  BASE_SEPOLIA_USDC_ADDRESS,
  createBaseSepoliaX402Fetch,
  getBaseSepoliaUsdcBalance,
} from '../../lib/chain/x402';

type X402Status = {
  enabled: boolean;
  protocolVersion: number;
  scheme: string;
  network: string;
  chainId: number;
  asset: string;
  assetSymbol: string;
  assetDecimals: number;
  price: string;
  facilitatorUrl: string;
  payTo?: string;
  mode: string;
  fiatSettlement: string;
  message: string;
};

const configuredApiUrl = (import.meta as ImportMeta & {
  env?: Record<string, string | undefined>;
}).env?.VITE_QRYNTEX_API_URL ?? '';

function endpointFor(apiBase: string, path: string) {
  const parsed = new URL(apiBase.trim());
  const local = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  if (parsed.protocol !== 'https:' && !(local && parsed.protocol === 'http:')) {
    throw new Error('The Qryntex Worker URL must use HTTPS (HTTP is allowed only for localhost).');
  }
  if (parsed.pathname !== '/' || parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error('Enter only the Worker base URL, without credentials, query parameters or fragments.');
  }
  return new URL(path, parsed.origin).toString();
}

export function X402PaymentPanel() {
  const [apiBase, setApiBase] = useState(configuredApiUrl);
  const [apiStatus, setApiStatus] = useState<X402Status | null>(null);
  const [walletAddress, setWalletAddress] = useState<`0x${string}` | null>(null);
  const [usdcBalance, setUsdcBalance] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [receipt, setReceipt] = useState<Record<string, unknown> | null>(null);
  const [paymentResponseHeader, setPaymentResponseHeader] = useState('');

  async function checkEndpoint() {
    setBusy(true);
    setMessage('');
    setReceipt(null);
    try {
      const response = await fetch(endpointFor(apiBase, '/v1/x402/status'), {
        method: 'GET',
        headers: { accept: 'application/json' },
        cache: 'no-store',
      });
      const body = await response.json() as X402Status;
      if (!response.ok) throw new Error(body.message || 'The x402 status endpoint is unavailable.');
      setApiStatus(body);
      setMessage(body.enabled
        ? 'Qryntex x402 endpoint is configured for Base Sepolia.'
        : body.message || 'The Worker is reachable, but its x402 receiver is not configured yet.');
    } catch (error) {
      setApiStatus(null);
      setMessage(asErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function connectWallet() {
    setBusy(true);
    setMessage('');
    try {
      const connected = await connectBaseSepolia();
      setWalletAddress(connected.address);
      setUsdcBalance(await getBaseSepoliaUsdcBalance(connected.address));
      setMessage('Wallet connected to Base Sepolia. USDC balance read from the Circle testnet token contract.');
    } catch (error) {
      setMessage(asErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function refreshBalance() {
    if (!walletAddress) return;
    setBusy(true);
    setMessage('');
    try {
      setUsdcBalance(await getBaseSepoliaUsdcBalance(walletAddress));
      setMessage('Base Sepolia USDC balance refreshed.');
    } catch (error) {
      setMessage(asErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function payForResource() {
    if (!walletAddress || !apiStatus?.enabled) return;
    const approved = window.confirm(
      `Qryntex will request a wallet signature for exactly ${apiStatus.price} Base Sepolia test USDC. The payment goes to ${apiStatus.payTo}. It is not a fiat payout or a transfer to your remittance beneficiary. Continue?`
    );
    if (!approved) return;

    setBusy(true);
    setMessage('Waiting for the wallet signature, x402 facilitator verification and Base Sepolia settlement…');
    setReceipt(null);
    setPaymentResponseHeader('');
    try {
      const paidFetch = await createBaseSepoliaX402Fetch(walletAddress);
      const response = await paidFetch(endpointFor(apiBase, '/v1/x402/protected-resource'), {
        method: 'GET',
        headers: { accept: 'application/json' },
      });
      const body = await response.json().catch(() => ({})) as Record<string, unknown>;
      if (!response.ok) {
        throw new Error(typeof body.error === 'string' ? body.error : `x402 request failed (HTTP ${response.status}).`);
      }
      setReceipt(body);
      setPaymentResponseHeader(response.headers.get('PAYMENT-RESPONSE') || '');
      setUsdcBalance(await getBaseSepoliaUsdcBalance(walletAddress));
      setMessage('x402 payment accepted. The paid test resource was returned after facilitator settlement.');
    } catch (error) {
      setMessage(asErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-cyan-200 dark:border-cyan-900/50 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono font-semibold text-cyan-700 dark:text-cyan-300">x402 V2 · EXACT EVM · BASE SEPOLIA</div>
          <h2 className="text-lg font-bold mt-1">USDC Testnet Payment Infrastructure</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Pay a protected Qryntex HTTP resource with Circle-issued Base Sepolia test USDC. The browser wallet signs the payment authorization; the x402 facilitator verifies and settles it.
          </p>
        </div>
        <div className="shrink-0 rounded-lg bg-cyan-50 dark:bg-cyan-950/40 px-3 py-2 text-xs font-semibold text-cyan-800 dark:text-cyan-200">
          Testnet · {apiStatus?.price || '0.01'} USDC
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
          <div className="text-xs font-semibold">Qryntex Worker API URL</div>
          <input
            value={apiBase}
            onChange={event => { setApiBase(event.target.value); setApiStatus(null); }}
            placeholder="https://your-qryntex-worker.workers.dev"
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-3 text-xs font-mono"
            inputMode="url"
          />
          <button type="button" disabled={busy || !apiBase.trim()} onClick={checkEndpoint}
            className="h-9 rounded-lg border border-cyan-600 text-cyan-700 dark:text-cyan-300 px-3 text-xs font-semibold disabled:opacity-50">
            Check x402 endpoint
          </button>
          {apiStatus && (
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {apiStatus.enabled ? 'Enabled' : 'Not enabled'} · {apiStatus.network} · {apiStatus.price} · {apiStatus.facilitatorUrl}
            </p>
          )}
          {apiStatus?.payTo && <p className="text-[11px] font-mono text-slate-500 break-all">Receiver: {apiStatus.payTo}</p>}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
          <div className="text-xs font-semibold">Base Sepolia wallet & USDC balance</div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={connectWallet}
              className="h-9 rounded-lg bg-indigo-600 text-white px-3 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50">
              <Wallet className="h-3.5 w-3.5" /> {walletAddress ? 'Reconnect wallet' : 'Connect wallet'}
            </button>
            <button type="button" disabled={busy || !walletAddress} onClick={refreshBalance}
              className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50">
              <RefreshCw className="h-3.5 w-3.5" /> Refresh USDC
            </button>
          </div>
          {walletAddress && (
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-xs space-y-1">
              <div className="font-mono break-all">{walletAddress}</div>
              <div>USDC balance: <strong>{usdcBalance || '—'} USDC</strong></div>
            </div>
          )}
          <a href="https://faucet.circle.com/" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-300 underline">
            Get free Base Sepolia test USDC <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-teal-500/30 bg-teal-500/5 p-4 space-y-3">
        <div>
          <div className="text-sm font-bold">Pay for a test resource with x402</div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            One exact payment of {apiStatus?.price || '0.01'} USDC on Base Sepolia. No private key is entered or stored by Qryntex. The facilitator handles verification and settlement.
          </p>
        </div>
        <button type="button" disabled={busy || !walletAddress || !apiStatus?.enabled} onClick={payForResource}
          className="h-10 rounded-lg bg-teal-700 hover:bg-teal-800 text-white px-4 text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50">
          <Zap className="h-4 w-4" /> {busy ? 'Processing…' : `Sign & pay ${apiStatus?.price || '0.01'} test USDC`}
        </button>
        {!apiStatus?.enabled && (
          <p className="text-[11px] text-amber-700 dark:text-amber-300">
            Check the Worker endpoint first. The x402 receiver wallet must be configured by the Worker operator before payment can be enabled.
          </p>
        )}
      </div>

      {message && <p role="status" className="text-xs text-slate-700 dark:text-slate-300 break-words">{message}</p>}
      {receipt && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 space-y-2">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">x402 resource payment response</div>
          <pre className="text-[11px] whitespace-pre-wrap break-words text-slate-700 dark:text-slate-300">{JSON.stringify(receipt, null, 2)}</pre>
          {paymentResponseHeader && <p className="text-[10px] text-slate-500 break-all">PAYMENT-RESPONSE: {paymentResponseHeader}</p>}
        </div>
      )}

      <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-[11px] text-amber-900 dark:text-amber-100 space-y-1">
        <p><strong>Important:</strong> This is an actual testnet USDC payment to the configured Qryntex test receiver for an HTTP resource. It is not the principal of a cross-border remittance, does not pay a beneficiary, and does not execute a fiat payout. Fiat collection and off-ramp steps in the remittance demo remain simulated.</p>
        <p className="break-all">Base Sepolia USDC: <code>{BASE_SEPOLIA_USDC_ADDRESS}</code> · Chain ID 84532 · 6 decimals.</p>
      </div>
    </section>
  );
}
