export const APP_NAME = 'QRYNTEX';

export const APP_TAGLINE =
  'Hybrid intelligence for the autonomous economy: AI workflows, quantum-inspired optimization, business finance, commerce, security, and blockchain research. Testnet-only; simulated flows are clearly labelled.';

export const TESTNET_BANNER_TEXT = 'TESTNET: test funds only, no real value.';

export const CHAIN_CONFIG = {
  targetNetworkName: 'Base Sepolia (Testnet)',
  chainId: 84532,
  gasLabel: 'Simulated (no paymaster connected)',
  blockTimeSeconds: 2,
  adapterMode: 'Local simulated ledger; separate Base Sepolia native ETH wallet test',
} as const;

export type AssetSymbol = 'tUSD' | 'tINR' | 'tAED' | 'tETH' | 'tBTC' | 'QRYN';

export type DisplayCurrency = 'INR' | 'USD' | 'AED' | 'EUR' | 'GBP' | 'SGD';

export const DISPLAY_CURRENCIES: {
  code: DisplayCurrency;
  symbol: string;
  label: string;
  inrPerUnit: number;
}[] = [
  { code: 'INR', symbol: '₹', label: 'INR (₹)', inrPerUnit: 1.0 },
  { code: 'USD', symbol: '$', label: 'USD ($)', inrPerUnit: 84.5 },
  { code: 'AED', symbol: 'AED ', label: 'AED (د.إ)', inrPerUnit: 23.0 },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', inrPerUnit: 91.2 },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', inrPerUnit: 107.4 },
  { code: 'SGD', symbol: 'S$', label: 'SGD (S$)', inrPerUnit: 63.1 },
];

export type RegionCode =
  | 'IND'
  | 'EU'
  | 'UAE'
  | 'UK'
  | 'MALAY'
  | 'JAP'
  | 'SKOREA'
  | 'HK'
  | 'AUS'
  | 'NZ'
  | 'SINGAPORE'
  | 'USA'
  | 'CANADA'
  | 'LATAM';

export type LanguageCode = 'en';

export type FeatureStatus = 'Available' | 'Simulated';

export interface RegionMeta {
  code: RegionCode;
  label: string;
  shortLabel: string;
  currency: string;
  defaultDisplayCurrency: DisplayCurrency;
  corridorHint: string;
}

export const REGION_LIST: RegionMeta[] = [
  { code: 'IND', label: 'India (IND)', shortLabel: 'IND', currency: 'INR (₹)', defaultDisplayCurrency: 'INR', corridorHint: 'UPI collection-flow simulation + VDA tax education' },
  { code: 'EU', label: 'European Union (EU)', shortLabel: 'EU', currency: 'EUR (€)', defaultDisplayCurrency: 'EUR', corridorHint: 'SEPA / Eurozone corridor sim' },
  { code: 'UAE', label: 'United Arab Emirates (UAE)', shortLabel: 'UAE', currency: 'AED (د.إ)', defaultDisplayCurrency: 'AED', corridorHint: 'AED ↔ INR corridor simulation' },
  { code: 'UK', label: 'United Kingdom (UK)', shortLabel: 'UK', currency: 'GBP (£)', defaultDisplayCurrency: 'GBP', corridorHint: 'Faster Payments corridor sim' },
  { code: 'MALAY', label: 'Malaysia (MALAY)', shortLabel: 'MALAY', currency: 'MYR (RM)', defaultDisplayCurrency: 'USD', corridorHint: 'DuitNow / SEA corridor sim' },
  { code: 'JAP', label: 'Japan (JAP)', shortLabel: 'JAP', currency: 'JPY (¥)', defaultDisplayCurrency: 'USD', corridorHint: 'East Asia corridor sim' },
  { code: 'SKOREA', label: 'South Korea (SKOREA)', shortLabel: 'SKOREA', currency: 'KRW (₩)', defaultDisplayCurrency: 'USD', corridorHint: 'Won corridor sim' },
  { code: 'HK', label: 'Hong Kong (HK)', shortLabel: 'HK', currency: 'HKD ($)', defaultDisplayCurrency: 'USD', corridorHint: 'FPS Asia hub corridor sim' },
  { code: 'AUS', label: 'Australia (AUS)', shortLabel: 'AUS', currency: 'AUD (A$)', defaultDisplayCurrency: 'USD', corridorHint: 'PayID / APAC corridor sim' },
  { code: 'NZ', label: 'New Zealand (NZ)', shortLabel: 'NZ', currency: 'NZD (NZ$)', defaultDisplayCurrency: 'USD', corridorHint: 'NZD → INR corridor sim' },
  { code: 'SINGAPORE', label: 'Singapore (SG)', shortLabel: 'SG', currency: 'SGD (S$)', defaultDisplayCurrency: 'SGD', corridorHint: 'PayNow corridor sim' },
  { code: 'USA', label: 'United States (USA)', shortLabel: 'USA', currency: 'USD ($)', defaultDisplayCurrency: 'USD', corridorHint: 'ACH collection/payout simulation; USDC corridor concept' },
  { code: 'CANADA', label: 'Canada (CAN)', shortLabel: 'CAN', currency: 'CAD (C$)', defaultDisplayCurrency: 'USD', corridorHint: 'Interac / CAD corridor sim' },
  { code: 'LATAM', label: 'Latin America (LATAM)', shortLabel: 'LATAM', currency: 'BRL / MXN', defaultDisplayCurrency: 'USD', corridorHint: 'PIX / SPEI corridor sim' },
];

