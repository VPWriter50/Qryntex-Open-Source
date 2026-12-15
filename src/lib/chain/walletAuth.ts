import { isAddress } from 'viem';

const API_BASE = String(import.meta.env.VITE_QRYNTEX_API_URL || '').replace(/\/$/, '');
const SESSION_KEY = 'qryntex-wallet-session-v1';

export interface WalletProfile {
  walletAddress: string;
  username: string;
  region: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminWallet {
  walletAddress: string;
  label: string;
  owner: boolean;
  grantedBy?: string;
  createdAt?: string;
}

function apiUrl(path: string) {
  if (!API_BASE) throw new Error('Qryntex API URL is not configured. Set VITE_QRYNTEX_API_URL before enabling cloud profiles and admin access.');
  return API_BASE + path;
}

async function api<T>(path: string, token?: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(apiUrl(path), {
    ...init,
    headers: {
      'content-type': 'application/json',
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({})) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || `Qryntex API request failed (${response.status}).`);
  return data;
}

export function getStoredWalletSession() {
  try { return sessionStorage.getItem(SESSION_KEY) || ''; } catch { return ''; }
}

export function clearWalletSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch { /* storage unavailable */ }
}

export async function authenticateWallet(address: string): Promise<string> {
  if (!isAddress(address)) throw new Error('The connected wallet address is invalid.');
  const provider = window.ethereum;
  if (!provider) throw new Error('No injected wallet provider was found.');
  const nonce = await api<{ challengeId: string; message: string }>('/v1/auth/nonce', undefined, {
    method: 'POST',
    body: JSON.stringify({ address, chainId: 84532 }),
  });
  const signature = await provider.request({
    method: 'personal_sign',
    params: [nonce.message, address],
  });
  if (typeof signature !== 'string') throw new Error('The wallet did not return a sign-in signature.');
  const verified = await api<{ accessToken: string }>('/v1/auth/verify', undefined, {
    method: 'POST',
    body: JSON.stringify({ challengeId: nonce.challengeId, address, signature }),
  });
  try { sessionStorage.setItem(SESSION_KEY, verified.accessToken); } catch { /* keep token in memory only */ }
  return verified.accessToken;
}

export async function getWalletSessionMe(token = getStoredWalletSession()) {
  if (!token) throw new Error('Connect and sign in with your wallet first.');
  return api<{ authenticated: boolean; user: { address: string; chainId: number } }>('/v1/auth/me', token);
}

export async function getWalletProfile(token = getStoredWalletSession()) {
  const result = await api<{ profile: WalletProfile | null }>('/v1/profile', token);
  return result.profile;
}

export async function saveWalletProfile(input: { username: string; region: string }, token = getStoredWalletSession()) {
  const result = await api<{ profile: WalletProfile }>('/v1/profile', token, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
  return result.profile;
}

export async function getAdminStatus(token = getStoredWalletSession()) {
  return api<{ authenticated: boolean; admin: boolean; owner: boolean; user: { walletAddress: string } }>('/v1/admin/me', token);
}

export async function listAdminWallets(token = getStoredWalletSession()) {
  const result = await api<{ wallets: AdminWallet[] }>('/v1/admin/wallets', token);
  return result.wallets;
}

export async function grantAdminWallet(walletAddress: string, label: string, token = getStoredWalletSession()) {
  return api<{ granted: boolean; walletAddress: string; label: string }>('/v1/admin/wallets', token, {
    method: 'POST',
    body: JSON.stringify({ walletAddress, label }),
  });
}

export async function revokeAdminWallet(walletAddress: string, token = getStoredWalletSession()) {
  return api<{ revoked: boolean; walletAddress: string }>(`/v1/admin/wallets/${walletAddress}`, token, {
    method: 'DELETE',
  });
}
