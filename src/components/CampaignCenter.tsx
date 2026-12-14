import { useState } from "react";
import { AlertTriangle, ArrowUpRight, BookOpen, ExternalLink, HeartHandshake, Mail, ShieldCheck, Users } from "lucide-react";
import { getFeatureLegalContext, getQryntexJurisdictionOptions } from "./RegulatoryIntelligence";

const SITE = "https://vpwriter50.github.io/Qryntex-Open-Source/";
const EMAIL = "qryntexbusiness@gmail.com";
const X = "https://x.com/QryntexHQ";
const LINKEDIN = "https://www.linkedin.com/company/qryntex";
const TELEGRAM = "https://t.me/qryntex";
const CAMPAIGN_TEXT = "I’m testing Qryntex Web3 — a Base Sepolia testnet product for onchain intelligence and real-world business workflows. Explore the pilot and share feedback. No real-money product and no promised token airdrop.";

export function TestnetCampaignBanner({onNavigate}:{onNavigate:(page:string)=>void}){
 return <section className="qx-testnet-banner" aria-label="Testnet and campaign notice">
  <div className="qx-testnet-banner-main">
   <span className="qx-testnet-kicker"><AlertTriangle size={14}/> QRYNTEX TESTNET PRODUCT · BASE SEPOLIA</span>
   <b>Qryntex is a testnet product. Supported on-chain actions run on Base Sepolia; business workspace records are local to this browser unless a connected service is explicitly identified.</b>
   <p>Use Base Sepolia test assets only. They have no monetary value and are not real payments, investments or production settlement. Local-first business workflows do not connect to real counterparties, banks, ERP, customs, shipping or production payment rails. Each feature must be assessed by its own status and network label.</p>
   <div className="qx-testnet-points"><ShieldCheck size={14}/><span>QRYN Testnet Points are intended to reflect eligible, verifiable Qryntex activity. Points issuance is not active until wallet-event verification and the campaign ledger are live. Wallet connection alone, balances, arbitrary transfers, trading volume and referrals do not earn points. No airdrop or allocation is guaranteed.</span></div>
  </div>
  <div className="qx-testnet-banner-actions">
   <button type="button" onClick={()=>onNavigate("campaign")}>Campaign guide <ArrowUpRight size={14}/></button>
   <a href={"mailto:"+EMAIL+"?subject=Qryntex%20testnet%20feedback"}>Send feedback <Mail size={14}/></a>
  </div>
 </section>;
}

const PAGE_ACTIVITY:Record<string,string>={
 business:"DealFlow, Business Passport and GrantFlow",
 settlement:"Testnet settlement and milestone escrow",
 trade:"Swaps, liquidity and wallet-signed DeFi actions",
 defi:"DeFi protocol, liquidity and lending features",
 stablecoins:"Stablecoin and payment infrastructure intelligence",
 rwa:"Real-world asset and tokenised-instrument research",
 tokenstudio:"Test-token and contract operations",
 tokenutility:"QRYN token information and proposed utility",
 tokenanalytics:"Token distribution and holder analytics",
 qrynlifecycle:"Token and contract verification",
 wallet:"Wallet connection and portfolio inspection",
 approvals:"Token allowance and approval controls",
 security:"Contract and wallet security analysis",
 testnet:"Base Sepolia testnet interactions",
 markets:"Market and asset intelligence",
 projects:"Project, issuer and fundraising research",
 capital:"Capital, investor and funding intelligence",
 opportunities:"Grants, campaigns and opportunity discovery",
 diligence:"Deal diligence and evidence review",
 engine:"Evidence, claims and intelligence graph",
 research:"Research publication and source records"
};

