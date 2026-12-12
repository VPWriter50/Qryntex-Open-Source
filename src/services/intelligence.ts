import { BASE_NETWORKS } from "../lib/networks";

export type FeedStatus = "live" | "unavailable";
export type NetworkScope = "global" | "multi-chain-mainnet" | "base-mainnet" | "base-sepolia";
export type Feed<T> = { data: T; status: FeedStatus; source: string; sourceUrl: string; networkScope: NetworkScope; fetchedAt: string | null; latencyMs: number | null; error: string | null };
export type MarketAsset = { id: string; name: string; symbol: string; image: string; current_price: number; market_cap: number; total_volume: number; price_change_percentage_24h: number | null };
export type FundingRound = { date?: number; name?: string; round?: string; amount?: number | null; source?: string; leadInvestors?: string[]; otherInvestors?: string[]; valuation?: number | null };
export type Protocol = { id: string; name: string; symbol?: string; category?: string; chains: string[]; tvl: number; change_1d?: number; change_7d?: number; url?: string; slug?: string; raises?: FundingRound[] };
export type DexPair = { chainId: string; dexId: string; url: string; pairAddress: string; baseToken: { address: string; name: string; symbol: string }; quoteToken: { address: string; name: string; symbol: string }; priceUsd?: string; liquidity?: { usd?: number }; volume?: { h24?: number }; priceChange?: { h24?: number } };
export type ChainTvl = { name: string; tvl: number; gecko_id?: string; tokenSymbol?: string };
export type Stablecoin = { id: string; name: string; symbol: string; price?: number; circulating?: { peggedUSD?: number }; chains?: string[]; pegType?: string; gecko_id?: string };
export type YieldPool = { pool: string; chain: string; project: string; symbol: string; tvlUsd: number; apy?: number | null; apyBase?: number | null; apyReward?: number | null; stablecoin?: boolean; ilRisk?: string; exposure?: string; underlyingTokens?: string[] };

async function request<T>(url: string, timeoutMs = 10000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { accept: "application/json" } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json() as T;
  } finally { window.clearTimeout(timer); }
}

export async function loadFeed<T>(source: string, url: string, networkScope: NetworkScope, map: (raw: unknown) => T): Promise<Feed<T>> {
  const start = performance.now();
  try {
    const raw = await request<unknown>(url);
    return { data: map(raw), status: "live", source, sourceUrl: url, networkScope, fetchedAt: new Date().toISOString(), latencyMs: Math.round(performance.now() - start), error: null };
  } catch (error) {
    return { data: map(null), status: "unavailable", source, sourceUrl: url, networkScope, fetchedAt: null, latencyMs: Math.round(performance.now() - start), error: error instanceof Error ? error.message : "Source unavailable" };
  }
}