export function normalizeRegionCode(raw: string | undefined): RegionCode {
  if (!raw) return 'IND';
  const upper = raw.toUpperCase();
  if (upper === 'INDIA') return 'IND';
  const match = REGION_LIST.find((r) => r.code === upper);
  return match ? match.code : 'IND';
}

export interface AssetMeta {
  symbol: AssetSymbol;
  name: string;
  unitLabel: string;
  inrRate: number;
  usdRate: number;
  isStablecoin: boolean;
  contractAddress: string;
  decimals: number;
  color: string;
  description: string;
}

export const ASSETS: Record<AssetSymbol, AssetMeta> = {
  tUSD: {
    symbol: 'tUSD',
    name: 'Test USD Stablecoin',
    unitLabel: 'tUSD',
    inrRate: 84.5,
    usdRate: 1.0,
    isStablecoin: true,
    contractAddress: '0x1100000000000000000000000000000000000001',
    decimals: 6,
    color: '#4F46E5',
    description: 'Simulated USD-denominated payment asset for USDC-style payment-flow testing; not Circle USDC and not transferable on-chain.',
  },
  tINR: {
    symbol: 'tINR',
    name: 'Mock INR Stablecoin',
    unitLabel: 'tINR',
    inrRate: 1.0,
    usdRate: 1 / 84.5,
    isStablecoin: true,
    contractAddress: '0x1100000000000000000000000000000000000002',
    decimals: 6,
    color: '#0D9488',
    description: 'Simulated Rupee-pegged test token used in remittance & domestic checkout previews.',
  },
  tAED: {
    symbol: 'tAED',
    name: 'Mock AED Stablecoin',
    unitLabel: 'tAED',
    inrRate: 23.0,
    usdRate: 1 / 3.6725,
    isStablecoin: true,
    contractAddress: '0x1100000000000000000000000000000000000003',
    decimals: 6,
    color: '#0891B2',
    description: 'Simulated Dirham-pegged test token for UAE ↔ India remittance corridor demos.',
  },
  tETH: {
    symbol: 'tETH',
    name: 'Test Ether',
    unitLabel: 'tETH',
    inrRate: 285000,
    usdRate: 3372.78,
    isStablecoin: false,
    contractAddress: '0x1100000000000000000000000000000000000004',
    decimals: 18,
    color: '#7C3AED',
    description: 'Simulated Ether asset for DEX pools, portfolio tracking, and paper trading.',
  },
  tBTC: {
    symbol: 'tBTC',
    name: 'Test Bitcoin',
    unitLabel: 'tBTC',
    inrRate: 8250000,
    usdRate: 97633.14,
    isStablecoin: false,
    contractAddress: '0x1100000000000000000000000000000000000005',
    decimals: 8,
    color: '#F59E0B',
    description: 'Simulated Bitcoin asset on testnet for swap pools and market explorer.',
  },
  QRYN: {
    symbol: 'QRYN',
    name: 'Qryntex Ecosystem Token (Testnet)',
    unitLabel: 'QRYN',
    inrRate: 0,
    usdRate: 0,
    isStablecoin: false,
    contractAddress: '',
    decimals: 18,
    color: '#10B981',
    description: 'QRYNTEX network-token concept for future utility and governance research. Current balances, staking tiers, and votes are local test simulations with no monetary value or on-chain enforcement.',
  },
};

export const ASSET_LIST: AssetMeta[] = Object.values(ASSETS);

