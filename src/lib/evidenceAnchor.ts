import { BASE_SEPOLIA, rpc } from "./baseSepolia";

type Eip1193Provider = {
  request(args: { method: string; params?: unknown[] | object }): Promise<unknown>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
};

declare global {
  interface Window { ethereum?: Eip1193Provider }
}

export type WalletState = { address: string; chainId: number };

const ANCHOR_SELECTOR = "0x6147c173"; // anchorEvidence(bytes32,bytes32)

function provider(): Eip1193Provider {
  if (!window.ethereum) throw new Error("No EVM wallet detected. Install or unlock a browser wallet such as MetaMask.");
  return window.ethereum;
}

export function isEvmAddress(value: string): boolean {
  return /^0x[0-9a-fA-F]{40}$/.test(value);
}

export function isBytes32(value: string): boolean {
  return /^0x[0-9a-fA-F]{64}$/.test(value);
}

export async function connectBaseSepoliaWallet(): Promise<WalletState> {
  const p = provider();
  const accounts = await p.request({ method: "eth_requestAccounts" }) as string[];
  if (!accounts?.[0] || !isEvmAddress(accounts[0])) throw new Error("Wallet did not return a valid account.");
  const chainHex = await p.request({ method: "eth_chainId" }) as string;
  let chainId = Number.parseInt(chainHex, 16);
  if (chainId !== BASE_SEPOLIA.chainId) {
    try {
      await p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: BASE_SEPOLIA.chainIdHex }] });
    } catch (error) {
      const code = (error as { code?: number })?.code;
      if (code !== 4902) throw new Error("Switch your wallet to Base Sepolia (chain ID 84532) to continue.");
      await p.request({
        method: "wallet_addEthereumChain",
        params: [{
          chainId: BASE_SEPOLIA.chainIdHex,
          chainName: BASE_SEPOLIA.chainName,
          nativeCurrency: BASE_SEPOLIA.currency,
          rpcUrls: [BASE_SEPOLIA.rpcUrl],
          blockExplorerUrls: [BASE_SEPOLIA.explorerUrl],
        }],
      });
    }
    const confirmed = await p.request({ method: "eth_chainId" }) as string;
    chainId = Number.parseInt(confirmed, 16);
  }
  if (chainId !== BASE_SEPOLIA.chainId) throw new Error("Wallet is not on Base Sepolia. No transaction was sent.");
  return { address: accounts[0], chainId };
}

export async function readWalletState(): Promise<WalletState> {
  const p = provider();
  const accounts = await p.request({ method: "eth_accounts" }) as string[];
  const chainHex = await p.request({ method: "eth_chainId" }) as string;
  const chainId = Number.parseInt(chainHex, 16);
  if (!accounts?.[0] || !isEvmAddress(accounts[0])) throw new Error("Connect your wallet first.");
  if (chainId !== BASE_SEPOLIA.chainId) throw new Error("Wrong wallet network. Select Base Sepolia (84532).");
  return { address: accounts[0], chainId };
}

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return "0x" + Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function createSalt(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function anchorEvidenceOnBase(input: {
  contractAddress: string;
  evidenceHash: string;
  sourceHash: string;
}): Promise<string> {
  if (!isEvmAddress(input.contractAddress)) throw new Error("Enter a valid EvidenceAnchor contract address.");
  if (!isBytes32(input.evidenceHash) || !isBytes32(input.sourceHash)) throw new Error("Evidence and source hashes must each be 32 bytes.");
  const wallet = await readWalletState();
  const deployedCode = await rpc<string>("eth_getCode", [input.contractAddress, "latest"]);
  if (!deployedCode || deployedCode === "0x") throw new Error("No contract bytecode exists at this address on Base Sepolia. Check the deployed contract address.");
  const data = ANCHOR_SELECTOR + input.evidenceHash.slice(2).toLowerCase() + input.sourceHash.slice(2).toLowerCase();
  const result = await provider().request({
    method: "eth_sendTransaction",
    params: [{ from: wallet.address, to: input.contractAddress, data, value: "0x0" }],
  });
  if (typeof result !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(result)) {
    throw new Error("Wallet did not return a valid transaction hash.");
  }
  return result;
}
