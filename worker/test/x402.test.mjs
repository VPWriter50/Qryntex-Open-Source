import test from "node:test";
import assert from "node:assert/strict";
import { getX402Status, handleX402Request, X402_TESTNET_FACILITATOR, X402_TESTNET_NETWORK, X402_TESTNET_PRICE, X402_TESTNET_USDC } from "../src/x402.mjs";

test("x402 status stays disabled until a valid Base Sepolia receiver is configured", () => {
  const status = getX402Status({});
  assert.equal(status.enabled, false);
  assert.equal(status.network, X402_TESTNET_NETWORK);
  assert.equal(status.asset, X402_TESTNET_USDC);
  assert.equal(status.price, X402_TESTNET_PRICE);
  assert.equal(status.facilitatorUrl, X402_TESTNET_FACILITATOR);
  assert.equal(status.mode, "testnet-only");
});

test("x402 status accepts only a valid EVM receiver address", () => {
  assert.equal(getX402Status({ X402_PAY_TO: "0x1234" }).enabled, false);
  const status = getX402Status({ X402_PAY_TO: "0x83d921d7ff809917b88bc37d612523657358105a" });
  assert.equal(status.enabled, true);
  assert.equal(status.payTo, "0x83d921d7ff809917b88bc37d612523657358105a");
});

test("x402 status endpoint is public and does not require D1", async () => {
  const response = await handleX402Request(new Request("https://api.example/v1/x402/status"), {});
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.enabled, false);
  assert.equal(body.assetSymbol, "USDC");
});

test("paid x402 resource fails closed while receiver configuration is absent", async () => {
  const response = await handleX402Request(new Request("https://api.example/v1/x402/protected-resource"), {});
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.enabled, false);
  assert.match(body.error, /not configured/);
});
