import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, CircleAlert, ExternalLink, FileText, LockKeyhole, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import { createPublicClient, createWalletClient, custom, defineChain, formatUnits, getAddress, isAddress, keccak256, parseAbi, parseUnits, toBytes, http, type Address, type Hash } from "viem";
import { connectBaseSepoliaWallet, getEvmProvider, getWalletConnection, type WalletState } from "../lib/evidenceAnchor";
import SharedWorkspaceRegister from "./SharedWorkspaceRegister";
import { appendWorkspaceReference } from "../domain/workspaceEvidence";

const CHAIN=defineChain({id:84532,name:"Base Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://sepolia.base.org"]}},blockExplorers:{default:{name:"Base Sepolia Explorer",url:"https://sepolia-explorer.base.org"}},testnet:true});
const ESCROW_ABI=parseAbi(["function paymentToken() view returns (address)","function escrows(bytes32) view returns (address buyer,address seller,uint256 amount,uint8 status,bytes32 termsHash,uint64 createdAt)","function createEscrow(bytes32 orderId,address seller,uint256 amount,bytes32 termsHash)","function release(bytes32 orderId)","function refund(bytes32 orderId)"]);
const TOKEN_ABI=parseAbi(["function approve(address spender,uint256 amount) returns (bool)","function allowance(address owner,address spender) view returns (uint256)","function balanceOf(address owner) view returns (uint256)","function decimals() view returns (uint8)","function symbol() view returns (string)"]);
type RecordState={buyer:Address;seller:Address;amount:bigint;status:number;termsHash:Hash;createdAt:bigint};
type Activity={hash:Hash;action:string;orderId:Hash;state:"pending"|"confirmed"};
const publicClient=createPublicClient({chain:CHAIN,transport:http("https://sepolia.base.org")});
const orderHash=(value:string)=>keccak256(toBytes(value.trim()));
const short=(value:string)=>value.length>15?value.slice(0,8)+"…"+value.slice(-6):value;
const statusName=(value:number)=>["NOT FOUND","OPEN","RELEASED","REFUNDED"][value]??"UNKNOWN";
const explorer="https://sepolia-explorer.base.org";
function walletClient(wallet:WalletState){return createWalletClient({account:getAddress(wallet.address),chain:CHAIN,transport:custom(getEvmProvider() as never)});}
async function assertActiveWallet(wallet:WalletState){const provider=getEvmProvider();const chainHex=await provider.request({method:"eth_chainId"}) as string;const chainId=Number.parseInt(chainHex,16);if(chainId!==84532)throw new Error("Wrong network. Switch back to Base Sepolia (84532); no transaction was sent.");const accounts=await provider.request({method:"eth_accounts"}) as string[];if(!accounts?.[0]||accounts[0].toLowerCase()!==wallet.address.toLowerCase())throw new Error("The active wallet account changed. Reconnect before signing.");}

