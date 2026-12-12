export type BaseEnvironment = {
  readonly name: string; readonly chainId: number; readonly chainIdHex: string;
  readonly rpcUrl: string; readonly explorerUrl: string;
  readonly currency: { readonly name: string; readonly symbol: string; readonly decimals: number };
  readonly purpose: "testing" | "production";
};

export const BASE_NETWORKS = {
  sepolia: { name: "Base Sepolia", chainId: 84532, chainIdHex: "0x14a34", rpcUrl: "https://sepolia.base.org", explorerUrl: "https://sepolia-explorer.base.org", currency: { name: "Ether", symbol: "ETH", decimals: 18 }, purpose: "testing" },
  mainnet: { name: "Base", chainId: 8453, chainIdHex: "0x2105", rpcUrl: "https://mainnet.base.org", explorerUrl: "https://basescan.org", currency: { name: "Ether", symbol: "ETH", decimals: 18 }, purpose: "production" },
} as const satisfies Record<"sepolia" | "mainnet", BaseEnvironment>;

export function assertExpectedChain(actualChainId: number, environment: keyof typeof BASE_NETWORKS): void {
  const expected = BASE_NETWORKS[environment].chainId;
  if (actualChainId !== expected) throw new Error(`Wrong network: expected ${BASE_NETWORKS[environment].name} (${expected}), received chain ID ${actualChainId}.`);
}