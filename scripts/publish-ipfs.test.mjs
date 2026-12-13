import test from "node:test";
import assert from "node:assert/strict";
import { normalizeApiEndpoint, isCidV1, buildGatewayUrl } from "./publish-ipfs.mjs";

test("requires HTTPS Kubo-compatible API endpoint", () => {
  assert.equal(normalizeApiEndpoint("https://provider.example/api/v0/"), "https://provider.example/api/v0");
  assert.throws(() => normalizeApiEndpoint("http://provider.example/api/v0"), /HTTPS/);
  assert.throws(() => normalizeApiEndpoint("https://provider.example/v1"), /Kubo-compatible/);
  assert.throws(() => normalizeApiEndpoint("https://user:secret@provider.example/api/v0"), /credentials/);
});

test("accepts CIDv1 base32 roots and rejects malformed values", () => {
  assert.equal(isCidV1("bafybeigdyrzt5sfp7udm7hu76uh7y26nf3w5u7x7j5j5n2q3f4x5y6z7aa"), true);
  assert.equal(isCidV1("QmNotCidV1"), false);
  assert.equal(isCidV1(""), false);
});

test("builds a path-style gateway URL with a stable origin", () => {
  assert.equal(buildGatewayUrl("https://ipfs.io", "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3w5u7x7j5j5n2q3f4x5y6z7aa"), "https://ipfs.io/ipfs/bafybeigdyrzt5sfp7udm7hu76uh7y26nf3w5u7x7j5j5n2q3f4x5y6z7aa/");
  assert.throws(() => buildGatewayUrl("http://ipfs.io", "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3w5u7x7j5j5n2q3f4x5y6z7aa"), /HTTPS/);
});