export const CORE_CONTRACTS = [
  { layer: '1. Smart Account', name: 'QryntexAccount (ERC-4337)', address: 'Not deployed (design placeholder)', standard: 'OpenZeppelin ERC4337 + SocialRecovery' },
  { layer: '2. Identity Registry', name: 'UsernameAndAttestationRegistry', address: 'Not deployed (design placeholder)', standard: 'EAS-compatible Attestation + Handle Map' },
  { layer: '3. Test Assets & Vaults', name: 'TestStablecoinFactory & SavingsVault', address: 'Not deployed (design placeholder)', standard: 'OpenZeppelin ERC20 + ERC4626 Vault' },
  { layer: '4. Escrow Engine', name: 'MilestoneEscrowAndArbitration', address: 'Not deployed (design placeholder)', standard: 'OpenZeppelin ReentrancyGuard + Staked Jury' },
  { layer: '5. Payment Router', name: 'PaymentRouterAndStreams', address: 'Not deployed (design placeholder)', standard: 'Push/Pull Splits + Linear Stream Vesting' },
  { layer: '6. Swap Pools', name: 'QryntexAMMAndFXRouter', address: 'Not deployed (design placeholder)', standard: 'Constant-Product + StableSwap Curve' },
  { layer: '7. Synthetic Assets', name: 'PaperTradingSynthEngine', address: 'Not deployed (design placeholder)', standard: 'Simulated Price-Feed Indexer (No Value)' },
  { layer: '8. Indexer / Data', name: 'QryntexSubgraphMock', address: 'Not deployed (design placeholder)', standard: 'In-Browser Event & Receipt Indexer' },
] as const;

export interface RegionRule {
  fiatOnRamp: FeatureStatus;
  remittanceOffRamp: FeatureStatus;
  dexSwap: FeatureStatus;
  savingsCircles: FeatureStatus;
  paperTrading: FeatureStatus;
  complianceNote: string;
}

export const DEFAULT_REGION_RULES: Record<RegionCode, RegionRule> = Object.fromEntries(
  REGION_LIST.map((r) => [
    r.code,
    {
      fiatOnRamp: 'Simulated' as FeatureStatus,
      remittanceOffRamp: 'Simulated' as FeatureStatus,
      dexSwap: 'Simulated' as FeatureStatus,
      savingsCircles: 'Simulated' as FeatureStatus,
      paperTrading: 'Simulated' as FeatureStatus,
      complianceNote: `${r.label} is configured for testnet demonstrations only. Payment, FX, DEX, and ${r.currency} collection/payout flows are simulated; no live local payment rail or licensed payout partner is connected. Production availability requires jurisdiction-specific legal review and authorized partners.`,
    },
  ])
) as Record<RegionCode, RegionRule>;

export function toInr(symbol: AssetSymbol, amount: number): number {
  return amount * ASSETS[symbol].inrRate;
}

export function formatInr(amountInr: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: amountInr >= 1000 ? 0 : 2,
  }).format(amountInr);
}

export function formatDisplayFiat(amountInr: number, currency: DisplayCurrency): string {
  if (currency === 'INR') return formatInr(amountInr);
  const meta = DISPLAY_CURRENCIES.find((c) => c.code === currency) ?? DISPLAY_CURRENCIES[1];
  const converted = amountInr / meta.inrPerUnit;
  return `${meta.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: converted >= 100 ? 0 : 2,
    maximumFractionDigits: converted >= 100 ? 2 : 2,
  })}`;
}

export const DEFAULT_FAUCET_AMOUNTS: Record<AssetSymbol, number> = {
  tUSD: 500,
  tINR: 25000,
  tAED: 1000,
  tETH: 0.25,
  tBTC: 0.01,
  QRYN: 500,
};

export interface AdminModuleMeta {
  id: string;
  label: string;
  section: string;
  summary: string;
  defaultStatus: 'Active' | 'Simulated';
}

