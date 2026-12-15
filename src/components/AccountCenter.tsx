import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Copy, LogOut, ShieldCheck, Wallet } from "lucide-react";
import { connectBaseSepoliaWallet, getEvmProvider, getWalletConnection, onWalletChange, type WalletState } from "../lib/evidenceAnchor";
import SmartAccountOverview from "./SmartAccountOverview";

type WalletSession={token:string;address:string;expiresAt:string};
type ApiError={error?:string};
const apiBase=(import.meta.env.VITE_QRYNTEX_API_URL||"").replace(/\/$/,"");
async function apiRequest<T>(path:string,init:RequestInit={}):Promise<T>{
 const headers=new Headers(init.headers);headers.set("content-type","application/json");
 const response=await fetch(apiBase+path,{...init,headers,cache:"no-store",signal:AbortSignal.timeout(12000)});
 const payload=await response.json().catch(()=>({})) as T&ApiError;
 if(!response.ok)throw new Error(payload.error||"Qryntex authentication service returned HTTP "+response.status);
 return payload;
}
export default function AccountCenter(){
 const [wallet,setWallet]=useState<WalletState|null>(null),[session,setSession]=useState<WalletSession|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(""),[message,setMessage]=useState("");
 useEffect(()=>{let stop=()=>{},active=true;const sync=async()=>{try{const current=await getWalletConnection();if(active){setWallet(current);setSession(previous=>previous&&(current?.address.toLowerCase()!==previous.address.toLowerCase()||current?.chainId!==84532)?null:previous)}}catch{if(active){setWallet(null);setSession(null)}}};void sync();try{stop=onWalletChange(()=>void sync())}catch{/* No injected wallet is installed. */}return()=>{active=false;stop()}},[]);
 const login=async()=>{
  setBusy(true);setError("");setMessage("");setSession(null);
  try{
   if(!apiBase)throw new Error("Wallet login service is not connected yet. The Qryntex Worker URL must be configured and D1 migration 0004 applied.");
   const current=await connectBaseSepoliaWallet();setWallet(current);
   const challenge=await apiRequest<{challengeId:string;message:string;expiresAt:string;chainId:number}>("/v1/auth/nonce",{method:"POST",body:JSON.stringify({address:current.address,chainId:current.chainId})});
   if(challenge.chainId!==84532)throw new Error("The authentication service returned an unexpected network.");
   const provider=getEvmProvider();
   const signature=await provider.request({method:"personal_sign",params:[challenge.message,current.address]});
   if(typeof signature!=="string")throw new Error("Wallet did not return a signature.");
   const [accounts,chainHex]=await Promise.all([provider.request({method:"eth_accounts"}),provider.request({method:"eth_chainId"})]);
   const activeAccounts=accounts as string[];
   if(!activeAccounts?.[0]||activeAccounts[0].toLowerCase()!==current.address.toLowerCase()||Number.parseInt(chainHex as string,16)!==84532)throw new Error("The active wallet or network changed during sign-in. No session was created.");
   const result=await apiRequest<{authenticated:boolean;accessToken:string;expiresAt:string;user:{address:string;chainId:number}}>("/v1/auth/verify",{method:"POST",body:JSON.stringify({challengeId:challenge.challengeId,address:current.address,signature})});
   if(!result.authenticated||!result.accessToken||result.user.address.toLowerCase()!==current.address.toLowerCase())throw new Error("The server did not confirm this wallet session.");
   await apiRequest("/v1/auth/me",{headers:{authorization:"Bearer "+result.accessToken}});
   setSession({token:result.accessToken,address:result.user.address,expiresAt:result.expiresAt});
   setMessage("Wallet signature verified by the Qryntex Worker. Your session is held in memory and no transaction was sent.");
  }catch(e){setError(e instanceof Error?e.message:"Wallet sign-in failed.");}
  finally{setBusy(false)}
 };
 const logout=async()=>{
  const current=session;setSession(null);setMessage("Wallet session cleared from this browser.");
  if(current&&apiBase){try{await apiRequest("/v1/auth/logout",{method:"POST",headers:{authorization:"Bearer "+current.token},body:"{}"})}catch(e){setError(e instanceof Error?e.message:"Server session revocation could not be confirmed.")}}
 };
 const disconnect=()=>{void logout();setWallet(null);setMessage("Local wallet view cleared. To revoke the browser permission, use your wallet settings.")};
 return <><section className="panel account-hero"><div className="panel-head"><div><span className="overline">QRYNTEX WALLET ACCESS</span><h2>Wallet-first sign-in</h2><p>Authenticate with a self-custodied EVM wallet using a one-time Base Sepolia message signature. No on-chain transaction is needed to sign in.</p></div><Wallet size={22}/></div><div className="safety-strip"><ShieldCheck size={15}/> Qryntex never asks for a seed phrase or private key. A login signature is not a transaction and does not grant Qryntex custody or permission to move funds.</div></section>
 <section className="panel"><div className="panel-head"><div><h2>{session?"Wallet session active":wallet?"Wallet connected":"Connect and sign in"}</h2><p>Base Sepolia · Chain ID 84532 · RPC: sepolia.base.org</p></div><span className={"source-status "+(session?"live":wallet?"pending":"error")}><i/>{session?"AUTHENTICATED":wallet?"CONNECTED · NOT SIGNED IN":"NOT CONNECTED"}</span></div>
 {wallet&&<div className="wallet-access-address"><span>WALLET ADDRESS</span><b className="mono">{wallet.address}</b></div>}
 {session?<div className="wallet-access-card"><div className="detail-list"><div><span>Server verification</span><b>Signature recovered by Worker</b></div><div><span>Network scope</span><b>Base Sepolia · 84532</b></div><div><span>Session expires</span><b>{new Date(session.expiresAt).toLocaleString()}</b></div><div><span>Session storage</span><b>Browser memory only</b></div><div><span>Admin privileges</span><b>Not granted by wallet ownership</b></div></div><div className="guide-actions"><button className="secondary-button" onClick={()=>void navigator.clipboard?.writeText(session.address)}><Copy size={14}/> Copy address</button><button className="secondary-button" onClick={()=>void logout()}><LogOut size={14}/> Sign out</button></div></div>:<div className="wallet-connect-panel"><div className="wallet-connect-icon"><Wallet size={28}/></div><b>{wallet?"Verify wallet ownership":"Connect wallet and sign in"}</b><p>Qryntex requests a short-lived, one-time challenge from its Worker. Your wallet signs a domain-bound message; the server verifies the signature and creates a revocable 12-hour session. No gas is spent.</p><button className="primary-button" type="button" onClick={()=>void login()} disabled={busy}><Wallet size={14}/>{busy?"Waiting for wallet verification…":wallet?"Sign in with wallet":"Connect & sign in · Base Sepolia"}</button>{wallet&&<button className="secondary-button" type="button" onClick={disconnect} disabled={busy}>Disconnect this view</button>}</div>}
 {error&&<div className="callout warning"><AlertCircle size={16}/><div><b>Wallet sign-in needs attention</b><span>{error}</span></div></div>}{message&&<div className="safety-strip"><CheckCircle2 size={15}/>{message}</div>}</section>
 <SmartAccountOverview wallet={wallet} />
 <section className="panel"><div className="panel-head"><div><span className="overline">AUTHENTICATION & PRIVILEGE BOUNDARIES</span><h2>How wallet login works</h2><p>Public email signup remains paused. The wallet session is not an administrator role.</p></div><ShieldCheck size={18}/></div><div className="admin-control-list"><div><ShieldCheck/><div><b>One-time challenge</b><small>Worker-generated 256-bit nonce, origin and chain binding, five-minute expiry and one-use consumption.</small></div></div><div><ShieldCheck/><div><b>Signature verification</b><small>Server-side EIP-191 personal-sign recovery; the recovered address must match the challenged wallet. Invalid challenges are rate-limited.</small></div></div><div><ShieldCheck/><div><b>Revocable session</b><small>Opaque 256-bit bearer token, SHA-256 hash stored in D1, 12-hour expiry and explicit server-side logout revocation. The raw token is not stored in localStorage.</small></div></div><div><ShieldCheck/><div><b>Administrator separation</b><small>Wallet login does not grant admin access. The owner console retains its separate verified identity and allowlist until a dedicated wallet-admin policy is reviewed.</small></div></div></div><div className="callout warning"><AlertCircle size={16}/><div><b>Backend activation is required</b><span>The authentication code is implemented, but it becomes operational only after the Qryntex Cloudflare Worker is deployed, D1 migration 0004 is applied and the public Worker URL is configured for the Pages build. No account session is claimed while the backend is unavailable.</span></div></div></section></>;
}