export const fetchGlobal = () => loadFeed("CoinGecko · Global", "https://api.coingecko.com/api/v3/global", "global", raw => {
  const d = (raw as { data?: { total_market_cap?: { usd?: number }; total_volume?: { usd?: number }; market_cap_percentage?: { btc?: number }; market_cap_change_percentage_24h_usd?: number } } | null)?.data;
  return d ? { marketCap: d.total_market_cap?.usd ?? null, volume: d.total_volume?.usd ?? null, btcDominance: d.market_cap_percentage?.btc ?? null, change24h: d.market_cap_change_percentage_24h_usd ?? null } : null;
});
export const fetchCoins = () => loadFeed<MarketAsset[]>("CoinGecko · Markets", "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=1&sparkline=false", "global", raw => Array.isArray(raw) ? raw as MarketAsset[] : []);
export const fetchProtocols = () => loadFeed<Protocol[]>("DefiLlama · Protocols", "https://api.llama.fi/protocols", "base-mainnet", raw => Array.isArray(raw) ? (raw as Protocol[]).filter(p => Array.isArray(p.chains) && p.chains.some(c => c.toLowerCase() === "base") && typeof p.tvl === "number").sort((a,b) => b.tvl-a.tvl).slice(0,100) : []);
export const fetchAllProtocols = () => loadFeed<Protocol[]>("DefiLlama · Multi-chain protocols", "https://api.llama.fi/protocols", "multi-chain-mainnet", raw => Array.isArray(raw) ? (raw as Protocol[]).filter(p => Array.isArray(p.chains) && p.chains.length>0 && typeof p.tvl === "number").sort((a,b) => b.tvl-a.tvl) : []);
export const fetchChains = () => loadFeed<ChainTvl[]>("DefiLlama · Chains", "https://api.llama.fi/v2/chains", "multi-chain-mainnet", raw => Array.isArray(raw) ? raw as ChainTvl[] : []);
export const fetchPairs = () => loadFeed<DexPair[]>("DEX Screener · Base pairs", "https://api.dexscreener.com/latest/dex/search?q=base", "base-mainnet", raw => {
  const pairs = (raw as { pairs?: DexPair[] } | null)?.pairs ?? [];
  return pairs.filter(p => p.chainId?.toLowerCase() === "base").sort((a,b) => (b.liquidity?.usd ?? 0)-(a.liquidity?.usd ?? 0)).slice(0,30);
});
export const fetchStablecoins = () => loadFeed<Stablecoin[]>("DefiLlama · Stablecoins", "https://stablecoins.llama.fi/stablecoins?includePrices=true", "multi-chain-mainnet", raw => {
  const assets = (raw as { peggedAssets?: Stablecoin[] } | null)?.peggedAssets ?? [];
  return assets.sort((a,b) => (b.circulating?.peggedUSD ?? 0)-(a.circulating?.peggedUSD ?? 0)).slice(0,100);
});

export const fetchBaseYields = () => loadFeed<YieldPool[]>("DefiLlama · Yields", "https://yields.llama.fi/pools", "base-mainnet", raw => {
  const pools = (raw as { data?: YieldPool[] } | null)?.data ?? [];
  return pools.filter(p => p.chain?.toLowerCase() === "base" && Number.isFinite(p.tvlUsd) && p.tvlUsd > 0).sort((a,b) => b.tvlUsd-a.tvlUsd).slice(0,100);
});

export type BaseNetwork = { chainId: number; blockNumber: number; gasGwei: number; blockTimestamp: string; latencyMs: number };
async function rpc<T>(method: string, params: unknown[] = []): Promise<T> {
  const response = await fetch(BASE_NETWORKS.sepolia.rpcUrl, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }), signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`Base Sepolia RPC HTTP ${response.status}`);
  const json = await response.json() as { result?: T; error?: { message?: string } };
  if (json.error) throw new Error(json.error.message || "RPC error");
  if (json.result === undefined) throw new Error("RPC returned no result");
  return json.result;
}
export const fetchBaseNetwork = async (): Promise<Feed<BaseNetwork | null>> => {
  const start = performance.now();
  try {
    const [chainHex, blockHex, gasHex] = await Promise.all([rpc<string>("eth_chainId"), rpc<string>("eth_blockNumber"), rpc<string>("eth_gasPrice")]);
    if (Number.parseInt(chainHex,16) !== BASE_NETWORKS.sepolia.chainId) throw new Error(`RPC chain ID mismatch; expected Base Sepolia ${BASE_NETWORKS.sepolia.chainId}`);
    const block = await rpc<{ timestamp: string }>("eth_getBlockByNumber", [blockHex,false]);
    const elapsed = Math.round(performance.now()-start);
    return { data: { chainId: BASE_NETWORKS.sepolia.chainId, blockNumber: Number.parseInt(blockHex,16), gasGwei: Number(BigInt(gasHex))/1e9, blockTimestamp: new Date(Number.parseInt(block.timestamp,16)*1000).toISOString(), latencyMs: elapsed }, status: "live", source: "Base · Public Sepolia RPC", sourceUrl: BASE_NETWORKS.sepolia.rpcUrl, networkScope: "base-sepolia", fetchedAt: new Date().toISOString(), latencyMs: elapsed, error: null };
  } catch (error) {
    return { data: null, status: "unavailable", source: "Base · Public Sepolia RPC", sourceUrl: BASE_NETWORKS.sepolia.rpcUrl, networkScope: "base-sepolia", fetchedAt: null, latencyMs: Math.round(performance.now()-start), error: error instanceof Error ? error.message : "RPC unavailable" };
  }
};

