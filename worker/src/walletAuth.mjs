import { getAddress, recoverMessageAddress } from "viem";

export const WALLET_LOGIN_CHAIN_ID = 84532;
export const WALLET_NONCE_TTL_MS = 5 * 60 * 1000;
export const WALLET_SESSION_TTL_MS = 12 * 60 * 60 * 1000;

export function isWalletAddress(value) {
  return typeof value === "string" && /^0x[0-9a-fA-F]{40}$/.test(value);
}

export function randomHex(byteLength = 32) {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function sha256Hex(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function buildWalletLoginMessage({ address, origin, nonce, issuedAt, expiresAt }) {
  const canonicalAddress = getAddress(address);
  const domain = new URL(origin).host;
  return `${domain} wants you to sign in with your Ethereum account:
${canonicalAddress}

Sign in to Qryntex. This signature is an authentication proof only; it does not authorize a transaction or grant access to funds.

URI: ${origin}
Version: 1
Chain ID: ${WALLET_LOGIN_CHAIN_ID}
Nonce: ${nonce}
Issued At: ${issuedAt}
Expiration Time: ${expiresAt}`;
}

export async function recoverWalletSigner(message, signature) {
  if (typeof message !== "string" || message.length > 2_000) throw new Error("The sign-in message is invalid.");
  if (typeof signature !== "string" || !/^0x[0-9a-fA-F]{130}$/.test(signature)) throw new Error("The wallet signature has an invalid format.");
  const recovered = await recoverMessageAddress({ message, signature });
  return recovered.toLowerCase();
}
