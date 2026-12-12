import { BASE_SEPOLIA, rpc } from "./baseSepolia";

type Eip1193Provider = {
  request(args: { method: string; params?: unknown[] | object }): Promise<unknown>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
  isCoinbaseWallet?: boolean;
  isMetaMask?: boolean;
  providers?: Eip1193Provider[];
};
declare global { interface Window { ethereum?: Eip1193Provider; coinbaseWalletExtension?: Eip1193Provider } }

export type WalletState = { address: string; chainId: number };

const ANCHOR_SELECTOR = "0x6147c173"; // anchorEvidence(bytes32,bytes32)

export function getEvmProvider(): Eip1193Provider {
  const candidates=[...(window.ethereum?.providers??[]),...(window.ethereum?[window.ethereum]:[]),...(window.coinbaseWalletExtension?[window.coinbaseWalletExtension]:[])];
  const coinbase=candidates.find(candidate=>candidate.isCoinbaseWallet);
  const selected=coinbase??candidates[0];
  if(!selected) throw new Error("No EVM wallet detected. Install or unlock Coinbase Wallet in this browser.");
  return selected;
}
export async function getWalletConnection():Promise<WalletState|null>{
  const p=getEvmProvider();const accounts=await p.request({method:"eth_accounts"}) as string[];if(!accounts?.[0]||!isEvmAddress(accounts[0]))return null;
  const chainHex=await p.request({method:"eth_chainId"}) as string;return{address:accounts[0],chainId:Number.parseInt(chainHex,16)};
}
export function onWalletChange(callback:()=>void):()=>void{
  const p=getEvmProvider();const handler=()=>callback();p.on?.("accountsChanged",handler);p.on?.("chainChanged",handler);
  return()=>{p.removeListener?.("accountsChanged",handler);p.removeListener?.("chainChanged",handler)};
}
export type BaseWalletBalances={sepolia:{balanceEth:string;transactionCount:number};mainnet:{balanceEth:string;transactionCount:number}};
async function readNetworkBalance(rpcUrl:string,expectedChainId:number,address:string){
  const request=async(method:string,params:unknown[])=>{const response=await fetch(rpcUrl,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method,params}),signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error("Public RPC HTTP "+response.status);const body=await response.json() as {result?:string;error?:{message?:string}};if(body.error)throw new Error(body.error.message??"RPC error");if(typeof body.result!=="string")throw new Error("RPC returned no result");return body.result};
  const chain=Number.parseInt(await request("eth_chainId",[]),16);if(chain!==expectedChainId)throw new Error("RPC network mismatch: expected "+expectedChainId+", received "+chain);
  const [balance,nonce]=await Promise.all([request("eth_getBalance",[address,"latest"]),request("eth_getTransactionCount",[address,"latest"])]);
  return{balanceEth:(Number(BigInt(balance))/1e18).toFixed(6),transactionCount:Number.parseInt(nonce,16)};
}
export async function readBaseWalletBalances(address:string):Promise<BaseWalletBalances>{
  if(!isEvmAddress(address))throw new Error("Wallet address is invalid.");
  const [sepolia,mainnet]=await Promise.all([readNetworkBalance("https://sepolia.base.org",84532,address),readNetworkBalance("https://mainnet.base.org",8453,address)]);
  return{sepolia,mainnet};
}

export function isEvmAddress(value: string): boolean {
  return /^0x[0-9a-fA-F]{40}$/.test(value);
}

export function isBytes32(value: string): boolean {
  return /^0x[0-9a-fA-F]{64}$/.test(value);
}

export async function connectBaseSepoliaWallet(): Promise<WalletState> {
  const p = getEvmProvider();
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
  const p = getEvmProvider();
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
  const result = await getEvmProvider().request({
    method: "eth_sendTransaction",
    params: [{ from: wallet.address, to: input.contractAddress, data, value: "0x0" }],
  });
  if (typeof result !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(result)) {
    throw new Error("Wallet did not return a valid transaction hash.");
  }
  return result;
}
