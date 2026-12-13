/**
 * Qryntex canonical network registry.
 *
 * Architecture is multichain-native; the current transaction execution boundary
 * remains Base Sepolia only. A registry entry is not proof that every adapter,
 * protocol, data feed, wallet flow or write path is implemented.
 */
export type ChainNamespace = "eip155";
export type ChainEnvironment = "mainnet" | "testnet";
export type ChainCapability =
  | "market-data"
  | "protocol-discovery"
  | "chain-metrics"
  | "wallet-read"
  | "contract-read"
  | "testnet-write";

export type ChainRegistryEntry = {
  readonly caip2: `${ChainNamespace}:${number}`;
  readonly namespace: ChainNamespace;
  readonly chainId: number;
  readonly slug: string;
  readonly name: string;
  readonly environment: ChainEnvironment;
  readonly nativeCurrency: {
    readonly name: string;
    readonly symbol: string;
    readonly decimals: number;
  };
  readonly explorerUrl: string;
  readonly rpcUrl?: string;
  readonly role: "initial-execution" | "read-only" | "research";
  readonly capabilities: readonly ChainCapability[];
  readonly writesEnabled: boolean;
};

const EVM_MAINNET_CURRENCIES = {
  eth: { name: "Ether", symbol: "ETH", decimals: 18 },
  matic: { name: "POL", symbol: "POL", decimals: 18 },
} as const;

export const CHAIN_REGISTRY = [
  {
    caip2: "eip155:84532",
    namespace: "eip155",
    chainId: 84532,
    slug: "base-sepolia",
    name: "Base Sepolia",
    environment: "testnet",
    nativeCurrency: EVM_MAINNET_CURRENCIES.eth,
    explorerUrl: "https://sepolia-explorer.base.org",
    rpcUrl: "https://sepolia.base.org",
    role: "initial-execution",
    capabilities: ["wallet-read", "contract-read", "testnet-write"],
    writesEnabled: true,
  },
  {
    caip2: "eip155:8453",
    namespace: "eip155",
    chainId: 8453,
    slug: "base",
    name: "Base",
    environment: "mainnet",
    nativeCurrency: EVM_MAINNET_CURRENCIES.eth,
    explorerUrl: "https://basescan.org",
    rpcUrl: "https://mainnet.base.org",
    role: "read-only",
    capabilities: ["market-data", "protocol-discovery", "chain-metrics", "wallet-read", "contract-read"],
    writesEnabled: false,
  },
  {
    caip2: "eip155:1",
    namespace: "eip155",
    chainId: 1,
    slug: "ethereum",
    name: "Ethereum",
    environment: "mainnet",
    nativeCurrency: EVM_MAINNET_CURRENCIES.eth,
    explorerUrl: "https://etherscan.io",
    role: "research",
    capabilities: ["market-data", "protocol-discovery", "chain-metrics"],
    writesEnabled: false,
  },
  {
    caip2: "eip155:42161",
    namespace: "eip155",
    chainId: 42161,
    slug: "arbitrum-one",
    name: "Arbitrum One",
    environment: "mainnet",
    nativeCurrency: EVM_MAINNET_CURRENCIES.eth,
    explorerUrl: "https://arbiscan.io",
    role: "research",
    capabilities: ["market-data", "protocol-discovery", "chain-metrics"],
    writesEnabled: false,
  },
  {
    caip2: "eip155:10",
    namespace: "eip155",
    chainId: 10,
    slug: "optimism",
    name: "OP Mainnet",
    environment: "mainnet",
    nativeCurrency: EVM_MAINNET_CURRENCIES.eth,
    explorerUrl: "https://optimistic.etherscan.io",
    role: "research",
    capabilities: ["market-data", "protocol-discovery", "chain-metrics"],
    writesEnabled: false,
  },
  {
    caip2: "eip155:137",
    namespace: "eip155",
    chainId: 137,
    slug: "polygon-pos",
    name: "Polygon PoS",
    environment: "mainnet",
    nativeCurrency: EVM_MAINNET_CURRENCIES.matic,
    explorerUrl: "https://polygonscan.com",
    role: "research",
    capabilities: ["market-data", "protocol-discovery", "chain-metrics"],
    writesEnabled: false,
  },
] as const satisfies readonly ChainRegistryEntry[];

const byCaip2 = new Map<string, ChainRegistryEntry>(
  CHAIN_REGISTRY.map((chain): [string, ChainRegistryEntry] => [chain.caip2, chain]),
);
const byEvmChainId = new Map<number, ChainRegistryEntry>(
  CHAIN_REGISTRY.map((chain): [number, ChainRegistryEntry] => [chain.chainId, chain]),
);

export function getChainByCaip2(caip2: string): ChainRegistryEntry | undefined {
  return byCaip2.get(caip2);
}

export function getEvmChainById(chainId: number): ChainRegistryEntry | undefined {
  return byEvmChainId.get(chainId);
}

export function getChainsByCapability(capability: ChainCapability): readonly ChainRegistryEntry[] {
  return CHAIN_REGISTRY.filter((chain) => (chain.capabilities as readonly ChainCapability[]).includes(capability));
}

export function canWriteOnChain(caip2: string): boolean {
  const chain = getChainByCaip2(caip2);
  return chain?.writesEnabled === true && chain.environment === "testnet" && chain.role === "initial-execution";
}
