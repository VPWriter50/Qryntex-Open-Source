import {
  createPublicClient,
  createWalletClient,
  custom,
  formatUnits,
  http,
  isAddress,
} from 'viem';
import { baseSepolia } from 'viem/chains';
import { x402Client } from '@x402/core/client';
import { registerExactEvmScheme } from '@x402/evm/exact/client';
import { toClientEvmSigner } from '@x402/evm';
import { wrapFetchWithPayment } from '@x402/fetch';

export const BASE_SEPOLIA_USDC_ADDRESS = '0x036CbD53842c5426634e7929541eC2318f3dCF7e' as const;
export const BASE_SEPOLIA_X402_NETWORK = 'eip155:84532' as const;
export const BASE_SEPOLIA_USDC_DECIMALS = 6;

const balanceAbi = [{
  type: 'function',
  name: 'balanceOf',
  stateMutability: 'view',
  inputs: [{ name: 'account', type: 'address' }],
  outputs: [{ name: '', type: 'uint256' }],
}] as const;

const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: http('https://sepolia.base.org'),
});

function getInjectedProvider() {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('No injected wallet found. Open Qryntex in a browser wallet such as MetaMask.');
  }
  return window.ethereum;
}

async function assertBaseSepoliaAccount(address: `0x${string}`) {
  const provider = getInjectedProvider();
  const chainIdHex = String(await provider.request({ method: 'eth_chainId' }));
  const chainId = Number.parseInt(chainIdHex, 16);
  if (chainId !== 84532) {
    throw new Error('Switch your wallet to Base Sepolia (chain ID 84532). No payment was sent.');
  }
  const accounts = await provider.request({ method: 'eth_accounts' });
  if (!Array.isArray(accounts) || !accounts.some(
    account => typeof account === 'string' && account.toLowerCase() === address.toLowerCase()
  )) {
    throw new Error('The connected wallet account changed. Reconnect before paying.');
  }
  return provider;
}

export async function getBaseSepoliaUsdcBalance(address: `0x${string}`): Promise<string> {
  if (!isAddress(address)) throw new Error('The connected wallet address is invalid.');
  const provider = await assertBaseSepoliaAccount(address);
  void provider;
  const rawBalance = await publicClient.readContract({
    address: BASE_SEPOLIA_USDC_ADDRESS,
    abi: balanceAbi,
    functionName: 'balanceOf',
    args: [address],
  });
  return formatUnits(rawBalance, BASE_SEPOLIA_USDC_DECIMALS);
}

export async function createBaseSepoliaX402Fetch(address: `0x${string}`) {
  const provider = await assertBaseSepoliaAccount(address);
  const walletClient = createWalletClient({
    account: address,
    chain: baseSepolia,
    transport: custom(provider),
  });

  const signer = toClientEvmSigner({
    address,
    signTypedData: async typedData => walletClient.signTypedData({
      account: address,
      domain: typedData.domain as any,
      types: typedData.types as any,
      primaryType: typedData.primaryType as any,
      message: typedData.message as any,
    }),
  }, publicClient);

  const client = new x402Client();
  registerExactEvmScheme(client, {
    signer,
    networks: [BASE_SEPOLIA_X402_NETWORK],
  });

  return wrapFetchWithPayment(fetch, client);
}
