import test from "node:test";
import assert from "node:assert/strict";
import { normalizeGatewayUrl, isCidV1, buildGatewayUrl } from "./publish-ipfs.mjs";

const cid = "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3w5u7x7j5j5n2q3f4x5y6z7aa";

test("requires a stable HTTPS gateway origin", () => {
  assert.equal(normalizeGatewayUrl("https://gateway.mypinata.cloud/"), "https://gateway.mypinata.cloud");
  assert.throws(() => normalizeGatewayUrl("http://gateway.mypinata.cloud"), /HTTPS/);
  assert.throws(() => normalizeGatewayUrl("https://user:secret@gateway.mypinata.cloud"), /credentials/);
  assert.throws(() => normalizeGatewayUrl("https://gateway.mypinata.cloud/ipfs"), /without a path/);
  assert.throws(() => normalizeGatewayUrl("https://gateway.mypinata.cloud/?token=x"), /without a path/);
});

test("accepts CIDv1 base32 roots and rejects malformed values", () => {
  assert.equal(isCidV1(cid), true);
  assert.equal(isCidV1("QmNotCidV1"), false);
  assert.equal(isCidV1(""), false);
});

test("builds a path-style gateway URL with a stable origin", () => {
  assert.equal(buildGatewayUrl("https://gateway.mypinata.cloud", cid), "https://gateway.mypinata.cloud/ipfs/" + cid + "/");
});