export function FeatureLegalNotice({page,onNavigate}:{page:string;onNavigate:(page:string)=>void}){
 const [jurisdiction,setJurisdiction]=useState(()=>{try{return localStorage.getItem("qryntex.legal-jurisdiction.v1")||"IN"}catch{return "IN"}});
 const options=getQryntexJurisdictionOptions();
 const context=getFeatureLegalContext(jurisdiction,page);
 const feature=PAGE_ACTIVITY[page];
 if(!feature||!context)return null;
 const change=(value:string)=>{setJurisdiction(value);try{localStorage.setItem("qryntex.legal-jurisdiction.v1",value)}catch{/* Current-session selection remains available. */}};
 return <section className="qx-feature-legal" aria-label="Feature regulatory checkpoint">
  <div className="qx-feature-legal-head"><span><ShieldCheck size={15}/> REGULATORY CHECKPOINT · {feature.toUpperCase()}</span><label>Review jurisdiction <select value={jurisdiction} onChange={e=>change(e.target.value)}>{options.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label></div>
  <div className="qx-feature-legal-body">
   <div><b>Potentially relevant in {context.name}</b><p>{context.activities.join(" · ")}</p></div>
   <div><b>Starting legal framework</b><p>{context.frameworks.join(" · ")}</p></div>
   <div><b>Authorities to check</b><p>{context.sources.map(x=>x.name).join(" · ")}</p></div>
  </div>
  <div className="qx-feature-legal-foot"><span>This is an issue-spotting prompt, not legal advice, permission, licence or compliance clearance. Applicability depends on the actual operator, user location, asset, counterparties and transaction flow. Testnet status does not automatically remove legal obligations.</span><button type="button" onClick={()=>onNavigate("regulatory")}>Open jurisdiction research <ArrowUpRight size={13}/></button></div>
 </section>;
}

export default function CampaignCenter(){
 const siteShare=encodeURIComponent(SITE);
 const text=encodeURIComponent(CAMPAIGN_TEXT);
 const xShare="https://twitter.com/intent/tweet?text="+text+"&url="+siteShare;
 const telegramShare="https://t.me/share/url?url="+siteShare+"&text="+text;
 const linkedinShare="https://www.linkedin.com/sharing/share-offsite/?url="+siteShare;
 return <div className="campaign-center">
  <section className="campaign-hero">
   <div><span className="campaign-eyebrow"><Users size={14}/> QRYNTEX TESTNET BUSINESS & WEB3 PILOT</span><h2>Try the testnet. Shape the product. Build with us.</h2><p>Explore Qryntex Web3’s onchain intelligence, supported Base Sepolia workflows and business workflows. Use sample data, find defects, tell us what is useful and help decide what deserves to be built next.</p>
    <div className="campaign-hero-actions"><a className="campaign-primary" href={SITE} target="_blank" rel="noreferrer">Open Qryntex pilot <ExternalLink size={14}/></a><a className="campaign-secondary" href={"mailto:"+EMAIL+"?subject=Qryntex%20pilot%20feedback"}>Give feedback <Mail size={14}/></a></div>
   </div>
   <div className="campaign-status"><span>ENVIRONMENT</span><b>BASE SEPOLIA</b><span>CAMPAIGN</span><b>TESTNET PRODUCT</b><span>POINTS</span><b>ISSUANCE NOT ACTIVE</b></div>
  </section>
  <section className="campaign-alert"><AlertTriangle size={19}/><div><b>Important: this is a testnet product, not a real financial service.</b><p>Supported blockchain interactions use Base Sepolia and valueless test assets. Business workspace records are stored locally in this browser unless a page explicitly identifies a connected backend. Do not use real funds, real customer records, confidential documents or sensitive personal data. Base Sepolia test assets have no intended monetary value.</p><p><strong>No airdrop or token reward is promised.</strong> QRYN Testnet Points are an activity record only; they are not ERC-20 QRYN tokens and may never convert to rewards. They do not constitute QRYN, token allocations, airdrop eligibility, governance rights, money or a claim on future rewards. Points issuance is not active until verified activity sources and the campaign ledger are operational. Any future token-related decision, if any, will depend on successful testnet outcomes, product and security review, legal review and a separate public announcement. The campaign may change, pause or end.</p></div>
  </section>
  <section className="campaign-section">
   <div className="campaign-section-title"><span>01 · WHAT TO TEST</span><h3>Explore the product family</h3><p>Explore connected public data, supported Base Sepolia interactions and local-first business workflows. Each module identifies its current connection and execution status.</p></div>
   <div className="campaign-product-grid">
    <article><span>FLAGSHIP BUSINESS PRODUCT</span><h4>Qryntex DealFlow</h4><p>Try counterparties, RFQs, quote comparison, purchase orders, delivery, acceptance, invoices, reconciliation and evidence history. Records are local to this browser; no real supplier, ERP, bank or carrier is connected.</p><small>PROCUREMENT → DELIVERY → INVOICE</small></article>
    <article><span>SHARED TRUST LAYER</span><h4>Qryntex Business Passport</h4><p>Create a sample business profile and record capability or evidence references. Self-declared information is not independently verified identity, KYB or accreditation.</p><small>PROFILE → EVIDENCE → REVIEW</small></article>
    <article><span>FUNDING ACCOUNTABILITY</span><h4>Qryntex GrantFlow</h4><p>Sketch a grant programme, application, budget, milestones and deliverables. Current dedicated GrantFlow automation is planned; use only clearly labelled simulations.</p><small>APPLICATION → MILESTONES → REVIEW</small></article>
    <article><span>DEFI & ONCHAIN</span><h4>Base Sepolia testnet workflows</h4><p>Explore supported wallet, allowance, swap, lending-lab and settlement workflows. Confirm chain, contract, token, recipient, amount and gas before signing.</p><small>TESTNET ONLY · WALLET CONFIRMATION</small></article>
   </div>
  </section>
  <section className="campaign-section">
   <div className="campaign-section-title"><span>02 · PARTICIPATE</span><h3>How the testnet campaign works</h3><p>We want useful product feedback and reproducible test findings—not artificial transaction volume.</p></div>
   <ol className="campaign-steps"><li><b>Open the pilot</b><span>Visit the website and read the testnet notice and feature cautions.</span></li><li><b>Choose a real workflow to test</b><span>Use the DealFlow, Passport, GrantFlow, DeFi or testnet path that matches your experience.</span></li><li><b>Use synthetic data only</b><span>Record what worked, what failed, what was confusing and what would make the workflow useful.</span></li><li><b>Send feedback or a reproducible issue</b><span>Include the page, steps, expected result and actual result. Never include secrets or private keys.</span></li><li><b>Share the pilot</b><span>Invite builders and businesses to review the website and official social channels. Referrals do not earn points.</span></li></ol>
   <div className="campaign-points"><div><span>QRYN TESTNET POINTS</span><b>Not active</b><small>No points are currently issued</small></div><div><span>ELIGIBLE ACTIVITY MODEL</span><b>Verified events</b><small>Only verified events may qualify after activation</small></div><div><span>VERIFICATION</span><b>No wallet farming</b><small>Connection, balances, arbitrary transfers, volume and referrals do not qualify</small></div></div>
   <p className="campaign-footnote">No QRYN Testnet Points are currently issued. When activated, points must be derived from eligible, deduplicated and verifiable Qryntex activity—not a manually completed checklist. Wallet connection will let Qryntex associate public activity with the connected address, but connection alone earns nothing.</p>
  </section>
  <section className="campaign-section campaign-share">
   <div className="campaign-section-title"><span>03 · HELP THE PILOT REACH PEOPLE</span><h3>Share Qryntex with builders and businesses</h3><p>Share the website and follow the official channels. Please describe it accurately as a testnet product and do not advertise token rewards or guaranteed airdrops.</p></div>
   <div className="campaign-share-actions"><a href={xShare} target="_blank" rel="noreferrer">Share on X <ArrowUpRight size={14}/></a><a href={linkedinShare} target="_blank" rel="noreferrer">Share on LinkedIn <ArrowUpRight size={14}/></a><a href={telegramShare} target="_blank" rel="noreferrer">Share on Telegram <ArrowUpRight size={14}/></a></div>
   <div className="campaign-social-links"><a href={X} target="_blank" rel="noreferrer">Follow @QryntexHQ</a><a href={LINKEDIN} target="_blank" rel="noreferrer">Qryntex on LinkedIn</a><a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram announcements</a><a href={SITE} target="_blank" rel="noreferrer">Official pilot website</a></div>
  </section>
  <section className="campaign-section campaign-support">
   <div className="campaign-section-title"><span>04 · HELP US BUILD</span><h3>Feedback, suggestions, funding and mentorship are welcome</h3><p>We welcome product testers, domain experts, business operators, developers, researchers, mentors, ecosystem partners and people interested in supporting the build.</p></div>
   <div className="campaign-support-grid">
    <a href={"mailto:"+EMAIL+"?subject=Qryntex%20feedback%20and%20suggestion"}><BookOpen size={18}/><b>Feedback & suggestions</b><span>Share product ideas, usability feedback and bugs.</span></a>
    <a href={"mailto:"+EMAIL+"?subject=Qryntex%20building%20and%20collaboration"}><Users size={18}/><b>Build with us</b><span>Contribute expertise, development, research or pilot use cases.</span></a>
    <a href={"mailto:"+EMAIL+"?subject=Qryntex%20mentorship%20and%20advisory%20support"}><HeartHandshake size={18}/><b>Mentorship & partners</b><span>Offer domain guidance, introductions or ecosystem support.</span></a>
    <a href={"mailto:"+EMAIL+"?subject=Qryntex%20funding%20and%20sponsorship"}><Mail size={18}/><b>Funding & sponsorship</b><span>Discuss grants, non-dilutive support, sponsorship or investment conversations.</span></a>
   </div>
   <p className="campaign-contact">Contact: <a href={"mailto:"+EMAIL}>{EMAIL}</a>. Qryntex is an early-stage project brand; this page does not represent an incorporated legal entity or an investment offer.</p>
  </section>
  <section className="campaign-section campaign-rules"><div><ShieldCheck size={19}/><div><h3>Safety and participation rules</h3><ul><li>Use Base Sepolia only for supported writes; Base Mainnet is read-only.</li><li>Never share seed phrases, private keys, passwords or authentication tokens.</li><li>Do not upload confidential, sensitive or personal documents to public storage or on-chain.</li><li>Do not spend real funds, pay for test assets, or make unnecessary transactions to chase points.</li><li>Testnet transactions can fail, be irreversible on that test chain, or expose public wallet activity.</li><li>All campaign information is subject to the Terms, Privacy Policy and the Regulatory Intelligence workspace for the selected jurisdiction.</li></ul></div></div></section>
 </div>;
}
