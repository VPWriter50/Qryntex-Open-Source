export const BASE_SEPOLIA = {
  chainId: 84532,
  chainIdHex: "0x14a34",
  chainName: "Base Sepolia",
  rpcUrl: "https://sepolia.base.org",
  explorerUrl: "https://sepolia-explorer.base.org",
  currency: { name: "Ether", symbol: "ETH", decimals: 18 },
} as const;

type RpcResponse<T> = { result?: T; error?: { message?: string } };

export async function rpc<T>(method: string, params: unknown[] = []): Promise<T> {
  const response = await fetch(BASE_SEPOLIA.rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method, params }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) throw new Error(`RPC returned HTTP ${response.status}`);
  const payload = (await response.json()) as RpcResponse<T>;
  if (payload.error) throw new Error(payload.error.message || "RPC request failed");
  if (payload.result === undefined) throw new Error("RPC response did not contain a result");
  return payload.result;
}

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export function formatEth(hexWei: string): string {
  const wei = BigInt(hexWei);
  const whole = wei / 10n ** 18n;
  const fraction = (wei % 10n ** 18n).toString().padStart(18, "0").slice(0, 5);
  return `${whole}.${fraction}`;
}
