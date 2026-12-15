import { Hono } from "hono";
import { paymentMiddleware, x402ResourceServer } from "@x402/hono";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { registerExactEvmScheme } from "@x402/evm/exact/server";

export const X402_TESTNET_NETWORK = "eip155:84532";
export const X402_TESTNET_USDC = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
export const X402_TESTNET_PRICE = "$0.01";
export const X402_TESTNET_FACILITATOR = "https://x402.org/facilitator";

const isEvmAddress = value => typeof value === "string" && /^0x[0-9a-fA-F]{40}$/.test(value);

export function getX402Status(env = {}) {
  const payTo = env.X402_PAY_TO || "";
  const enabled = isEvmAddress(payTo);
  return {
    enabled,
    protocolVersion: 2,
    scheme: "exact",
    network: X402_TESTNET_NETWORK,
    chainId: 84532,
    asset: X402_TESTNET_USDC,
    assetSymbol: "USDC",
    assetDecimals: 6,
    price: X402_TESTNET_PRICE,
    facilitatorUrl: env.X402_FACILITATOR_URL || X402_TESTNET_FACILITATOR,
    ...(enabled ? { payTo } : {}),
    mode: "testnet-only",
    fiatSettlement: "not connected",
    message: enabled
      ? "x402 testnet endpoint is configured. It accepts Base Sepolia test USDC only."
      : "Set X402_PAY_TO to a Base Sepolia receiver wallet address to enable x402 payments."
  };
}

export async function handleX402Request(request, env = {}) {
  const app = new Hono();
  const status = getX402Status(env);

  app.get("/v1/x402/status", c => c.json(status, 200, { "cache-control": "no-store" }));

  if (!status.enabled) {
    app.all("/v1/x402/*", c => c.json({
      error: "x402 testnet payments are not configured on this Worker.",
      enabled: false,
      requiredConfiguration: "X402_PAY_TO",
      network: X402_TESTNET_NETWORK,
      asset: X402_TESTNET_USDC
    }, 503, { "cache-control": "no-store" }));
    return app.fetch(request, env);
  }

  const facilitatorClient = new HTTPFacilitatorClient({
    url: status.facilitatorUrl
  });
  const resourceServer = new x402ResourceServer(facilitatorClient);
  registerExactEvmScheme(resourceServer);

  app.use(paymentMiddleware({
    "GET /v1/x402/protected-resource": {
      accepts: [{
        scheme: "exact",
        price: X402_TESTNET_PRICE,
        network: X402_TESTNET_NETWORK,
        payTo: status.payTo
      }],
      description: "Qryntex x402 Base Sepolia test resource. Payment is sent to the configured Qryntex test receiver wallet. This does not execute a fiat payout or recipient remittance.",
      mimeType: "application/json"
    }
  }, resourceServer));

  app.get("/v1/x402/protected-resource", c => c.json({
    success: true,
    product: "Qryntex",
    purpose: "x402 HTTP payment protocol test",
    protocolVersion: 2,
    scheme: "exact",
    network: X402_TESTNET_NETWORK,
    asset: X402_TESTNET_USDC,
    assetSymbol: "USDC",
    amount: X402_TESTNET_PRICE,
    paymentGate: "passed",
    settlement: "The x402 resource server returned this response after the facilitator accepted and settled the testnet payment.",
    fiatSettlement: "not performed",
    note: "Base Sepolia test USDC has no monetary value. This test resource payment is separate from any cross-border transfer or fiat payout."
  }));

  return app.fetch(request, env);
}
