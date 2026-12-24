import { connectBaseSepolia } from './chain/baseSepolia';

const API_BASE = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_QRYNTEX_API_URL?.replace(/\/$/, '') ?? '';
let accessToken: string | null = null;
let authenticatedAddress: string | null = null;
let adminVerified = false;
let ownerVerified = false;

type WalletProvider = { request(args: { method: string; params?: unknown[] }): Promise<unknown> };
function provider(): WalletProvider {
  if (!window.ethereum) throw new Error('No injected wallet found. Open Qryntex in your wallet browser or install a supported EVM wallet.');
  return window.ethereum as WalletProvider;
}
async function api(path: string, init: RequestInit = {}) {
  if (!API_BASE) throw new Error('Wallet sign-in is not activated yet: the Qryntex authentication API URL is not configured.');
  const response = await fetch(API_BASE + path, {
    ...init,
    headers: { 'content-type': 'application/json', ...(init.headers || {}) },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(typeof payload.error === 'string' ? payload.error : 'Qryntex authentication request failed.');
  return payload;
}
export async function signInQryntexWallet() {
  const { address } = await connectBaseSepolia();
  const challenge = await api('/v1/auth/nonce', { method: 'POST', body: JSON.stringify({ address, chainId: 84532 }) });
  const signature = await provider().request({ method: 'personal_sign', params: [challenge.message, address] });
  if (typeof signature !== 'string') throw new Error('The wallet did not return a signature.');
  const session = await api('/v1/auth/verify', { method: 'POST', body: JSON.stringify({ challengeId: challenge.challengeId, address, signature }) });
  if (typeof session.accessToken !== 'string') throw new Error('Qryntex did not issue a valid session.');
  accessToken = session.accessToken;
  authenticatedAddress = address.toLowerCase();
  adminVerified = false;
  try {
    const admin = await api('/v1/admin/me', { headers: { authorization: 'Bearer ' + accessToken } });
    adminVerified = admin?.admin === true && String(admin?.user?.walletAddress || '').toLowerCase() === authenticatedAddress;
    ownerVerified = adminVerified && admin?.user?.owner === true;
  } catch {
    adminVerified = false;
    ownerVerified = false;
  }
  return { address, admin: adminVerified, owner: ownerVerified };
}
export function signOutQryntexWallet() {
  accessToken = null;
  authenticatedAddress = null;
  adminVerified = false;
  ownerVerified = false;
}
export function getWalletAccessToken() { return accessToken; }
export function hasWalletSession() { return !!accessToken && !!authenticatedAddress; }
export function getAuthenticatedWallet() { return authenticatedAddress; }
export function hasVerifiedAdminSession() { return adminVerified && !!accessToken; }
export function isOwnerWalletSession() { return ownerVerified && !!accessToken; }
export async function verifyExistingAdminSession() {
  if (!accessToken) return false;
  try {
    const admin = await api('/v1/admin/me', { headers: { authorization: 'Bearer ' + accessToken } });
    adminVerified = admin?.admin === true && String(admin?.user?.walletAddress || '').toLowerCase() === authenticatedAddress;
    ownerVerified = adminVerified && admin?.user?.owner === true;
  } catch { adminVerified = false; ownerVerified = false; }
  return adminVerified;
}

export type WalletProfile = { walletAddress: string; username: string; displayName: string; regionCode: string; createdAt: string | null; updatedAt: string | null };
export async function loadWalletProfile(): Promise<WalletProfile> {
  if (!accessToken) throw new Error('Connect and sign in to load your profile.');
  const result = await api('/v1/profile', { headers: { authorization: 'Bearer ' + accessToken } });
  return result.profile as WalletProfile;
}
export async function saveWalletProfile(input: { username: string; displayName: string; regionCode: string }): Promise<WalletProfile> {
  if (!accessToken) throw new Error('Connect and sign in before saving your profile.');
  const result = await api('/v1/profile', { method: 'PUT', headers: { authorization: 'Bearer ' + accessToken }, body: JSON.stringify(input) });
  return result.profile as WalletProfile;
}

export async function listAdminWalletGrants() {
  if (!accessToken || !ownerVerified) throw new Error('Only the owner wallet can manage administrator access.');
  return api('/v1/admin/wallet-access', { headers: { authorization: 'Bearer ' + accessToken } });
}
export async function changeAdminWalletGrant(walletAddress: string, action: 'grant' | 'revoke') {
  if (!accessToken || !ownerVerified) throw new Error('Only the owner wallet can manage administrator access.');
  return api('/v1/admin/wallet-access', { method: 'PUT', headers: { authorization: 'Bearer ' + accessToken }, body: JSON.stringify({ walletAddress, action }) });
}

export async function requestQryntexAiAssist(prompt: string): Promise<{ answer: string; provider: string; model: string; remaining: number; dataHandling: string; limitations: string[] }> {
  if (!accessToken) throw new Error('Connect and sign in with your Base Sepolia wallet before using optional AI inference.');
  if (!prompt.trim() || prompt.length > 6_000) throw new Error('Prompt must contain between 1 and 6,000 characters.');
  return api('/v1/ai/assist', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + accessToken },
    body: JSON.stringify({ prompt }),
  });
}
