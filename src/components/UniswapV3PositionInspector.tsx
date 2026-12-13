import { useEffect, useState } from "react";
import { createPublicClient, defineChain, formatUnits, http, type Address } from "viem";
import { AlertTriangle, ArrowUpRight, CheckCircle2, Droplets, ExternalLink, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import { getWalletConnection, onWalletChange, type WalletState } from "../lib/evidenceAnchor";

type Network = "base" | "base-sepolia";
type Snapshot = {
  network:Network; tokenId:string; owner:Address; token0:Address; token1:Address;
  symbol0:string; symbol1:string; decimals0:number; decimals1:number; fee:number;
  tickLower:number; tickUpper:number; currentTick:number; liquidity:bigint;
  owed0:bigint; owed1:bigint; pool:Address; blockNumber:bigint; checkedAt:string;
};
const deployments={
  base:{chainId:8453,rpc:"https://mainnet.base.org",manager:"0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1",factory:"0x33128a8fC17869897dcE68Ed026d694621f6FDfD",explorer:"https://basescan.org"},
  "base-sepolia":{chainId:84532,rpc:"https://sepolia.base.org",manager:"0x27F971cb582BF9E50F397e4d29a5C7A34f11faA2",factory:"0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24",explorer:"https://sepolia.basescan.org"}
} as const;
const chains={
  base:defineChain({id:8453,name:"Base",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:[deployments.base.rpc]}},blockExplorers:{default:{name:"Basescan",url:deployments.base.explorer}}}),
  "base-sepolia":defineChain({id:84532,name:"Base Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:[deployments["base-sepolia"].rpc]}},blockExplorers:{default:{name:"Base Sepolia Explorer",url:deployments["base-sepolia"].explorer}}})
};
const clients={
  base:createPublicClient({chain:chains.base,transport:http(deployments.base.rpc)}),
  "base-sepolia":createPublicClient({chain:chains["base-sepolia"],transport:http(deployments["base-sepolia"].rpc)})
};
const managerAbi=[
 {type:"function",name:"ownerOf",stateMutability:"view",inputs:[{name:"tokenId",type:"uint256"}],outputs:[{name:"owner",type:"address"}]},
 {type:"function",name:"positions",stateMutability:"view",inputs:[{name:"tokenId",type:"uint256"}],outputs:[
  {name:"nonce",type:"uint96"},{name:"operator",type:"address"},{name:"token0",type:"address"},{name:"token1",type:"address"},
  {name:"fee",type:"uint24"},{name:"tickLower",type:"int24"},{name:"tickUpper",type:"int24"},{name:"liquidity",type:"uint128"},
  {name:"feeGrowthInside0LastX128",type:"uint256"},{name:"feeGrowthInside1LastX128",type:"uint256"},
  {name:"tokensOwed0",type:"uint128"},{name:"tokensOwed1",type:"uint128"}
 ]}
] as const;
const factoryAbi=[{type:"function",name:"getPool",stateMutability:"view",inputs:[{name:"tokenA",type:"address"},{name:"tokenB",type:"address"},{name:"fee",type:"uint24"}],outputs:[{name:"pool",type:"address"}]}] as const;
const poolAbi=[{type:"function",name:"slot0",stateMutability:"view",inputs:[],outputs:[
 {name:"sqrtPriceX96",type:"uint160"},{name:"tick",type:"int24"},{name:"observationIndex",type:"uint16"},
 {name:"observationCardinality",type:"uint16"},{name:"observationCardinalityNext",type:"uint16"},
 {name:"feeProtocol",type:"uint8"},{name:"unlocked",type:"bool"}
]}] as const;
const tokenAbi=[
 {type:"function",name:"symbol",stateMutability:"view",inputs:[],outputs:[{name:"",type:"string"}]},
 {type:"function",name:"decimals",stateMutability:"view",inputs:[],outputs:[{name:"",type:"uint8"}]}
] as const;
const zeroAddress="0x0000000000000000000000000000000000000000";
const tickLabel=(tick:number)=>tick.toLocaleString("en-US");
export default function UniswapV3PositionInspector(){
 const [network,setNetwork]=useState<Network>("base");
 const [tokenId,setTokenId]=useState("");
 const [wallet,setWallet]=useState<WalletState|null>(null);
 const [snapshot,setSnapshot]=useState<Snapshot|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 useEffect(()=>{
  let active=true,stop=()=>{};
  const sync=async()=>{try{const current=await getWalletConnection();if(active)setWallet(current)}catch{if(active)setWallet(null)}};
  void sync();try{stop=onWalletChange(()=>void sync())}catch{/* Wallet connection is optional for public position reads. */}
  return()=>{active=false;stop()};
 },[]);
 useEffect(()=>{setSnapshot(null);setError("");setNotice("")},[network]);
 const inspect=async()=>{
  setBusy(true);setError("");setNotice("");setSnapshot(null);
  try{
   const raw=tokenId.trim();
   if(!/^\d{1,78}$/.test(raw)||BigInt(raw)<=0n)throw new Error("Enter a positive Uniswap V3 position NFT token ID.");
   const id=BigInt(raw),config=deployments[network],client=clients[network];
   const chainId=await client.getChainId();
   if(chainId!==config.chainId)throw new Error("Public RPC network mismatch. No position data was accepted.");
   const blockNumber=await client.getBlockNumber();
   const manager=config.manager as Address,factory=config.factory as Address;
   const [managerCode,factoryCode]=await Promise.all([client.getCode({address:manager,blockNumber}),client.getCode({address:factory,blockNumber})]);
   if(!managerCode||managerCode==="0x"||!factoryCode||factoryCode==="0x")throw new Error("Official Uniswap V3 manager/factory bytecode was not found on the selected network.");
   const [owner,position]=await Promise.all([
    client.readContract({address:manager,abi:managerAbi,functionName:"ownerOf",args:[id],blockNumber}),
    client.readContract({address:manager,abi:managerAbi,functionName:"positions",args:[id],blockNumber})
   ]);
   const [, ,token0,token1,fee,tickLower,tickUpper,liquidity,,,owed0,owed1]=position;
   const [poolRaw,meta0,meta1]=await Promise.all([
    client.readContract({address:factory,abi:factoryAbi,functionName:"getPool",args:[token0,token1,fee],blockNumber}),
    client.readContract({address:token0,abi:tokenAbi,functionName:"symbol",blockNumber}).then(async symbol=>({symbol,decimals:await client.readContract({address:token0,abi:tokenAbi,functionName:"decimals",blockNumber})})),
    client.readContract({address:token1,abi:tokenAbi,functionName:"symbol",blockNumber}).then(async symbol=>({symbol,decimals:await client.readContract({address:token1,abi:tokenAbi,functionName:"decimals",blockNumber})}))
   ]);
   if(poolRaw.toLowerCase()===zeroAddress)throw new Error("The position's pool was not found in the official Uniswap V3 factory.");
   const pool=poolRaw as Address,poolCode=await client.getCode({address:pool,blockNumber});
   if(!poolCode||poolCode==="0x")throw new Error("The factory returned a pool address without contract bytecode.");
   const slot0=await client.readContract({address:pool,abi:poolAbi,functionName:"slot0",blockNumber});
   const decimals0=Number(meta0.decimals),decimals1=Number(meta1.decimals);
   if(!Number.isInteger(decimals0)||decimals0<0||decimals0>36||!Number.isInteger(decimals1)||decimals1<0||decimals1>36)throw new Error("The token decimals are outside the supported display range.");
   setSnapshot({network,tokenId:raw,owner,token0,token1,symbol0:meta0.symbol,symbol1:meta1.symbol,decimals0,decimals1,fee:Number(fee),tickLower:Number(tickLower),tickUpper:Number(tickUpper),currentTick:Number(slot0[1]),liquidity,owed0,owed1,pool,blockNumber,checkedAt:new Date().toISOString()});
   setNotice("Position owner, pool, tick range and recorded owed-token amounts were read directly from the official Uniswap V3 contracts at one pinned block.");
  }catch(e){setError(e instanceof Error?e.message:"Could not inspect this Uniswap V3 position.");}
  finally{setBusy(false)}
 };
 const config=deployments[network],inRange=snapshot?snapshot.currentTick>=snapshot.tickLower&&snapshot.currentTick<=snapshot.tickUpper:false;
 const explorer=config.explorer;
 return <section className="panel uniswap-position-inspector">
  <div className="panel-head"><div><span className="overline">NATIVE DEFI · UNISWAP V3</span><h2>Liquidity position inspector</h2><p>Inspect a Uniswap V3 LP position NFT directly from the Base or Base Sepolia position manager and pool contracts.</p></div><Droplets size={20}/></div>
  <div className="aave-controls uniswap-position-controls"><label>Network<select value={network} onChange={e=>setNetwork(e.target.value as Network)}><option value="base">Base Mainnet · 8453 · read-only</option><option value="base-sepolia">Base Sepolia · 84532 · testnet</option></select></label><label>Position NFT token ID<input inputMode="numeric" value={tokenId} onChange={e=>setTokenId(e.target.value)} placeholder="Enter Uniswap V3 position ID"/></label><button className="refresh-button" onClick={()=>void inspect()} disabled={busy||!tokenId.trim()}><RefreshCw size={14} className={busy?"spin":""}/>{busy?"Reading position…":"Inspect position"}</button></div>
  {wallet&&<div className="safety-strip"><Wallet size={14}/> Connected wallet {wallet.address.slice(0,6)}…{wallet.address.slice(-4)} · chain {wallet.chainId}. Position reads use the selected public RPC and do not require wallet signing.</div>}
  {error&&<div className="callout warning"><AlertTriangle size={15}/><div><b>Position inspection unavailable</b><span>{error}</span></div></div>}
  {notice&&<div className="safety-strip"><CheckCircle2 size={15}/>{notice}</div>}
  {snapshot&&<div className="uniswap-position-result">
   <div className="inspection-head"><div><span className="overline">VERIFIED ONCHAIN READ · BLOCK {snapshot.blockNumber.toString()}</span><h3>{snapshot.symbol0}/{snapshot.symbol1} · {(snapshot.fee/10000).toFixed(2)}% fee tier</h3></div><span className={"source-status "+(inRange?"live":"pending")}><i/>{inRange?"IN RANGE":snapshot.currentTick<snapshot.tickLower?"BELOW RANGE":"ABOVE RANGE"}</span></div>
   <div className="approval-metrics"><div><small>POSITION NFT</small><b>#{snapshot.tokenId}</b></div><div><small>LIQUIDITY UNITS</small><b>{snapshot.liquidity.toString()}</b></div><div><small>NETWORK</small><b>{snapshot.network==="base"?"Base Mainnet":"Base Sepolia"}</b></div></div>
   <div className="detail-list"><div><span>Position owner</span><b className="mono">{snapshot.owner}</b></div><div><span>Connected wallet match</span><b>{wallet?snapshot.owner.toLowerCase()===wallet.address.toLowerCase()?"Yes":"No — this NFT belongs to another address":"Wallet not connected"}</b></div><div><span>Current pool tick</span><b>{tickLabel(snapshot.currentTick)}</b></div><div><span>Position tick range</span><b>{tickLabel(snapshot.tickLower)} to {tickLabel(snapshot.tickUpper)}</b></div><div><span>Pool contract</span><b className="mono">{snapshot.pool}</b></div><div><span>Token 0 / token 1</span><b>{snapshot.symbol0} / {snapshot.symbol1}</b></div><div><span>Recorded owed {snapshot.symbol0}</span><b>{formatUnits(snapshot.owed0,snapshot.decimals0)} {snapshot.symbol0}</b></div><div><span>Recorded owed {snapshot.symbol1}</span><b>{formatUnits(snapshot.owed1,snapshot.decimals1)} {snapshot.symbol1}</b></div></div>
   <div className="guide-actions"><a className="inline-link" href={explorer+"/address/"+config.manager} target="_blank" rel="noreferrer">Position manager <ExternalLink size={13}/></a><a className="inline-link" href={explorer+"/address/"+snapshot.pool} target="_blank" rel="noreferrer">Pool contract <ExternalLink size={13}/></a><a className="inline-link" href="https://developers.uniswap.org/docs/protocols/v3/deployments/v3-base-deployments" target="_blank" rel="noreferrer">Official Uniswap deployments <ArrowUpRight size={13}/></a></div>
   <p className="panel-source">Recorded owed amounts are the tokensOwed fields stored on the NFT; they are not a complete estimate of all fees accrued since the last position update. Liquidity units are raw protocol units, not token amounts or USD value. No token ID discovery, fee collection, increase/decrease liquidity or NFT transfer is performed.</p>
   <p className="panel-source">Last checked {new Date(snapshot.checkedAt).toLocaleString()} · public RPC snapshot pinned to block {snapshot.blockNumber.toString()}.</p>
  </div>}
  <div className="safety-strip"><ShieldCheck size={14}/> Read-only on Base Mainnet and Base Sepolia. Enter a position token ID manually; Qryntex does not claim automatic discovery of every wallet position. No approvals, signatures or transactions are requested.</div>
 </section>;
}
