import { useEffect, useState } from "react";
import { createPublicClient, defineChain, formatUnits, http } from "viem";
import { AlertTriangle, ArrowUpRight, CheckCircle2, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import { getEvmProvider, getWalletConnection, onWalletChange, type WalletState } from "../lib/evidenceAnchor";

const BASE_POOL = "0xA238Dd80C259a72e81d7e4664a9801593F98d1c5";
const BASE_DATA_PROVIDER = "0x0F43731EB8d45A581f4a36DD74F5f358bc90C73A";
const BASE_RPC = "https://mainnet.base.org";
const ADDRESS_BOOK = "https://github.com/aave-dao/aave-address-book/blob/main/src/ts/AaveV3Base.ts";
const base = defineChain({id:8453,name:"Base",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:[BASE_RPC]}},blockExplorers:{default:{name:"Basescan",url:"https://basescan.org"}}});
const client = createPublicClient({chain:base,transport:http(BASE_RPC)});
const dataProviderAbi = [
 {type:"function",name:"getAllReservesTokens",stateMutability:"view",inputs:[],outputs:[{name:"tokens",type:"tuple[]",components:[{name:"symbol",type:"string"},{name:"tokenAddress",type:"address"}]}]},
 {type:"function",name:"getUserReserveData",stateMutability:"view",inputs:[{name:"asset",type:"address"},{name:"user",type:"address"}],outputs:[
  {name:"currentATokenBalance",type:"uint256"},{name:"currentStableDebt",type:"uint256"},{name:"currentVariableDebt",type:"uint256"},{name:"principalStableDebt",type:"uint256"},{name:"scaledVariableDebt",type:"uint256"},{name:"stableBorrowRate",type:"uint256"},{name:"liquidityRate",type:"uint256"},{name:"stableRateLastUpdated",type:"uint40"},{name:"usageAsCollateralEnabled",type:"bool"}
 ]}
] as const;
const poolAbi = [{type:"function",name:"getUserAccountData",stateMutability:"view",inputs:[{name:"user",type:"address"}],outputs:[
 {name:"totalCollateralBase",type:"uint256"},{name:"totalDebtBase",type:"uint256"},{name:"availableBorrowsBase",type:"uint256"},{name:"currentLiquidationThreshold",type:"uint256"},{name:"ltv",type:"uint256"},{name:"healthFactor",type:"uint256"}
]}] as const;
const erc20Abi = [{type:"function",name:"decimals",stateMutability:"view",inputs:[],outputs:[{name:"",type:"uint8"}]}] as const;
type Position = {symbol:string;asset:string;decimals:number;supply:bigint;stableDebt:bigint;variableDebt:bigint;collateral:boolean};
type Snapshot = {positions:Position[];healthFactor:string|null;debtActive:boolean;checkedAt:string;blockNumber:bigint;reserveCount:number;failedCount:number};
export default function AavePositionInspector(){
 const [wallet,setWallet]=useState<WalletState|null>(null);
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [walletChecked,setWalletChecked]=useState(false);
 useEffect(()=>{
  let active=true;
  const sync=async()=>{try{const current=await getWalletConnection();if(active)setWallet(current)}catch{if(active)setWallet(null)}finally{if(active)setWalletChecked(true)}};
  void sync();let stop=()=>{};
  try{stop=onWalletChange(()=>{void sync();if(active)setSnapshot(null)})}catch{/* Wallet is optional until the user connects. */}
  return()=>{active=false;stop()};
 },[]);
 const connect=async()=>{
  setBusy(true);setError("");setNotice("");
  try{await getEvmProvider().request({method:"eth_requestAccounts"});const current=await getWalletConnection();setWallet(current);setSnapshot(null);if(current?.chainId!==8453)throw new Error("Switch your wallet to Base Mainnet (chain ID 8453), then retry. No transaction was requested.");setNotice("Wallet connected. Aave position inspection is read-only; no signature or transaction is requested.");}
  catch(e){setError(e instanceof Error?e.message:"Wallet connection failed.")}finally{setBusy(false)}
 };
 const inspect=async()=>{
  setBusy(true);setError("");setNotice("");setSnapshot(null);
  try{
   const current=await getWalletConnection();
   if(!current)throw new Error("Connect a wallet before inspecting your Aave positions.");
   if(current.chainId!==8453)throw new Error("Switch the connected wallet to Base Mainnet (8453). No transaction will be sent.");
   const chainId=await client.getChainId();if(chainId!==8453)throw new Error("The public RPC did not confirm Base Mainnet. Results were not loaded.");
   const blockNumber=await client.getBlockNumber();
   const [poolCode,dataCode]=await Promise.all([client.getCode({address:BASE_POOL,blockNumber}),client.getCode({address:BASE_DATA_PROVIDER,blockNumber})]);
   if(!poolCode||poolCode==="0x"||!dataCode||dataCode==="0x")throw new Error("Aave contract bytecode verification failed on Base Mainnet.");
   const user=current.address as `0x${string}`;
   const reserves=await client.readContract({address:BASE_DATA_PROVIDER,abi:dataProviderAbi,functionName:"getAllReservesTokens",blockNumber});
   const positions:Position[]=[];let failedCount=0;
   for(let i=0;i<reserves.length;i+=5){
    const chunk=await Promise.all(reserves.slice(i,i+5).map(async reserve=>{
     try{
      const [data,decimalsRaw]=await Promise.all([
       client.readContract({address:BASE_DATA_PROVIDER,abi:dataProviderAbi,functionName:"getUserReserveData",args:[reserve.tokenAddress,user],blockNumber}),
       client.readContract({address:reserve.tokenAddress,abi:erc20Abi,functionName:"decimals",blockNumber})
      ]);
      const [supply,stableDebt,variableDebt,,,,,,collateral]=data;
      const decimals=Number(decimalsRaw);
      if(!Number.isInteger(decimals)||decimals<0||decimals>36)throw new Error("Unsupported reserve decimals");
      if(supply===0n&&stableDebt===0n&&variableDebt===0n)return null;
      return {symbol:reserve.symbol,asset:reserve.tokenAddress,decimals,supply,stableDebt,variableDebt,collateral};
     }catch{failedCount++;return null}
    }));
    positions.push(...chunk.filter((x):x is Position=>x!==null));
   }
   const account=await client.readContract({address:BASE_POOL,abi:poolAbi,functionName:"getUserAccountData",args:[user],blockNumber});
   const debtActive=account[1]>0n;
   const healthFactor=debtActive?Number(formatUnits(account[5],18)).toFixed(4):null;
   setSnapshot({positions,healthFactor,debtActive,checkedAt:new Date().toISOString(),blockNumber,reserveCount:reserves.length,failedCount});
   setNotice(failedCount? "Aave returned partial reserve data. Failed reserve reads are disclosed and not treated as zero balances.":"Aave reserve balances and account health data were read directly from Base Mainnet.");
  }catch(e){setError(e instanceof Error?e.message:"Aave position data could not be loaded.")}finally{setBusy(false)}
 };
 const chainReady=wallet?.chainId===8453;
 return <section className="panel aave-inspector">
  <div className="panel-head"><div><span className="overline">NATIVE DEFI · AAVE V3 · BASE MAINNET</span><h2>Aave position inspector</h2><p>Read your supplied assets, outstanding debt, collateral flags and protocol-reported health factor directly from Aave contracts.</p></div><ShieldCheck size={19}/></div>
  <div className="wallet-status-card"><div className="wallet-status-left"><div className={"wallet-status-icon "+(wallet?"connected":"")}><Wallet size={18}/></div><div><b>{wallet?"Wallet detected":"Connect a wallet"}</b><small>{wallet?wallet.address:"Compatible EVM wallet required. No custody or key access."}</small></div></div><div className="wallet-status-right">{wallet&&<span className="wallet-chain-chip"><i/> {wallet.chainId===8453?"Base Mainnet":"Chain "+wallet.chainId}</span>}<button className="refresh-button" onClick={()=>void connect()} disabled={busy}>{busy?"Connecting…":wallet?"Reconnect":"Connect wallet"}</button></div></div>
  {wallet&&!chainReady&&<div className="callout warning"><AlertTriangle size={15}/><div><b>Switch network</b><span>Choose Base Mainnet (8453) in your wallet before reading this Aave market. No automatic network switch is performed.</span></div></div>}
  <div className="aave-controls"><button className="refresh-button" onClick={()=>void inspect()} disabled={busy||!chainReady}><RefreshCw size={14} className={busy?"spin":""}/>{busy?"Reading Aave contracts…":"Inspect my Aave positions"}</button><a className="inline-link" href={ADDRESS_BOOK} target="_blank" rel="noreferrer">Official Aave address book <ArrowUpRight size={13}/></a></div>
  {error&&<div className="callout warning"><AlertTriangle size={15}/><div><b>Position read unavailable</b><span>{error}</span></div></div>}
  {notice&&<div className="safety-strip"><CheckCircle2 size={15}/>{notice}</div>}
  {snapshot&&<><div className="aave-summary"><article><small>PROTOCOL HEALTH FACTOR</small><strong>{snapshot.healthFactor??"No active debt"}</strong><span>{snapshot.debtActive?"Aave-reported value · not a liquidation guarantee":"No debt reported by Aave"}</span></article><article><small>POSITIONS FOUND</small><strong>{snapshot.positions.length}</strong><span>Across {snapshot.reserveCount} Aave Base reserves</span></article><article><small>READ BLOCK</small><strong>{snapshot.blockNumber.toString()}</strong><span>{new Date(snapshot.checkedAt).toLocaleString()}</span></article></div>
   <div className="table-wrap"><table className="data-table"><thead><tr><th>ASSET</th><th>SUPPLIED</th><th>STABLE DEBT</th><th>VARIABLE DEBT</th><th>COLLATERAL</th></tr></thead><tbody>{snapshot.positions.map(p=><tr key={p.asset}><td><b>{p.symbol}</b><small className="mono">{p.asset}</small></td><td>{formatUnits(p.supply,p.decimals)}</td><td>{formatUnits(p.stableDebt,p.decimals)}</td><td>{formatUnits(p.variableDebt,p.decimals)}</td><td>{p.collateral?"Enabled":"Disabled"}</td></tr>)}</tbody></table>{snapshot.positions.length===0&&<p className="empty-state">Aave returned no non-zero supplied or borrowed reserve positions for this wallet.</p>}</div>
   {snapshot.failedCount>0&&<p className="table-note">Partial coverage: {snapshot.failedCount} reserve read(s) failed. Their balances are unknown, not zero.</p>}
  </>}
  <p className="panel-source">Direct Base Mainnet RPC reads · Aave V3 Pool {BASE_POOL} · Data Provider {BASE_DATA_PROVIDER} · <a href={ADDRESS_BOOK} target="_blank" rel="noreferrer">Aave DAO address book</a>. No wallet signatures, approvals or transactions. Token quantities are shown without USD valuation. Health factor is a protocol snapshot and may change; do not use this panel alone for liquidation or borrowing decisions.</p>
 </section>;
}
