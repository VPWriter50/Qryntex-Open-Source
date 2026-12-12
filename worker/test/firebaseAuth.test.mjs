import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { verifyFirebaseIdToken, clearFirebaseJwksCacheForTests } from "../src/firebaseAuth.mjs";

const projectId = "qryntex-test-project";
const now = 1_800_000_000;
const b64 = value => Buffer.from(value).toString("base64url");
let keys;
async function setupKeys() {
  clearFirebaseJwksCacheForTests();
  const pair = await webcrypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1,0,1]), hash: "SHA-256" }, true, ["sign","verify"]);
  const jwk = await webcrypto.subtle.exportKey("jwk", pair.publicKey);
  jwk.kid = "qryntex-test-key";
  jwk.alg = "RS256";
  keys = { privateKey: pair.privateKey, jwk };
}
async function token(overrides = {}) {
  const header = b64(JSON.stringify({ alg: "RS256", typ: "JWT", kid: keys.jwk.kid }));
  const claims = b64(JSON.stringify({
    iss: "https://securetoken.google.com/" + projectId,
    aud: projectId,
    sub: "user-123",
    email: "verified@example.com",
    email_verified: true,
    iat: now - 30,
    auth_time: now - 60,
    exp: now + 3300,
    ...overrides
  }));
  const input = header + "." + claims;
  const signature = await webcrypto.subtle.sign("RSASSA-PKCS1-v1_5", keys.privateKey, new TextEncoder().encode(input));
  return input + "." + b64(new Uint8Array(signature));
}
const fetchImpl = async () => new Response(JSON.stringify({ keys: [keys.jwk] }), { headers: { "cache-control": "public, max-age=300" } });

test("verifies a valid Firebase ID token and returns UID from signed claims", async () => {
  await setupKeys();
  const identity = await verifyFirebaseIdToken(await token(), { projectId, fetchImpl, nowSeconds: now });
  assert.deepEqual(identity, { uid: "user-123", email: "verified@example.com", emailVerified: true, authTime: now - 60, projectId });
});

test("rejects a token signed for a different Firebase project", async () => {
  await setupKeys();
  await assert.rejects(async async () => verifyFirebaseIdToken(await token({ aud: "other-project", iss: "https://securetoken.google.com/other-project" }), { projectId, fetchImpl, nowSeconds: now }), /issuer or audience/);
});

test("rejects expired tokens", async () => {
  await setupKeys();
  await assert.rejects(async async () => verifyFirebaseIdToken(await token({ exp: now - 1 }), { projectId, fetchImpl, nowSeconds: now }), /expired/);
});

test("rejects unverified email identities", async () => {
  await setupKeys();
  await assert.rejects(async async () => verifyFirebaseIdToken(await token({ email_verified: false }), { projectId, fetchImpl, nowSeconds: now }), /verified email/);
});

test("rejects malformed tokens and invalid algorithms", async () => {
  await setupKeys();
  await assert.rejects(() => verifyFirebaseIdToken("not.a.jwt", { projectId, fetchImpl, nowSeconds: now }), /malformed/);
  const bad = b64(JSON.stringify({ alg: "none", kid: keys.jwk.kid })) + ".e30.c2ln";
  await assert.rejects(() => verifyFirebaseIdToken(bad, { projectId, fetchImpl, nowSeconds: now }), /algorithm/);
});

test("rejects missing project configuration", async () => {
  await setupKeys();
  await assert.rejects(async async () => verifyFirebaseIdToken(await token(), { projectId: "", fetchImpl, nowSeconds: now }), /not configured/);
});