export const ADMIN_MODULE_REGISTRY: AdminModuleMeta[] = [
  { id: 'home', label: 'Home Hub', section: 'Core Account', summary: 'Platform overview, quick actions, and module directory', defaultStatus: 'Active' },
  { id: 'money-account', label: 'Money Account', section: 'Core Account', summary: 'Multi-currency wallet, vaults, sub-accounts, spending guardrails, and guardians', defaultStatus: 'Active' },
  { id: 'send-pay', label: 'Send, QR & Pay', section: 'Core Account', summary: '@username transfers, custom QR URIs, split bills, and payment links', defaultStatus: 'Active' },
  { id: 'faucet', label: 'Daily Test Faucet', section: 'Core Account', summary: 'One-click testnet token drip across 6 test assets', defaultStatus: 'Active' },
  { id: 'onboarding', label: 'Identity & Passkey', section: 'Core Account', summary: 'Simulated smart-account concept, passkey UX, and human score', defaultStatus: 'Active' },
  { id: 'freelancer', label: 'Freelancer Escrow', section: 'Work & Ops', summary: 'Milestone escrow contracts, partial releases, and QRYN jury arbitration', defaultStatus: 'Active' },
  { id: 'payroll', label: 'Payroll & Streams', section: 'Work & Ops', summary: 'Multi-recipient batch payroll, % splits, multi-sig, and live streams', defaultStatus: 'Active' },
  { id: 'merchant', label: 'Merchant Storefront', section: 'Work & Ops', summary: 'Demo Merchant Store, checkout widget, webhooks, and subscription dunning', defaultStatus: 'Active' },
  { id: 'remittance', label: 'Remittance Corridors', section: 'Work & Ops', summary: '13 global corridors into India with fee benchmark comparisons', defaultStatus: 'Simulated' },
  { id: 'treasury', label: 'Business Treasury', section: 'Work & Ops', summary: 'Multi-currency operating reserves and risk-labeled yield vaults', defaultStatus: 'Simulated' },
  { id: 'supply-chain', label: 'Supply Chain Demo', section: 'Work & Ops', summary: '3-role export invoice discounting and due-date auto-settlement', defaultStatus: 'Simulated' },
  { id: 'intelligence', label: 'AI & Quantum Lab', section: 'Work & Ops', summary: 'Bounded local business agent and quantum-inspired optimization research preview', defaultStatus: 'Simulated' },
  { id: 'dex', label: 'DEX & FX Pools', section: 'DEX & Markets', summary: 'Split-route token swapper, StableFX LP pools, and Limit/DCA order book', defaultStatus: 'Active' },
  { id: 'markets', label: 'Markets Explorer', section: 'DEX & Markets', summary: 'Verified test asset analytics, watchlists, and project submissions', defaultStatus: 'Active' },
  { id: 'paper-trading', label: 'Paper Trading (Sim)', section: 'DEX & Markets', summary: 'Simulated equity, ETF, and commodity paper portfolio', defaultStatus: 'Simulated' },
  { id: 'reputation', label: 'Reputation & Credit', section: 'Credit & Tax', summary: '0-900 portable score and granular partner consent controls', defaultStatus: 'Active' },
  { id: 'savings-circles', label: 'Savings Circles (Sim)', section: 'Credit & Tax', summary: 'Rotating community savings pots and round payout simulator', defaultStatus: 'Simulated' },
  { id: 'tax', label: 'India VDA Tax Tool', section: 'Credit & Tax', summary: 'Income-tax Act 2025 Sections 194(1) and 393(1) educational VDA estimator', defaultStatus: 'Simulated' },
  { id: 'quests', label: 'Testnet Campaign', section: 'Ecosystem & Trust', summary: '4-track Genesis Testnet missions, badges, and verified referrals', defaultStatus: 'Active' },
  { id: 'transparency', label: 'Transparency Stats', section: 'Ecosystem & Trust', summary: 'Public verified vs raw cohort telemetry and retention curves', defaultStatus: 'Active' },
  { id: 'oco-token', label: 'QRYN Token Design', section: 'Ecosystem & Trust', summary: 'QRYN network-token design preview; local-only staking and governance simulation', defaultStatus: 'Active' },
  { id: 'explorer', label: 'Mock Block Explorer', section: 'Ecosystem & Trust', summary: 'Simulated Base Sepolia blocks, tx proofs, and 8-layer core contracts', defaultStatus: 'Active' },
  { id: 'learn', label: 'Testnet Guides & FAQ', section: 'System & Admin', summary: '8-chapter testnet playbook, scam protection, and support desk', defaultStatus: 'Active' },
  { id: 'privacy', label: 'Privacy Policy & Vault', section: 'System & Admin', summary: 'Client-side localStorage byte audit, consent toggles, and erasure', defaultStatus: 'Active' },
  { id: 'settings', label: 'Settings & Developer', section: 'System & Admin', summary: 'Region settings, JSON export, and Chain Adapter inspector', defaultStatus: 'Active' },
];

