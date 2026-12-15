import {
  createPublicClient,
  createWalletClient,
  custom,
  formatEther,
  http,
  isAddress,
  parseEther,
} from 'viem';
import { baseSepolia } from 'viem/chains';

type Eip1193Provider = {
  request(args: { method: string; params?: readonly unknown[] }): Promise<unknown>;
};

declare global {
  interface Window {
    ethereum?: Eip1193Provider;
  }
}

const BASE_SEPOLIA_CHAIN_ID = 84532;
const BASE_SEPOLIA_CHAIN_HEX = '0x14a34';
const EXPLORER_TX = 'https://sepolia-explorer.base.org/tx/';

const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: http('https://sepolia.base.org'),
});

function getProvider(): Eip1193Provider {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('No injected wallet found. Install or open a browser wallet such as MetaMask.');
  }
  return window.ethereum;
}

function asErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'shortMessage' in error) {
    return String((error as { shortMessage: unknown }).shortMessage);
  }
  if (error instanceof Error) return error.message;
  return 'The wallet request could not be completed.';
}

export { asErrorMessage, EXPLORER_TX, formatEther };

export async function connectBaseSepolia(): Promise<{ address: `0x${string}`; balance: string }> {
  const provider = getProvider();
  await provider.request({ method: 'eth_requestAccounts' });
  const currentChain = String(await provider.request({ method: 'eth_chainId' })).toLowerCase();

  if (currentChain !== BASE_SEPOLIA_CHAIN_HEX) {
    try {
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: BASE_SEPOLIA_CHAIN_HEX }],
      });
    } catch (error) {
      const code = error && typeof error === 'object' && 'code' in error
        ? Number((error as { code: unknown }).code)
        : 0;
      if (code !== 4902) throw error;
      await provider.request({
        method: 'wallet_addEthereumChain',
        params: [{
          chainId: BASE_SEPOLIA_CHAIN_HEX,
          chainName: 'Base Sepolia',
          nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
          rpcUrls: ['https://sepolia.base.org'],
          blockExplorerUrls: ['https://sepolia-explorer.base.org'],
        }],
      });
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: BASE_SEPOLIA_CHAIN_HEX }],
      });
    }
  }

  const chainId = Number.parseInt(String(await provider.request({ method: 'eth_chainId' })), 16);
  if (chainId !== BASE_SEPOLIA_CHAIN_ID) {
    throw new Error('Wallet is not connected to Base Sepolia. No transaction was sent.');
  }

  const accounts = await provider.request({ method: 'eth_accounts' });
  if (!Array.isArray(accounts) || typeof accounts[0] !== 'string' || !isAddress(accounts[0])) {
    throw new Error('The wallet did not return a valid account address.');
  }
  const address = accounts[0] as `0x${string}`;
  const balance = await publicClient.getBalance({ address });
  return { address, balance: formatEther(balance) };
}

export async function sendBaseSepoliaTestEth(
  from: `0x${string}`,
  toInput: string,
  amountInput: string,
): Promise<{ hash: `0x${string}`; explorerUrl: string }> {
  const provider = getProvider();
  const chainId = Number.parseInt(String(await provider.request({ method: 'eth_chainId' })), 16);
  if (chainId !== BASE_SEPOLIA_CHAIN_ID) {
    throw new Error('Wrong network. Switch to Base Sepolia before sending.');
  }
  const connectedAccounts = await provider.request({ method: 'eth_accounts' });
  if (
    !Array.isArray(connectedAccounts) ||
    !connectedAccounts.some((account) => typeof account === 'string' && account.toLowerCase() === from.toLowerCase())
  ) {
    throw new Error('The connected wallet account changed. Reconnect the wallet before sending.');
  }
  if (!isAddress(toInput, { strict: false })) throw new Error('Enter a valid recipient address.');
  let value: bigint;
  try {
    value = parseEther(amountInput);
  } catch {
    throw new Error('Enter a valid ETH amount.');
  }
  if (value <= 0n) throw new Error('Amount must be greater than zero.');

  const walletClient = createWalletClient({
    account: from,
    chain: baseSepolia,
    transport: custom(provider),
  });
  const hash = await walletClient.sendTransaction({
    account: from,
    to: toInput as `0x${string}`,
    value,
  });
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  if (receipt.status !== 'success') {
    throw new Error('The Base Sepolia transaction reverted. Check the explorer for details.');
  }
  return { hash, explorerUrl: `${EXPLORER_TX}${hash}` };
}

export async function refreshBaseSepoliaBalance(address: `0x${string}`): Promise<string> {
  const provider = getProvider();
  const chainId = Number.parseInt(String(await provider.request({ method: 'eth_chainId' })), 16);
  if (chainId !== BASE_SEPOLIA_CHAIN_ID) {
    throw new Error('Wallet network changed. Reconnect to Base Sepolia.');
  }
  const connectedAccounts = await provider.request({ method: 'eth_accounts' });
  if (
    !Array.isArray(connectedAccounts) ||
    !connectedAccounts.some((account) => typeof account === 'string' && account.toLowerCase() === address.toLowerCase())
  ) {
    throw new Error('The connected wallet account changed. Reconnect to refresh this balance.');
  }
  return formatEther(await publicClient.getBalance({ address }));
}