export type SepoliaAddressInspection = { address: string; balanceEth: string; transactionCount: number; codeBytes: number; isContract: boolean; chainId: number; inspectedAt: string };
export async function inspectSepoliaAddress(input: string): Promise<SepoliaAddressInspection> {
  const address = input.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) throw new Error("Enter a valid 20-byte EVM address (0x followed by 40 hexadecimal characters).");
  const chainHex = await rpc<string>("eth_chainId");
  const chainId = Number.parseInt(chainHex, 16);
  if (chainId !== BASE_NETWORKS.sepolia.chainId) throw new Error(`Network safety check failed: expected Base Sepolia (${BASE_NETWORKS.sepolia.chainId}), received ${chainId}.`);
  const [balanceHex, nonceHex, code] = await Promise.all([
    rpc<string>("eth_getBalance", [address, "latest"]),
    rpc<string>("eth_getTransactionCount", [address, "latest"]),
    rpc<string>("eth_getCode", [address, "latest"])
  ]);
  const balance = Number(BigInt(balanceHex)) / 1e18;
  const codeBytes = code === "0x" ? 0 : Math.max(0, (code.length - 2) / 2);
  return { address, balanceEth: balance.toFixed(8), transactionCount: Number.parseInt(nonceHex, 16), codeBytes, isContract: codeBytes > 0, chainId, inspectedAt: new Date().toISOString() };
}

export type SepoliaLog = { address: string; blockNumber: string; transactionHash: string; transactionIndex: string; logIndex: string; topics: string[]; data: string; removed?: boolean };
export async function querySepoliaLogs(input: { address: string; fromBlock: number; toBlock: number; topic0?: string }): Promise<SepoliaLog[]> {
  const address = input.address.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) throw new Error("Enter a valid contract address.");
  if (!Number.isSafeInteger(input.fromBlock) || !Number.isSafeInteger(input.toBlock) || input.fromBlock < 0 || input.toBlock < input.fromBlock) throw new Error("Enter a valid inclusive block range.");
  if (input.toBlock - input.fromBlock > 2000) throw new Error("Keep the range to 2,000 blocks or fewer for this public RPC tool.");
  const topic0 = input.topic0?.trim();
  if (topic0 && !/^0x[a-fA-F0-9]{64}$/.test(topic0)) throw new Error("Topic 0 must be a 32-byte hex event signature hash.");
  const chainHex = await rpc<string>("eth_chainId");
  const chainId = Number.parseInt(chainHex, 16);
  if (chainId !== BASE_NETWORKS.sepolia.chainId) throw new Error(`Network safety check failed: expected Base Sepolia (${BASE_NETWORKS.sepolia.chainId}), received ${chainId}.`);
  const logs = await rpc<SepoliaLog[]>("eth_getLogs", [{ address, fromBlock: `0x${input.fromBlock.toString(16)}`, toBlock: `0x${input.toBlock.toString(16)}`, ...(topic0 ? { topics: [topic0] } : {}) }]);
  return logs;
}


