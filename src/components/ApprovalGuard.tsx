import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, ExternalLink, LockKeyhole, Search, ShieldCheck, Wallet } from "lucide-react";
import { getEvmProvider, getWalletConnection, isEvmAddress, onWalletChange, type WalletState } from "../lib/evidenceAnchor";
import SharedWorkspaceRegister from "./SharedWorkspaceRegister";
import { appendWorkspaceReference } from "../domain/workspaceEvidence";

type Eip1193 = { request(args:{method:string;params?:unknown[]|object}):Promise<unknown> };
type Snapshot = { token:string; spender:string; wallet:string; chainId:number; name:string; symbol:string; decimals:number; allowance:bigint; checkedAt:string };
type TxState = { hash:string; state:"submitted"|"confirmed"|"failed"; message:string };
const selectors={name:"06fdde03",symbol:"95d89b41",decimals:"313ce567",allowance:"dd62ed3e",approve:"095ea7b3"};
const word=(value:string)=>value.replace(/^0x/,"").toLowerCase().padStart(64,"0");
const decodeUint=(value:unknown)=>BigInt(String(value));
function decodeText(hex:string){
 const h=hex.replace(/^0x/,"");
 if(h.length===64)return (h.match(/../g)??[]).map(x=>String.fromCharCode(parseInt(x,16))).join("").replace(/\0+$/g,"");
 const offset=Number(BigInt("0x"+h.slice(0,64)))*2;
 const length=Number(BigInt("0x"+h.slice(offset,offset+64)));
 const bytes=h.slice(offset+64,offset+64+length*2).match(/../g)??[];
 return new TextDecoder().decode(new Uint8Array(bytes.map(x=>parseInt(x,16))));
}
function formatUnits(value:bigint,decimals:number){
 const base=10n**BigInt(decimals),whole=value/base;
 const fraction=(value%base).toString().padStart(decimals,"0").replace(/0+$/,"");
 return whole.toString()+(fraction?"."+fraction:"");
}
function rpcAddress(value:string){if(!isEvmAddress(value))throw new Error("Enter a valid 0x address.");return value.toLowerCase();}
function explorer(chainId:number,token:string,wallet:string){return (chainId===84532?"https://sepolia-explorer.base.org":"https://basescan.org")+"/token/"+token+"?a="+wallet;}
export default function ApprovalGuard(){
 const [wallet,setWallet]=useState<WalletState|null>(null);
 const [token,setToken]=useState("");
 const [spender,setSpender]=useState("");
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [tx,setTx]=useState<TxState|null>(null);
 const [updated,setUpdated]=useState<string|null>(null);
 const chainName=wallet?.chainId===8453?"Base Mainnet":wallet?.chainId===84532?"Base Sepolia":wallet?"Unsupported network":"Not connected";
 const preflightChecks=[
  {label:"Wallet connected",ok:Boolean(wallet),detail:wallet?wallet.address:"Connect a wallet to inspect an allowance."},
  {label:"Supported Base network",ok:wallet?.chainId===8453||wallet?.chainId===84532,detail:wallet?.chainId===8453?"Base Mainnet · reads only":wallet?.chainId===84532?"Base Sepolia · testnet writes only":"Select Base Mainnet or Base Sepolia."},
  {label:"Token and spender addresses",ok:isEvmAddress(token)&&isEvmAddress(spender),detail:"Both addresses must be valid EVM addresses; address format does not prove contract identity."},
  {label:"Fresh allowance read",ok:Boolean(snapshot),detail:snapshot?new Date(snapshot.checkedAt).toLocaleString():"Run Read allowance to query this exact wallet/token/spender pair."},
  {label:"Revocation transaction eligible",ok:Boolean(wallet?.chainId===84532&&snapshot&&snapshot.allowance>0n),detail:wallet?.chainId===84532?"A non-zero Base Sepolia allowance can be revoked after review.":wallet?.chainId===8453?"Base Mainnet revocation is disabled; this screen remains read-only.":"Revocation requires Base Sepolia and a fresh non-zero allowance read."}
 ];

 const refreshWallet=useCallback(async()=>{try{setWallet(await getWalletConnection())}catch{setWallet(null)}},[]);
 useEffect(()=>{let active=true;void getWalletConnection().then(w=>{if(active)setWallet(w)}).catch(()=>{if(active)setWallet(null)});let stop=()=>{};try{stop=onWalletChange(()=>{void getWalletConnection().then(w=>{if(active){setWallet(w);setSnapshot(null);setTx(null)}}).catch(()=>{if(active){setWallet(null);setSnapshot(null)}})})}catch{/* Wallet is optional until the user connects. */}return()=>{active=false;stop()}},[]);
 const connect=async()=>{setBusy(true);setError("");setNotice("");try{const p=getEvmProvider() as unknown as Eip1193;await p.request({method:"eth_requestAccounts"});await refreshWallet();setNotice("Wallet connected. No message signature or transaction was requested.")}catch(e){setError(e instanceof Error?e.message:"Wallet connection failed.")}finally{setBusy(false)}};
 const inspect=async()=>{
  setBusy(true);setError("");setNotice("");setTx(null);setSnapshot(null);
  try{
   const t=rpcAddress(token),s=rpcAddress(spender),w=await getWalletConnection();
   if(!w)throw new Error("Connect a wallet before inspecting its allowance.");
   if(w.chainId!==8453&&w.chainId!==84532)throw new Error("Switch your wallet to Base Mainnet (8453) or Base Sepolia (84532).");
   const p=getEvmProvider() as unknown as Eip1193;
   const code=await p.request({method:"eth_getCode",params:[t,"latest"]}) as string;
   if(!code||code==="0x")throw new Error("No contract bytecode was found at the token address on the selected Base network.");
   const call=async(data:string)=>p.request({method:"eth_call",params:[{to:t,data},"latest"]}) as Promise<string>;
   const [nameHex,symbolHex,decimalsHex,allowanceHex]=await Promise.all([
    call("0x"+selectors.name),call("0x"+selectors.symbol),call("0x"+selectors.decimals),
    call("0x"+selectors.allowance+word(w.address)+word(s))
   ]);
   const decimals=Number(decodeUint(decimalsHex));
   if(!Number.isInteger(decimals)||decimals<0||decimals>36)throw new Error("Token decimals are outside the supported display range.");
   const result:Snapshot={token:t,spender:s,wallet:w.address,chainId:w.chainId,name:decodeText(nameHex),symbol:decodeText(symbolHex),decimals,allowance:decodeUint(allowanceHex),checkedAt:new Date().toISOString()};
   setSnapshot(result);setUpdated(result.checkedAt);setNotice("Allowance read directly from the connected Base network using eth_call. No transaction was sent.");
  }catch(e){setError(e instanceof Error?e.message:"Could not inspect this allowance.")}finally{setBusy(false)}
 };
 const unlimited=useMemo(()=>snapshot?snapshot.allowance>=(2n**255n):false,[snapshot]);
 const revoke=async()=>{
  if(!snapshot)return;
  if(snapshot.chainId!==84532){setError("Mainnet writes are disabled. Switch to Base Sepolia to test the revoke workflow.");return}
  if(!window.confirm("Review carefully: this submits approve(spender, 0) for the displayed token and spender on Base Sepolia. Continue to your wallet for final review?"))return;
  setBusy(true);setError("");setNotice("");setTx(null);
  try{
   const p=getEvmProvider() as unknown as Eip1193;
   const current=await getWalletConnection();
   if(!current||current.chainId!==84532||current.address.toLowerCase()!==snapshot.wallet.toLowerCase())throw new Error("Wallet account or network changed. Re-inspect the allowance before retrying.");
   const data="0x"+selectors.approve+word(snapshot.spender)+ "0".repeat(64);
   const gas=await p.request({method:"eth_estimateGas",params:[{from:current.address,to:snapshot.token,data}]}) as string;
   const gasLimit=(BigInt(gas)*120n/100n).toString(16);
   const hash=await p.request({method:"eth_sendTransaction",params:[{from:current.address,to:snapshot.token,data,gas:"0x"+gasLimit}]}) as string;
   if(!/^0x[0-9a-fA-F]{64}$/.test(hash))throw new Error("Wallet returned an invalid transaction hash.");
   setTx({hash,state:"submitted",message:"Submitted by your wallet. Waiting for a Base Sepolia receipt."});
   const started=Date.now();let receipt:unknown=null;
   while(Date.now()-started<90000){receipt=await p.request({method:"eth_getTransactionReceipt",params:[hash]});if(receipt)break;await new Promise(resolve=>setTimeout(resolve,2500))}
   if(!receipt){setNotice("Transaction is still pending. Use the explorer link to check its status; allowance has not been assumed revoked.");return}
   const status=(receipt as {status?:string}).status;
   if(status!=="0x1"){setTx({hash,state:"failed",message:"The transaction was mined but reverted. The allowance was not confirmed as revoked."});return}
   appendWorkspaceReference({title:"Token allowance revocation",reference:hash,sourceDivision:"identity",relatedDivision:"payments",recordType:"Transaction hash",sourceLabel:"Base Sepolia receipt",evidenceUrl:"https://sepolia-explorer.base.org/tx/"+hash,scope:"base-sepolia",reviewState:"unreviewed",note:"Wallet-confirmed approve(spender, 0) transaction. The app re-reads the exact token/spender allowance; verify the resulting value and receipt independently."});
   setTx({hash,state:"confirmed",message:"Base Sepolia receipt confirmed. Re-reading the allowance."});
   const after=await p.request({method:"eth_call",params:[{to:snapshot.token,data:"0x"+selectors.allowance+word(snapshot.wallet)+word(snapshot.spender)},"latest"]}) as string;
   const next={...snapshot,allowance:decodeUint(after),checkedAt:new Date().toISOString()};
   setSnapshot(next);setUpdated(next.checkedAt);
   if(next.allowance===0n)setNotice("Confirmed: the spender allowance is now zero on Base Sepolia.");
   else setNotice("Transaction confirmed, but the latest allowance is non-zero. Re-check the token's allowance behavior.");
  }catch(e){setError(e instanceof Error?e.message:"Revoke transaction failed or was rejected by the wallet.")}finally{setBusy(false)}
 };
 return <><div className="wallet-hero"><div><span className="hero-kicker">ONCHAIN PERMISSIONS · BASE FIRST</span><h2>Know what can<br/><em>spend your tokens.</em></h2><p>Inspect ERC-20 allowances granted by your connected wallet. Find unlimited approvals and understand exactly which spender can move a token.</p></div><div className="wallet-emblem"><ShieldCheck size={36}/><span>SELF-CUSTODY</span></div></div>
 <section className="panel"><div className="panel-head"><div><span className="overline">01 · WALLET & NETWORK</span><h2>Connect your wallet</h2><p>Qryntex reads public account and contract data. It never requests your seed phrase or private key.</p></div><Wallet size={18}/></div><div className="wallet-status-card"><div className="wallet-status-left"><div className={"wallet-status-icon "+(wallet?"connected":"")}><Wallet size={19}/></div><div><b>{wallet?"Wallet detected":"No wallet connected"}</b><small>{wallet?wallet.address:"Connect Coinbase Wallet or another compatible EVM wallet."}</small></div></div><div className="wallet-status-right">{wallet&&<span className="wallet-chain-chip"><i/> {chainName} · {wallet.chainId}</span>}<button className="refresh-button" onClick={()=>void connect()} disabled={busy}>{busy?"Connecting…":wallet?"Reconnect wallet":"Connect wallet"}</button></div></div><div className="safety-strip"><LockKeyhole size={15}/> Read-only on Base Mainnet and Base Sepolia. Revoke transactions are available on Base Sepolia only.</div></section>
 <section className="panel approval-preflight" aria-labelledby="approval-preflight-title"><div className="panel-head"><div><span className="overline">SAFETY CHECK · READ BEFORE REVOKING</span><h2 id="approval-preflight-title">Permission preflight</h2><p>Revocation is scoped to one token and one spender. It is never enabled on Base Mainnet.</p></div><ShieldCheck size={19}/></div><div className="approval-preflight-grid">{preflightChecks.map(item=><article key={item.label} data-state={item.ok?"ready":"pending"}><span>{item.ok?"✓":"○"}</span><div><b>{item.label}</b><small>{item.detail}</small></div></article>)}</div><p className="table-note">A zero allowance removes this spender's allowance for this token only. It does not revoke other tokens or other spenders.</p></section>
 <section className="panel"><div className="panel-head"><div><span className="overline">02 · ALLOWANCE INSPECTOR</span><h2>Inspect a token permission</h2><p>Enter the ERC-20 token contract and spender address. This checks the connected wallet's exact allowance on its currently selected Base network.</p></div><Activity size={18}/></div><div className="approval-form"><label>ERC-20 token contract</label><input value={token} onChange={e=>setToken(e.target.value.trim())} placeholder="0x token contract address" spellCheck={false} autoComplete="off"/><label>Spender / approved contract</label><input value={spender} onChange={e=>setSpender(e.target.value.trim())} placeholder="0x spender address" spellCheck={false} autoComplete="off"/><button className="refresh-button" onClick={()=>void inspect()} disabled={busy||!wallet||!token.trim()||!spender.trim()}><Search size={14}/>{busy?"Inspecting…":"Read allowance"}</button></div>{error&&<div className="callout warning"><AlertTriangle size={16}/><div><b>Action blocked</b><span>{error}</span></div></div>}{notice&&<div className="safety-strip"><CheckCircle2 size={15}/>{notice}</div>}
 {snapshot&&<div className="approval-result"><div className="inspection-head"><div><span className="overline">LIVE ONCHAIN READ</span><h3>{snapshot.name||"ERC-20 token"} ({snapshot.symbol||"UNKNOWN"})</h3></div><span className={"source-status "+(unlimited?"unavailable":"live")}><i/>{unlimited?"UNLIMITED APPROVAL":snapshot.allowance===0n?"ZERO ALLOWANCE":"ALLOWANCE FOUND"}</span></div><div className="approval-metrics"><div><small>ALLOWANCE</small><b>{formatUnits(snapshot.allowance,snapshot.decimals)} {snapshot.symbol}</b></div><div><small>NETWORK</small><b>{snapshot.chainId===84532?"Base Sepolia · 84532":"Base Mainnet · 8453"}</b></div><div><small>LAST CHECKED</small><b>{new Date(snapshot.checkedAt).toLocaleString()}</b></div></div><div className="detail-list"><div><span>Wallet</span><b className="mono">{snapshot.wallet}</b></div><div><span>Token contract</span><b className="mono">{snapshot.token}</b></div><div><span>Spender</span><b className="mono">{snapshot.spender}</b></div></div><div className="approval-actions"><a className="inline-link" href={explorer(snapshot.chainId,snapshot.token,snapshot.wallet)} target="_blank" rel="noreferrer">Open token & wallet record <ExternalLink size={13}/></a>{snapshot.chainId===84532?<button className="secondary-button" disabled={busy||snapshot.allowance===0n} onClick={()=>void revoke()}><ShieldCheck size={14}/> Revoke allowance · set to zero</button>:<span className="table-note">Mainnet revoke is deliberately disabled in this release.</span>}</div></div>}
 </section>
 <section className="panel"><div className="panel-head"><div><h2>How to use Approval Guard</h2><p>Permission inspection is separate from token balances, protocol positions and audit conclusions.</p></div><ShieldCheck size={18}/></div><div className="journey-steps"><div><b>01</b><span><strong>Connect</strong><small>Choose the wallet and Base network you want to inspect.</small></span></div><div><b>02</b><span><strong>Enter token & spender</strong><small>Use the exact ERC-20 contract and approved spender addresses.</small></span></div><div><b>03</b><span><strong>Read allowance</strong><small>Qryntex calls allowance(owner, spender) and shows the returned value.</small></span></div><div><b>04</b><span><strong>Revoke on testnet</strong><small>Base Sepolia only. Your wallet displays the transaction for final approval.</small></span></div></div><p className="panel-source">An allowance of zero means this queried spender currently has no ERC-20 allowance from the connected wallet. A non-zero allowance is not, by itself, proof of malicious activity. Token implementations can vary; this tool does not scan every spender or replace an independent security review.</p></section>
 <div className="safety-strip"><AlertTriangle size={15}/> No automatic discovery of every approval is claimed. This first release inspects one token/spender pair at a time. Base Mainnet transactions are disabled; Base Sepolia is a test network and has no assumed monetary value.</div>
 {tx&&<section className="panel"><div className="inspection-head"><b>Revocation transaction</b><span className={"source-status "+(tx.state==="confirmed"?"live":tx.state==="failed"?"unavailable":"pending")}><i/>{tx.state.toUpperCase()}</span></div><p>{tx.message}</p><a className="inline-link" href={"https://sepolia-explorer.base.org/tx/"+tx.hash} target="_blank" rel="noreferrer">View Base Sepolia transaction <ExternalLink size={13}/></a></section>}
 {updated&&<p className="panel-source">Last verified allowance read: {new Date(updated).toLocaleString()} · public wallet RPC response.</p>}
 <SharedWorkspaceRegister sourceDivision="identity"/>
 </>;
}
