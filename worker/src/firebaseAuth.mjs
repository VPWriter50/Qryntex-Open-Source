const JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const jwksCache = new Map();

function decodeSegment(segment) {
  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return JSON.parse(atob(padded));
}
function decodeBytes(segment) {
  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}
function maxAgeSeconds(headers) {
  const value = headers.get("cache-control") || "";
  const match = value.match(/max-age=(\d+)/i);
  return match ? Math.min(Number(match[1]), 86400) : 300;
}
async function getSigningKey(kid, fetchImpl, now) {
  const cached = jwksCache.get(kid);
  if (cached && cached.expiresAt > now) return cached.key;
  const response = await fetchImpl(JWKS_URL, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error("Firebase signing-key service is unavailable.");
  const body = await response.json();
  if (!Array.isArray(body.keys)) throw new Error("Firebase signing-key response is invalid.");
  const ttl = maxAgeSeconds(response.headers);
  for (const entry of body.keys) {
    if (entry.kid && entry.kty === "RSA" && entry.alg === "RS256") {
      jwksCache.set(entry.kid, { key: entry, expiresAt: now + ttl * 1000 });
    }
  }
  const key = jwksCache.get(kid);
  if (!key || key.expiresAt <= now) throw new Error("Firebase token signing key is unknown or expired.");
  return key.key;
}

/**
 * Verify a Firebase ID token cryptographically. Never trust decoded claims until
 * the RS256 signature and all project/time claims have passed verification.
 */
export async function verifyFirebaseIdToken(token, {
  projectId,
  fetchImpl = fetch,
  nowSeconds = Math.floor(Date.now() / 1000),
  requireVerifiedEmail = true,
  maxAuthAgeSeconds
} = {}) {
  if (typeof projectId !== "string" || !/^[a-z0-9][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)) throw new Error("Firebase project ID is not configured.");
  if (typeof token !== "string" || token.length > 8192) throw new Error("Firebase bearer token is missing or invalid.");
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Firebase bearer token is malformed.");
  let header, claims;
  try { header = decodeSegment(parts[0]); claims = decodeSegment(parts[1]); }
  catch { throw new Error("Firebase bearer token is malformed."); }
  if (header.alg !== "RS256" || typeof header.kid !== "string") throw new Error("Firebase token algorithm or key ID is not accepted.");
  const jwk = await getSigningKey(header.kid, fetchImpl, Date.now());
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const signingInput = new TextEncoder().encode(parts[0] + "." + parts[1]);
  const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, decodeBytes(parts[2]), signingInput);
  if (!valid) throw new Error("Firebase token signature is invalid.");
  if (claims.iss !== "https://securetoken.google.com/" + projectId || claims.aud !== projectId) throw new Error("Firebase token issuer or audience does not match this project.");
  if (typeof claims.sub !== "string" || !claims.sub || claims.sub.length > 128) throw new Error("Firebase token subject is invalid.");
  if (!Number.isFinite(claims.exp) || !Number.isFinite(claims.iat) || !Number.isFinite(claims.auth_time)) throw new Error("Firebase token time claims are invalid.");
  if (claims.exp <= nowSeconds || claims.iat > nowSeconds + 60 || claims.iat < nowSeconds - 3660 || claims.auth_time > nowSeconds + 60 || claims.auth_time > claims.iat + 60 || (claims.nbf != null && claims.nbf > nowSeconds + 60)) throw new Error("Firebase token is expired or has invalid time claims.");
  if (claims.exp - claims.iat > 3660) throw new Error("Firebase token lifetime exceeds the accepted limit.");
  if (requireVerifiedEmail && (claims.email_verified !== true || typeof claims.email !== "string")) throw new Error("A verified email account is required.");
  if (maxAuthAgeSeconds != null && nowSeconds - claims.auth_time > maxAuthAgeSeconds) throw new Error("Recent re-authentication is required for this action.");
  return { uid: claims.sub, email: claims.email ?? null, emailVerified: claims.email_verified === true, authTime: claims.auth_time, projectId };
}

export function clearFirebaseJwksCacheForTests() { jwksCache.clear(); }
