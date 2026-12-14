import { useMemo, useState } from "react";
import { Search, MessageCircleQuestion } from "lucide-react";

type FaqItem = { question: string; answer: string };
const groups: { title: string; items: FaqItem[] }[] = [
  { title: "Platform & product families", items: [
    { question: "What is Qryntex?", answer: "Qryntex is a Base-first Web3 intelligence and operating product. It combines market and protocol intelligence, wallet tools, developer and on-chain workflows with a business product family for work, trade, settlement, treasury and evidence." },
    { question: "How are Qryntex products organized?", answer: "The Business Products family groups DealFlow, Business Passport, GrantFlow, Work, Trade, Payments, Treasury, Trust and Credit Lab. The Web3 Products family groups wallet, DeFi, swaps, stablecoins, RWA, token and security tools. Shared intelligence, evidence, account and developer layers support both families." },
    { question: "Is Qryntex a read-only product?", answer: "No. Qryntex includes selected wallet-connected Base Sepolia testnet workflows and public data integrations. Actual write actions are feature-specific and require the relevant deployed contract, configuration, test assets and explicit wallet confirmation. Base Mainnet writes remain disabled." },
    { question: "Are all features fully connected?", answer: "No. Public data feeds and selected Base Sepolia workflows can be live, while some business records are local-first and some planned modules or backend services are not yet active. Each page should identify its data source, network, storage and current operational status. A feature is not live merely because it appears in the navigation." },
    { question: "What does testnet product mean?", answer: "The application is being exercised on Base Sepolia (chain ID 84532), a public test network. Test ETH and test tokens have no intended monetary value. A testnet workflow is not a production payment, investment, real-world settlement or legal/financial service." },
    { question: "Can I browse without a wallet?", answer: "Yes. Public market data, research, product information and documentation can be explored without connecting a wallet. Connect only when a wallet-dependent feature requires it." },
    { question: "Does Qryntex custody funds or keys?", answer: "No. Qryntex does not custody assets or request seed phrases or private keys. Your wallet handles signatures and transaction approvals. Inspect every message, contract, spender, recipient, amount and network before confirming." }
  ]},
  { title: "Wallets, networks & testnet activity", items: [
    { question: "Which network is used for test transactions?", answer: "Base Sepolia, chain ID 84532. Supported write workflows must check the chain and their configured contract addresses. Base Mainnet is read-only in this release." },
    { question: "Do Base Sepolia test assets have monetary value?", answer: "No. Test ETH and test ERC-20 assets are for development and testing. They have no intended redemption, sale, investment, yield or guaranteed utility. Never send real funds to a test contract." },
    { question: "Does connecting my wallet earn points?", answer: "No. Connecting a wallet identifies the public address for wallet-dependent features; it does not itself earn QRYN Testnet Points. Wallet balances, arbitrary transactions, transfer volume, trading volume and referrals are not point-earning actions." },
    { question: "Can Qryntex show my wallet activity?", answer: "The dashboard reads native ETH balances and account transaction counts (nonces) from public Base RPC endpoints, and automatically displays recent Base Sepolia transactions and ERC-20 transfers from Blockscout when a connected wallet is on chain ID 84532. The Activity page provides paginated explorer history. This is observed public activity, not a QRYN points score; Qryntex-specific event indexing and points attribution are not active yet." },
    { question: "What wallet activity may qualify for points later?", answer: "Only eligible Qryntex product activity that can be verified—such as a successful, confirmed interaction with an allowlisted Qryntex testnet contract or a validated workflow event—may qualify under published campaign rules. Failed transactions, duplicate events, wallet connection, arbitrary transfers, balances and volume should not qualify." },
    { question: "Can I swap, lend, borrow, stake or bridge?", answer: "Only the specific testnet workflows that are implemented and configured may be used. Swap and lending labs depend on supported test assets, contracts, liquidity and network availability. Qryntex does not provide a mainnet swap, lending, staking, bridge or real-money service." }
  ]},
  { title: "QRYN token & QRYN Testnet Points", items: [
    { question: "What is QRYN?", answer: "QRYN is the name and symbol of the Qryntex test-token code profile for Base Sepolia. The code specifies 18 decimals, an initial test supply of 1,000,000 and a maximum test cap of 10,000,000. No deployed token address or confirmed on-chain supply is currently established." },
    { question: "What are QRYN Testnet Points?", answer: "QRYN Testnet Points are intended to be a campaign activity score for eligible Qryntex testnet use. They are separate from the ERC-20 QRYN test token. Points issuance is not active until wallet-event verification and the campaign ledger are operational." },
    { question: "Are QRYN Testnet Points QRYN tokens?", answer: "No. Points are not ERC-20 QRYN, token allocations, money, transferable assets, governance rights or a claim on future rewards; they may never convert to rewards. No conversion rate or points-to-token entitlement exists." },
    { question: "Is an airdrop or token allocation guaranteed?", answer: "No. No airdrop, allocation, governance right or reward is guaranteed. Any future token-related decision, if any, depends on successful testnet outcomes, product and security review, legal review and a separate public announcement. The campaign may change, pause or end." },
    { question: "Can I buy QRYN or earn yield?", answer: "No sale, presale, listing, staking APR, dividend, revenue share, buyback, redemption right or investment opportunity is offered or promised. The current QRYN profile is testnet-only and has no intended monetary value." },
    { question: "Where will my points be stored?", answer: "A server-verified points ledger is not active. Existing browser-local checklist records are not QRYN Testnet Points and do not count as verified campaign activity. Do not treat local records as a reward balance." },
    { question: "How will points be protected against farming?", answer: "The intended design uses allowlisted event sources, successful transaction receipts, unique transaction/log identifiers, wallet attribution, deduplication, rate limits and published scoring rules. Wallet connection, balance, volume and referrals are excluded. No anti-sybil or server-side points system is claimed as live today." }
  ]},
  { title: "Business products & real-world workflows", items: [
    { question: "What does the Business Products family do?", answer: "It groups local-first business workflows for work items, counterparties, RFQs, supplier quotes, purchase orders, delivery milestones, invoices, expenses, treasury context, trust evidence and credit scenarios. These records help test product operations but are not connected to real counterparties or production systems." },
    { question: "Is DealFlow connected to real suppliers, banks or logistics providers?", answer: "No. Current DealFlow records are stored in this browser. There is no live supplier network, ERP, bank feed, customs filing, carrier tracking, fiat payment rail or production accounting integration." },
    { question: "Does Business Passport verify a company?", answer: "No. It organizes self-declared profiles and evidence references. It does not perform KYB, identity verification, beneficial-ownership checks, sanctions screening, accreditation or independent credential verification." },
    { question: "Is GrantFlow distributing real grants?", answer: "No. GrantFlow is a product direction for grant applications, budgets, milestones, evidence and review. A simulated or locally recorded grant status is not an award, funding commitment or payment." },
    { question: "Are invoices, purchase orders and delivery records legally binding?", answer: "No. Browser-local records are not signed legal contracts, tax or customs filings, audited accounting records or verified shipment records. Do not enter confidential or sensitive business information." },
    { question: "Does QRYN settle real business payments?", answer: "No. Where deployed and verified, the QRYN test token may be used to exercise a Base Sepolia test escrow flow. It cannot settle real invoices or transfer monetary value. Any production payment capability would require separate product, security, legal and operational approval." },
    { question: "Does Credit Lab provide loans or credit scores?", answer: "No. It is a scenario calculator for illustrative repayment and collateral arithmetic. It does not underwrite borrowers, determine creditworthiness, offer a loan or arrange financing." }
  ]},
  { title: "Data, security, administration & support", items: [
    { question: "Where does Qryntex data come from?", answer: "Public APIs, RPC endpoints, block explorers, protocol sources and curated primary links. Coverage, freshness, units, methodology and availability vary. Check the source and timestamp before relying on a data point." },
    { question: "Are security indicators audits?", answer: "No. Automated indicators, bytecode checks and source metadata are preliminary research signals. They are not independent smart-contract audits, formal verification or guarantees against loss." },
    { question: "Why are regulatory notices shown only on some pages?", answer: "Jurisdictional issue-spotting is shown where business operations, settlement, capital activity or regulatory research make it relevant. It is not a legal opinion, licence, compliance certification or regulator approval. Testnet status does not automatically remove legal obligations." },
    { question: "What can the Admin console do?", answer: "After the existing Worker and D1 backend is verified, provisioned and deployed, the owner console is designed to manage feature availability and operational status. It cannot authorize mainnet writes or bypass security and legal release gates." },
    { question: "Is Qryntex an incorporated company?", answer: "Qryntex is an early-stage project and product brand. This public profile does not establish an incorporated legal entity, registered office or company number." },
    { question: "How do I contact Qryntex?", answer: "Email qryntexbusiness@gmail.com. Never include passwords, seed phrases, private keys, API tokens or authentication secrets." }
  ]}
];