export type SepoliaBlockLookup = { number: number; hash: string; parentHash: string; timestamp: string; transactions: number; gasUsed: string; gasLimit: string };
export async function lookupSepoliaBlock(input: string): Promise<SepoliaBlockLookup> {
  const value = input.trim().toLowerCase();
  if (value !== "latest" && !/^(0|[1-9][0-9]*)$/.test(value)) throw new Error("Enter latest or a non-negative block number.");
  if (value !== "latest" && !Number.isSafeInteger(Number(value))) throw new Error("Block number is outside the safe integer range.");
  const chainHex = await rpc<string>("eth_chainId");
  const chainId = Number.parseInt(chainHex, 16);
  if (chainId !== BASE_NETWORKS.sepolia.chainId) throw new Error(`Network safety check failed: expected Base Sepolia (${BASE_NETWORKS.sepolia.chainId}), received ${chainId}.`);
  const tag = value === "latest" ? "latest" : `0x${Number(value).toString(16)}`;
  const block = await rpc<{ number: string; hash: string; parentHash: string; timestamp: string; transactions: unknown[]; gasUsed: string; gasLimit: string } | null>("eth_getBlockByNumber", [tag, false]);
  if (!block) throw new Error("Block not found on Base Sepolia.");
  return { number: Number.parseInt(block.number,16), hash: block.hash, parentHash: block.parentHash, timestamp: new Date(Number.parseInt(block.timestamp,16)*1000).toISOString(), transactions: block.transactions.length, gasUsed: BigInt(block.gasUsed).toString(), gasLimit: BigInt(block.gasLimit).toString() };
}

export type SepoliaTransactionLookup = { hash: string; from: string; to: string | null; valueEth: string; nonce: number; blockNumber: number | null; gas: string; gasPriceGwei: string | null; status: "success" | "reverted" | "pending"; transactionIndex: number | null };
export async function lookupSepoliaTransaction(input: string): Promise<SepoliaTransactionLookup> {
  const hash = input.trim();
  if (!/^0x[a-fA-F0-9]{64}$/.test(hash)) throw new Error("Enter a valid 32-byte transaction hash.");
  const chainHex = await rpc<string>("eth_chainId");
  const chainId = Number.parseInt(chainHex, 16);
  if (chainId !== BASE_NETWORKS.sepolia.chainId) throw new Error(`Network safety check failed: expected Base Sepolia (${BASE_NETWORKS.sepolia.chainId}), received ${chainId}.`);
  const tx = await rpc<{ hash: string; from: string; to: string | null; value: string; nonce: string; blockNumber: string | null; gas: string; gasPrice?: string } | null>("eth_getTransactionByHash", [hash]);
  if (!tx) throw new Error("Transaction not found on Base Sepolia.");
  const receipt = await rpc<{ status?: string; transactionIndex?: string } | null>("eth_getTransactionReceipt", [hash]);
  const status = !receipt ? "pending" : receipt.status === "0x1" ? "success" : "reverted";
  return { hash: tx.hash, from: tx.from, to: tx.to, valueEth: (Number(BigInt(tx.value))/1e18).toFixed(8), nonce: Number.parseInt(tx.nonce,16), blockNumber: tx.blockNumber ? Number.parseInt(tx.blockNumber,16) : null, gas: BigInt(tx.gas).toString(), gasPriceGwei: tx.gasPrice ? (Number(BigInt(tx.gasPrice))/1e9).toFixed(5) : null, status, transactionIndex: receipt?.transactionIndex ? Number.parseInt(receipt.transactionIndex,16) : null };
}


export type SepoliaReadCall = { to: string; calldata: string; returnData: string; returnedBytes: number; calledAt: string };
export async function callSepoliaContract(input: { to: string; calldata: string }): Promise<SepoliaReadCall> {
  const to = input.to.trim();
  const calldata = input.calldata.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(to)) throw new Error("Enter a valid 20-byte contract address.");
  if (!/^0x(?:[a-fA-F0-9]{2})*$/.test(calldata) || calldata.length < 10) throw new Error("Enter 0x followed by valid even-length hex calldata, including a 4-byte function selector.");
  const chainHex = await rpc<string>("eth_chainId");
  const chainId = Number.parseInt(chainHex, 16);
  if (chainId !== BASE_NETWORKS.sepolia.chainId) throw new Error(`Network safety check failed: expected Base Sepolia (${BASE_NETWORKS.sepolia.chainId}), received ${chainId}.`);
  const returnData = await rpc<string>("eth_call", [{ to, data: calldata }, "latest"]);
  if (!/^0x(?:[a-fA-F0-9]{2})*$/.test(returnData)) throw new Error("RPC returned malformed call data.");
  return { to, calldata, returnData, returnedBytes: Math.max(0,(returnData.length-2)/2), calledAt: new Date().toISOString() };
}