export default function SettlementHub(){
 const [wallet,setWallet]=useState<WalletState|null>(null),[escrowAddress,setEscrowAddress]=useState(""),[tokenAddress,setTokenAddress]=useState("");
 const [orderReference,setOrderReference]=useState(()=>{try{return localStorage.getItem("qryntex.settlement.order-reference")||"QRYN-ORDER-001"}catch{return "QRYN-ORDER-001"}}),[seller,setSeller]=useState(""),[amount,setAmount]=useState("10"),[terms,setTerms]=useState("Milestone 1: delivery accepted by buyer");
 const [lookupId,setLookupId]=useState(""),[record,setRecord]=useState<RecordState|null>(null),[tokenSymbol,setTokenSymbol]=useState("TEST"),[decimals,setDecimals]=useState(6),[balance,setBalance]=useState<bigint|null>(null),[allowance,setAllowance]=useState<bigint|null>(null);
 const [activity,setActivity]=useState<Activity[]>([]),[verified,setVerified]=useState(false),[busy,setBusy]=useState(""),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const ready=useMemo(()=>Boolean(verified&&wallet?.chainId===84532&&isAddress(escrowAddress)&&isAddress(tokenAddress)),[wallet,escrowAddress,tokenAddress]);
 const preflightAmount=useMemo(()=>{try{const value=parseUnits(amount,decimals);return value>0n?value:null}catch{return null}},[amount,decimals]);
 const preflightChecks=[
  {label:"Wallet connected",ok:Boolean(wallet),detail:wallet?short(wallet.address):"Connect a wallet before a testnet write."},
  {label:"Base Sepolia selected",ok:wallet?.chainId===84532,detail:wallet?.chainId===84532?"Chain ID 84532":wallet?"Switch networks in your wallet.":"Network is not available until a wallet is connected."},
  {label:"Escrow and token contracts verified",ok:verified,detail:verified?"Bytecode and escrow payment-token configuration match.":"Enter both deployed Base Sepolia contract addresses and run verification."},
  {label:"Seller address valid",ok:isAddress(seller),detail:isAddress(seller)?"Address format accepted; identity is not verified.":"Enter the seller's exact wallet address."},
  {label:"Positive milestone amount",ok:preflightAmount!==null,detail:preflightAmount!==null?"Amount parses using the token's on-chain decimals.":"Enter a valid positive token amount."},
  {label:"Sufficient test-token balance",ok:preflightAmount!==null&&balance!==null&&balance>=preflightAmount,detail:balance===null?"Verify contracts to read the connected wallet balance.":preflightAmount===null?"Enter a valid amount first.":balance>=preflightAmount?"Current balance covers this amount.":"Balance is below the entered amount."},
  {label:"Exact escrow allowance",ok:preflightAmount!==null&&allowance!==null&&allowance>=preflightAmount,detail:allowance===null?"Verify contracts to read allowance; approval is a separate wallet transaction.":preflightAmount===null?"Enter a valid amount first.":allowance>=preflightAmount?"Current allowance covers this amount.":"Approve only the exact amount after reviewing the spender in your wallet."}
 ];

 const refreshWallet=useCallback(async()=>{try{setWallet(await getWalletConnection())}catch{setWallet(null)}},[]);
 useEffect(()=>{void refreshWallet()},[refreshWallet]);
 const connect=async()=>{setBusy("connect");setError("");setNotice("");try{const current=await connectBaseSepoliaWallet();setWallet(current);setNotice("Wallet connected on Base Sepolia. No transaction has been sent.")}catch(e){setError(e instanceof Error?e.message:"Wallet connection failed.")}finally{setBusy("")}};
 const verify=async()=>{
  setBusy("verify");setError("");setNotice("");
  try{
   if(!wallet||wallet.chainId!==84532)throw new Error("Connect a wallet on Base Sepolia first.");
   if(!isAddress(escrowAddress)||!isAddress(tokenAddress))throw new Error("Enter both deployed Base Sepolia contract addresses.");
   const escrow=getAddress(escrowAddress),token=getAddress(tokenAddress);
   const [escrowCode,tokenCode,configured,symbol,tokenDecimals,tokenBalance,currentAllowance]=await Promise.all([
    publicClient.getBytecode({address:escrow}),publicClient.getBytecode({address:token}),
    publicClient.readContract({address:escrow,abi:ESCROW_ABI,functionName:"paymentToken"}),
    publicClient.readContract({address:token,abi:TOKEN_ABI,functionName:"symbol"}),
    publicClient.readContract({address:token,abi:TOKEN_ABI,functionName:"decimals"}),
    publicClient.readContract({address:token,abi:TOKEN_ABI,functionName:"balanceOf",args:[getAddress(wallet.address)]}),
    publicClient.readContract({address:token,abi:TOKEN_ABI,functionName:"allowance",args:[getAddress(wallet.address),escrow]})
   ]);
   if(!escrowCode||escrowCode==="0x"||!tokenCode||tokenCode==="0x")throw new Error("No contract bytecode found at one or both addresses on Base Sepolia.");
   if(getAddress(configured)!==token)throw new Error("Escrow immutable payment token does not match the entered token address.");
   setTokenSymbol(symbol);setDecimals(Number(tokenDecimals));setBalance(tokenBalance);setAllowance(currentAllowance);setVerified(true);
   setNotice("Both contracts verified on Base Sepolia. Token configuration matches the escrow.");
  }catch(e){setError(e instanceof Error?e.message:"Contract verification failed.");setBalance(null);setAllowance(null);setVerified(false)}finally{setBusy("")}
 };
 const approve=async()=>{
  setBusy("approve");setError("");setNotice("");
  try{
   if(!ready||!wallet)throw new Error("Connect to Base Sepolia and verify both contract addresses first.");
   const value=parseUnits(amount,decimals);if(value<=0n)throw new Error("Enter a positive milestone amount.");
   await assertActiveWallet(wallet);
   const hash=await walletClient(wallet).writeContract({address:getAddress(tokenAddress),abi:TOKEN_ABI,functionName:"approve",args:[getAddress(escrowAddress),value]});
   await publicClient.waitForTransactionReceipt({hash});
   appendWorkspaceReference({title:"Test-token approval · "+orderReference,reference:hash,sourceDivision:"payments",relatedDivision:"identity",recordType:"Transaction hash",sourceLabel:"Base Sepolia receipt",evidenceUrl:"https://sepolia-explorer.base.org/tx/"+hash,scope:"base-sepolia",reviewState:"unreviewed",note:"Wallet-confirmed token approval transaction. Verify token, escrow spender and exact allowance independently; test assets have no monetary value."});
   setActivity(items=>[{hash,action:"TOKEN APPROVAL",orderId:orderHash(orderReference),state:"confirmed" as const},...items].slice(0,10));
   setNotice("Exact token allowance confirmed on Base Sepolia.");
   const current=await publicClient.readContract({address:getAddress(tokenAddress),abi:TOKEN_ABI,functionName:"allowance",args:[getAddress(wallet.address),getAddress(escrowAddress)]});setAllowance(current);
  }catch(e){setError(e instanceof Error?e.message:"Token approval failed or was rejected.")}finally{setBusy("")}
 };
 const lookup=async(reference=lookupId,feedback=true)=>{
  if(!isAddress(escrowAddress)||!reference.trim()){if(feedback)setError("Enter a deployed escrow address and an order reference.");return}
  if(feedback){setBusy("lookup");setError("");setNotice("")}
  try{
   const result=await publicClient.readContract({address:getAddress(escrowAddress),abi:ESCROW_ABI,functionName:"escrows",args:[orderHash(reference)]});
   const next:RecordState={buyer:result[0],seller:result[1],amount:result[2],status:Number(result[3]),termsHash:result[4],createdAt:result[5]};
   if(next.status===0)throw new Error("No escrow record exists for this order reference on Base Sepolia.");
   setRecord(next);setLookupId(reference);if(feedback)setNotice("Escrow state read directly from Base Sepolia.");
  }catch(e){setRecord(null);if(feedback)setError(e instanceof Error?e.message:"Escrow lookup failed.")}finally{if(feedback)setBusy("")}
 };
 const create=async(event:React.FormEvent)=>{
  event.preventDefault();setBusy("create");setError("");setNotice("");
  try{
   if(!ready||!wallet)throw new Error("Connect to Base Sepolia and verify both contract addresses first.");
   if(!isAddress(seller))throw new Error("Enter a valid seller wallet address.");
   if(!orderReference.trim()||!terms.trim())throw new Error("Order reference and milestone terms are required.");
   const value=parseUnits(amount,decimals);if(value<=0n)throw new Error("Enter a positive milestone amount.");
   const id=orderHash(orderReference);
   const current=await publicClient.readContract({address:getAddress(tokenAddress),abi:TOKEN_ABI,functionName:"allowance",args:[getAddress(wallet.address),getAddress(escrowAddress)]});
   if(current<value)throw new Error("Insufficient allowance. Approve the exact milestone amount first.");
   await assertActiveWallet(wallet);
   const hash=await walletClient(wallet).writeContract({address:getAddress(escrowAddress),abi:ESCROW_ABI,functionName:"createEscrow",args:[id,getAddress(seller),value,orderHash(terms)]});
   setActivity(items=>[{hash,action:"CREATE ESCROW",orderId:id,state:"pending" as const},...items].slice(0,10));
   await publicClient.waitForTransactionReceipt({hash});
   appendWorkspaceReference({title:"Testnet escrow created · "+orderReference,reference:hash,sourceDivision:"payments",relatedDivision:"business",recordType:"Transaction hash",sourceLabel:"Base Sepolia receipt",evidenceUrl:"https://sepolia-explorer.base.org/tx/"+hash,scope:"base-sepolia",reviewState:"unreviewed",note:"Wallet-confirmed Base Sepolia escrow creation. The transaction receipt is evidence of execution, not proof of delivery, counterparty identity or legal settlement."});
   setActivity(items=>items.map(item=>item.hash===hash?{...item,state:"confirmed" as const}:item));
   setLookupId(orderReference);await lookup(orderReference,false);
   setNotice("Milestone funds locked in the Base Sepolia escrow contract.");
   const [nextBalance,nextAllowance]=await Promise.all([
    publicClient.readContract({address:getAddress(tokenAddress),abi:TOKEN_ABI,functionName:"balanceOf",args:[getAddress(wallet.address)]}),
    publicClient.readContract({address:getAddress(tokenAddress),abi:TOKEN_ABI,functionName:"allowance",args:[getAddress(wallet.address),getAddress(escrowAddress)]})
   ]);setBalance(nextBalance);setAllowance(nextAllowance);
  }catch(e){setError(e instanceof Error?e.message:"Escrow creation failed or was rejected.")}finally{setBusy("")}
 };
 const settle=async(action:"release"|"refund")=>{
  setBusy(action);setError("");setNotice("");
  try{
   if(!wallet||wallet.chainId!==84532||!isAddress(escrowAddress)||!lookupId.trim())throw new Error("Connect to Base Sepolia and load an escrow first.");
   if(!record||record.status!==1)throw new Error("Only an open escrow can be settled.");
   if(record.buyer.toLowerCase()!==wallet.address.toLowerCase())throw new Error("Only the recorded buyer can release or refund this escrow.");
   const id=orderHash(lookupId);
   await assertActiveWallet(wallet);
   const hash=await walletClient(wallet).writeContract({address:getAddress(escrowAddress),abi:ESCROW_ABI,functionName:action,args:[id]});
   setActivity(items=>[{hash,action:action.toUpperCase(),orderId:id,state:"pending" as const},...items].slice(0,10));
   await publicClient.waitForTransactionReceipt({hash});
   appendWorkspaceReference({title:"Testnet escrow "+action+" · "+lookupId,reference:hash,sourceDivision:"payments",relatedDivision:"business",recordType:"Transaction hash",sourceLabel:"Base Sepolia receipt",evidenceUrl:"https://sepolia-explorer.base.org/tx/"+hash,scope:"base-sepolia",reviewState:"unreviewed",note:"Wallet-confirmed Base Sepolia "+action+" transaction. Confirm the final contract state and counterparties independently; test assets have no monetary value."});
   setActivity(items=>items.map(item=>item.hash===hash?{...item,state:"confirmed" as const}:item));
   await lookup(lookupId,false);setNotice(action==="release"?"Milestone released to the seller on Base Sepolia.":"Open milestone refunded to the buyer on Base Sepolia.");
  }catch(e){setError(e instanceof Error?e.message:"Escrow settlement failed or was rejected.")}finally{setBusy("")}
 };
 const display=(value:bigint)=>formatUnits(value,decimals);
 return <>
  <section className="settlement-hero"><div><span className="overline">QRYNTEX · PROGRAMMABLE FINANCE</span><h2>Settlement infrastructure</h2><p>Business orders, milestone escrow and token settlement — connected to Base Sepolia for controlled product validation.</p><div className="settlement-pills"><span><LockKeyhole size={13}/> Non-custodial</span><span>BASE SEPOLIA · 84532</span><span>TEST ASSETS ONLY</span></div></div><div className="settlement-orbit"><div/><div/><b>Q</b></div></section>
  <section className="panel"><div className="panel-head"><div><h2><Wallet size={17}/> Testnet wallet</h2><p>Uses the existing Qryntex wallet connection. No recovery phrases or private keys are requested.</p></div><button type="button" onClick={()=>void connect()} disabled={Boolean(busy)}>{busy==="connect"?"Connecting…":wallet?"Reconnect wallet":"Connect wallet"}</button></div>
   <div className="detail-list"><div><span>Network</span><b>{wallet?.chainId===84532?"Base Sepolia · 84532":wallet?"Wrong network · "+wallet.chainId:"Not connected"}</b></div><div><span>Wallet</span><b className="mono">{wallet?.address??"—"}</b></div><div><span>Payment token</span><b>{tokenSymbol} · {decimals} decimals</b></div><div><span>Test-token balance</span><b>{balance===null?"Verify contracts to read":display(balance)+" "+tokenSymbol}</b></div><div><span>Escrow allowance</span><b>{allowance===null?"Not checked":display(allowance)+" "+tokenSymbol}</b></div></div>
   <div className="settlement-address-grid"><label>Escrow contract address<input value={escrowAddress} onChange={e=>{setEscrowAddress(e.target.value);setVerified(false);setRecord(null)}} placeholder="Deployed Base Sepolia escrow address" spellCheck={false}/></label><label>Test payment token address<input value={tokenAddress} onChange={e=>{setTokenAddress(e.target.value);setVerified(false);setRecord(null)}} placeholder="Base Sepolia test ERC-20 address" spellCheck={false}/></label></div>
   <div className="settlement-actions"><button type="button" onClick={()=>void verify()} disabled={Boolean(busy)||!wallet}>{busy==="verify"?"Verifying…":"Verify contracts & balance"}</button><a href="https://portal.cdp.coinbase.com/products/faucet" target="_blank" rel="noreferrer">Get test ETH <ExternalLink size={13}/></a><a href="https://faucet.circle.com/" target="_blank" rel="noreferrer">Get test USDC <ExternalLink size={13}/></a></div>
   {error&&<div className="callout warning"><CircleAlert size={16}/><div><b>Action needs attention</b><span>{error}</span></div></div>}{notice&&<div className="safety-strip"><CheckCircle2 size={15}/>{notice}</div>}
  </section>
  <section className="panel settlement-preflight" aria-labelledby="settlement-preflight-title"><div className="panel-head"><div><span className="overline">TRANSACTION SAFETY · PRE-FLIGHT</span><h2 id="settlement-preflight-title">Before you create an escrow</h2><p>Review these conditions before requesting a wallet transaction. Contract checks and on-chain state remain authoritative.</p></div><ShieldCheck size={19}/></div><div className="settlement-preflight-grid">{preflightChecks.map(item=><article key={item.label} data-state={item.ok?"ready":"pending"}><span className="settlement-preflight-indicator">{item.ok?"✓":"○"}</span><div><b>{item.label}</b><small>{item.detail}</small></div></article>)}</div><p className="table-note">This checklist is a user-interface aid, not a security audit. The create action re-reads allowance and the contract enforces its own rules. Never use real funds.</p></section>
  <section className="panel"><div className="panel-head"><div><h2><FileText size={17}/> Create business milestone</h2><p>Each funded milestone is an independent escrow record. Approve the exact test-token amount first.</p></div><LockKeyhole size={18}/></div>
   <form className="settlement-form" onSubmit={create}><label>Order / milestone reference<input value={orderReference} onChange={e=>setOrderReference(e.target.value)} placeholder="ORDER-2026-001-M1" required/></label><label>Seller wallet address<input value={seller} onChange={e=>setSeller(e.target.value)} placeholder="0x…" spellCheck={false} required/></label><label>Milestone amount ({tokenSymbol})<input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal" required/></label><label className="settlement-wide">Milestone terms / acceptance summary<textarea value={terms} onChange={e=>setTerms(e.target.value)} rows={3} required/></label><div className="settlement-form-foot"><span>Order reference and terms are hashed before being written. Never put personal or confidential details on-chain.</span><button type="button" className="secondary-button" onClick={()=>void approve()} disabled={!ready||Boolean(busy)}>{busy==="approve"?"Approving…":"Approve exact amount"}</button><button type="submit" disabled={!ready||Boolean(busy)}>{busy==="create"?"Creating…":"Lock milestone funds"}</button></div></form>
   <div className="safety-strip"><ShieldCheck size={15}/> The connected wallet signs each approval and escrow transaction separately. Qryntex never holds funds.</div>
  </section>
  <section className="panel"><div className="panel-head"><div><h2><RefreshCw size={17}/> Inspect and settle milestone</h2><p>Read contract state by the original order reference, then release or refund only while open.</p></div><ArrowDownLeft size={18}/></div>
   <div className="settlement-lookup"><input value={lookupId} onChange={e=>setLookupId(e.target.value)} placeholder="Original order / milestone reference"/><button type="button" onClick={()=>void lookup()} disabled={Boolean(busy)||!isAddress(escrowAddress)}>Look up on-chain record</button></div>
   {record&&<div className="settlement-record"><div className="settlement-record-head"><b>{short(lookupId)}</b><span className={"source-status "+(record.status===1?"pending":"live")}><i/>{statusName(record.status)}</span></div><div className="detail-list"><div><span>Buyer</span><b className="mono">{short(record.buyer)}</b></div><div><span>Seller</span><b className="mono">{short(record.seller)}</b></div><div><span>Locked amount</span><b>{display(record.amount)} {tokenSymbol}</b></div><div><span>Terms hash</span><b className="mono">{short(record.termsHash)}</b></div><div><span>Created</span><b>{new Date(Number(record.createdAt)*1000).toLocaleString()}</b></div></div>{record.status===1&&<div className="settlement-actions"><button type="button" onClick={()=>void settle("release")} disabled={Boolean(busy)||record.buyer.toLowerCase()!==wallet?.address.toLowerCase()}>{busy==="release"?"Releasing…":"Approve & release to seller"}</button><button type="button" className="secondary-button" onClick={()=>void settle("refund")} disabled={Boolean(busy)||record.buyer.toLowerCase()!==wallet?.address.toLowerCase()}>{busy==="refund"?"Refunding…":"Refund buyer"}</button></div>}</div>}
  </section>
  <section className="panel"><div className="panel-head"><div><h2>Recent testnet activity</h2><p>Transactions submitted in this browser session. Contract state remains authoritative.</p></div><ArrowUpRight size={18}/></div>
   {activity.length===0?<p className="empty-state">No settlement transactions submitted in this session.</p>:<div className="settlement-activity">{activity.map(item=><div key={item.hash}><div><b>{item.action}</b><small className="mono">{short(item.orderId)}</small></div><span className={"source-status "+(item.state==="confirmed"?"live":"pending")}><i/>{item.state.toUpperCase()}</span><a href={explorer+"/tx/"+item.hash} target="_blank" rel="noreferrer">{short(item.hash)} <ExternalLink size={12}/></a></div>)}</div>}
  </section>
  <div className="callout warning"><ShieldCheck size={18}/><div><b>Testnet prototype — not a production payment service</b><span>Use only faucet-funded test assets. This escrow has no dispute arbitration, timeout refund, delivery verification, identity checks or independent audit. Never use real funds. Mainnet writes remain disabled.</span></div></div>
  <SharedWorkspaceRegister sourceDivision="payments"/>
 </>;
}
