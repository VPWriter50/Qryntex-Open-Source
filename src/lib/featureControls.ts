export type FeatureMode = "normal" | "limited" | "maintenance" | "hidden";
export type FeatureControl = {
  key: string;
  enabled: boolean;
  mode: FeatureMode;
  message: string;
  updatedAt?: string;
  updatedBy?: string;
};

const rows: Array<[string, boolean, FeatureMode, string]> = [
  ["home",true,"normal",""],["markets",true,"normal",""],["trade",true,"normal",""],
  ["settlement",true,"limited","Experimental Base Sepolia testnet workflow only."],
  ["business",true,"limited","Local-first prototype; no backend synchronization."],
  ["ecosystem",true,"normal",""],["multichain",true,"limited","Research/read-only expansion; Base Sepolia remains the only write environment."],
  ["defi",true,"limited","Mainnet inspection is read-only; supported writes are Base Sepolia-only."],
  ["stablecoins",true,"normal",""],["rwa",true,"normal",""],["projects",true,"normal",""],
  ["capital",true,"limited","Research data may be incomplete or unverified."],
  ["opportunities",true,"limited","Verify eligibility and deadlines with official sources."],
  ["directory",true,"limited","Publication and moderation require backend activation."],
  ["testnet",true,"limited","Base Sepolia only. Test assets have no intended monetary value."],
  ["tokenstudio",true,"limited","Supported test-token workflows only."],
  ["approvals",true,"limited","Manual token/spender inspection; revocation is Base Sepolia-only."],
  ["onchain",true,"limited","Provider/indexer coverage and freshness vary."],
  ["tokenanalytics",true,"limited","Indexed Base Sepolia holder/transfer observations only."],
  ["qrynlifecycle",true,"limited","Verification workflow does not constitute an audit."],
  ["developer",true,"normal",""],["wallet",true,"limited","Partial native balance/nonce snapshot; not a complete portfolio."],
  ["watchlist",true,"limited","Browser-local storage; no cloud sync."],
  ["diligence",true,"limited","Research workspace; no investment advice."],
  ["research",true,"normal",""],["engine",true,"limited","Evidence graph is source-linked research, not proof of truth."],
  ["security",true,"limited","Automated indicators are not independent audits."],
  ["quality",true,"normal",""],["account",true,"limited","Public cloud accounts and sync are not active."],
  ["tokenutility",true,"limited","QRYN is a test-token code profile; no mainnet token approved."],
  ["usecases",true,"normal",""],["about",true,"normal",""],["userguide",true,"normal",""],
  ["faq",true,"normal",""],["privacy",true,"normal",""],["terms",true,"normal",""],["userdashboard",true,"limited","Personal dashboard is a local/session-level view; no financial account aggregation."],["regulatory",true,"limited","Research seed; not legal advice or regulatory clearance."],
  ["business.work",true,"limited","Local-only records; no contract or legal verification."],
  ["business.trade",true,"limited","RFQs, purchase orders and returns are local workflow records."],
  ["business.payments",true,"limited","Recurring schedules are simulations; milestone escrow is testnet-only."],
  ["business.treasury",true,"limited","Read-only Base Sepolia native test ETH context."],
  ["business.trust",true,"limited","User-entered evidence notes are not KYB/KYC or verified credentials."],
  ["business.credit",true,"limited","Calculator only; no lending or credit decision."]
];

export const DEFAULT_FEATURE_CONTROLS: FeatureControl[] = rows.map(([key,enabled,mode,message]) => ({key,enabled,mode,message}));
export const FEATURE_CONTROL_GROUPS: Array<{label:string;description:string;keys:string[]}> = [
  {label:"Core experience",description:"Global product entry and primary data surfaces.",keys:["home","markets","multichain","ecosystem","research","engine","quality"]},
  {label:"DeFi & on-chain",description:"Wallet, permissions, DeFi workflows and testnet tools. These switches never grant transaction permissions.",keys:["trade","defi","approvals","wallet","onchain","tokenanalytics","testnet","tokenstudio","qrynlifecycle","settlement"]},
  {label:"Business infrastructure",description:"Parent module and independent Work, Trade, Payments, Treasury, Trust and Credit Lab workspaces.",keys:["business","business.work","business.trade","business.payments","business.treasury","business.trust","business.credit"]},
  {label:"Research & opportunities",description:"Discovery, project, capital, directory and diligence surfaces.",keys:["projects","capital","opportunities","directory","stablecoins","rwa","diligence","security","developer","watchlist"]},
  {label:"Platform & identity",description:"Public information, help and user-facing policy surfaces.",keys:["account","userdashboard","tokenutility","usecases","about","userguide","faq","privacy","terms","regulatory"]}
];
export const FEATURE_LABELS: Record<string,string> = {
  home:"Home",markets:"Markets",trade:"Swap & liquidity",settlement:"Settlement",business:"Business Infrastructure",
  ecosystem:"Base ecosystem",multichain:"Networks",defi:"DeFi",stablecoins:"Stablecoins",rwa:"Real-world assets",
  projects:"Projects",capital:"Capital & investors",opportunities:"Opportunities",directory:"Directory",
  testnet:"Base Sepolia Testnet Studio",tokenstudio:"Token & Contract Studio",approvals:"Approval Guard",
  onchain:"On-chain activity",tokenanalytics:"Token distribution",qrynlifecycle:"Contract verification",
  developer:"Developer tools",wallet:"Portfolio",watchlist:"Watchlist",diligence:"Diligence",
  research:"Research",engine:"Evidence graph",security:"Security centre",quality:"Data quality",
  account:"Wallet & account",tokenutility:"QRYN token information",usecases:"Use cases",about:"About Qryntex",
  userguide:"User guide",faq:"FAQs",privacy:"Privacy policy",terms:"Terms & cautions",userdashboard:"My dashboard",regulatory:"Regulatory intelligence",
  "business.work":"Work","business.trade":"Trade & procurement","business.payments":"Payments & settlement",
  "business.treasury":"Treasury","business.trust":"Trust & identity","business.credit":"Credit Lab"
};