export default function Faq() {
  const [query, setQuery] = useState("");
  const visibleGroups = useMemo(() => groups.map(group => ({
    ...group,
    items: group.items.filter(item => (item.question + " " + item.answer + " " + group.title).toLowerCase().includes(query.toLowerCase()))
  })).filter(group => group.items.length > 0), [query]);
  const totalQuestions = groups.reduce((sum, group) => sum + group.items.length, 0);
  return <div className="guide-stack">
    <section className="guide-hero">
      <div><span className="overline">QRYNTEX · HELP CENTRE</span><h2>Frequently asked questions.</h2><p>Product families, wallet activity, Base Sepolia, QRYN Testnet Points, business workflows, data, security and current operating status.</p></div>
      <div className="guide-status"><span>QUESTIONS</span><b>{totalQuestions}</b><span>ENVIRONMENT</span><b>TESTNET</b></div>
    </section>
    <section className="panel">
      <div className="faq-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search all Qryntex questions…" aria-label="Search frequently asked questions"/></div>
      {visibleGroups.map(group => <section className="faq-category" key={group.title}>
        <div className="faq-category-heading"><h3>{group.title}</h3><span>{group.items.length} topics</span></div>
        <div className="faq-list">{group.items.map(item => <details key={item.question}><summary>{item.question}<MessageCircleQuestion size={16}/></summary><p>{item.answer}</p></details>)}</div>
      </section>)}
      {!visibleGroups.length && <p className="empty-state">No matching question. Try another search.</p>}
    </section>
  </div>;
}