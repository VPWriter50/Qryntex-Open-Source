import { useCallback, useEffect, useState } from "react";
import { createPublicClient, createWalletClient, custom, defineChain, formatUnits, http, parseUnits, type Address, type Hash } from "viem";
import { AlertTriangle, ArrowUpRight, CheckCircle2, ExternalLink, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import { connectBaseSepoliaWallet, getWalletConnection, getEvmProvider, onWalletChange, type WalletState } from "../lib/evidenceAnchor";

const POOL="0x8bAB6d1b75f19e9eD9fCe8b9BD338844fF79aE27";
const DATA_PROVIDER="0xBc9f5b7E248451CdD7cA54e717a2BFe1F32b566b";
const EXPLORER="https://sepolia-explorer.base.org";
const ADDRESS_BOOK="https://github.com/aave-dao/aave-address-book/blob/main/src/ts/AaveV3BaseSepolia.ts";
const chain=defineChain({id:84532,name:"Base Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://sepolia.base.org"]}},blockExplorers:{default:{name:"Base Sepolia Explorer",url:EXPLORER}}});
const publicClient=createPublicClient({chain,transport:http("https://sepolia.base.org")});
const assets=[
 {symbol:"USDC",address:"0xba50Cd2A20f6DA35D788639E581bca8d0B5d4D5f",decimals:6},
 {symbol:"USDT",address:"0x0a215D8ba66387DCA84B284D18c3B4ec3de6E54a",decimals:6},
 {symbol:"WBTC",address:"0x54114591963CF60EF3aA63bEfD6eC263D98145a4",decimals:8},
 {symbol:"WETH",address:"0x4200000000000000000000000000000000000006",decimals:18},
 {symbol:"cbETH",address:"0xD171b9694f7A2597Ed006D41f7509aaD4B485c4B",decimals:18},
 {symbol:"LINK",address:"0x810D46F9a9027E28F9B01F75E2bdde839dA61115",decimals:18}
] as const;
const poolAbi=[
 {type:"function",name:"supply",stateMutability:"nonpayable",inputs:[{name:"asset",type:"address"},{name:"amount",type:"uint256"},{name:"onBehalfOf",type:"address"},{name:"referralCode",type:"uint16"}],outputs:[]},
 {type:"function",name:"withdraw",stateMutability:"nonpayable",inputs:[{name:"asset",type:"address"},{name:"amount",type:"uint256"},{name:"to",type:"address"}],outputs:[{name:"",type:"uint256"}]},
 {type:"function",name:"borrow",stateMutability:"nonpayable",inputs:[{name:"asset",type:"address"},{name:"amount",type:"uint256"},{name:"interestRateMode",type:"uint256"},{name:"referralCode",type:"uint16"},{name:"onBehalfOf",type:"address"}],outputs:[]},
 {type:"function",name:"repay",stateMutability:"nonpayable",inputs:[{name:"asset",type:"address"},{name:"amount",type:"uint256"},{name:"interestRateMode",type:"uint256"},{name:"onBehalfOf",type:"address"}],outputs:[{name:"",type:"uint256"}]},
 {type:"function",name:"setUserUseReserveAsCollateral",stateMutability:"nonpayable",inputs:[{name:"asset",type:"address"},{name:"useAsCollateral",type:"bool"}],outputs:[]},
 {type:"function",name:"getUserAccountData",stateMutability:"view",inputs:[{name:"user",type:"address"}],outputs:[{name:"totalCollateralBase",type:"uint256"},{name:"totalDebtBase",type:"uint256"},{name:"availableBorrowsBase",type:"uint256"},{name:"currentLiquidationThreshold",type:"uint256"},{name:"ltv",type:"uint256"},{name:"healthFactor",type:"uint256"}]}
] as const;
const dataProviderAbi=[
 {type:"function",name:"getUserReserveData",stateMutability:"view",inputs:[{name:"asset",type:"address"},{name:"user",type:"address"}],outputs:[
  {name:"currentATokenBalance",type:"uint256"},{name:"currentStableDebt",type:"uint256"},{name:"currentVariableDebt",type:"uint256"},{name:"principalStableDebt",type:"uint256"},{name:"scaledVariableDebt",type:"uint256"},{name:"stableBorrowRate",type:"uint256"},{name:"liquidityRate",type:"uint256"},{name:"stableRateLastUpdated",type:"uint40"},{name:"usageAsCollateralEnabled",type:"bool"}
 ]},
 {type:"function",name:"getReserveConfigurationData",stateMutability:"view",inputs:[{name:"asset",type:"address"}],outputs:[
  {name:"decimals",type:"uint256"},{name:"ltv",type:"uint256"},{name:"liquidationThreshold",type:"uint256"},{name:"liquidationBonus",type:"uint256"},{name:"reserveFactor",type:"uint256"},{name:"usageAsCollateralEnabled",type:"bool"},{name:"borrowingEnabled",type:"bool"},{name:"stableBorrowRateEnabled",type:"bool"},{name:"isActive",type:"bool"},{name:"isFrozen",type:"bool"}
 ]},
 {type:"function",name:"getPaused",stateMutability:"view",inputs:[{name:"asset",type:"address"}],outputs:[{name:"isPaused",type:"bool"}]}
] as const;
const tokenAbi=[
 {type:"function",name:"balanceOf",stateMutability:"view",inputs:[{name:"account",type:"address"}],outputs:[{name:"",type:"uint256"}]},
 {type:"function",name:"allowance",stateMutability:"view",inputs:[{name:"owner",type:"address"},{name:"spender",type:"address"}],outputs:[{name:"",type:"uint256"}]},
 {type:"function",name:"approve",stateMutability:"nonpayable",inputs:[{name:"spender",type:"address"},{name:"amount",type:"uint256"}],outputs:[{name:"",type:"bool"}]}
] as const;
type Asset=typeof assets[number];
type Operation="supply"|"withdraw"|"borrow"|"repay"|"collateral-on"|"collateral-off";
type ReserveSnapshot={supply:bigint;stableDebt:bigint;variableDebt:bigint;collateral:boolean;walletBalance:bigint;allowance:bigint;borrowingEnabled:boolean;active:boolean;paused:boolean};
type TxRecord={hash:Hash;label:string;status:"confirmed"|"failed"|"pending"};
const assetAddress=(a:Asset)=>a.address as Address;
export default function AaveTestnetLab(){
 const [wallet,setWallet]=useState<WalletState|null>(null);
 const [assetSymbol,setAssetSymbol]=useState<string>("USDC");
 const [operation,setOperation]=useState<Operation>("supply");
 const [amount,setAmount]=useState("10");
 const [snapshot,setSnapshot]=useState<ReserveSnapshot|null>(null);
 const [healthFactor,setHealthFactor]=useState<string|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [txs,setTxs]=useState<TxRecord[]>([]);
 const selected=assets.find(a=>a.symbol===assetSymbol)??assets[0];
 const chainReady=wallet?.chainId===84532;
 const refresh=useCallback(async(address:string)=>{
  const asset=assetAddress(selected),user=address as Address;
  const [code,poolCode,dataCode]=await Promise.all([publicClient.getCode({address:asset}),publicClient.getCode({address:POOL as Address}),publicClient.getCode({address:DATA_PROVIDER as Address})]);
  if(!code||code==="0x"||!poolCode||poolCode==="0x"||!dataCode||dataCode==="0x")throw new Error("Aave testnet reserve or Pool contract bytecode could not be verified.");
  const [reserveData,walletBalance,allowance,config,paused,account]=await Promise.all([
   publicClient.readContract({address:DATA_PROVIDER as Address,abi:dataProviderAbi,functionName:"getUserReserveData",args:[asset,user]}),
   publicClient.readContract({address:asset,abi:tokenAbi,functionName:"balanceOf",args:[user]}),
   publicClient.readContract({address:asset,abi:tokenAbi,functionName:"allowance",args:[user,POOL as Address]}),
   publicClient.readContract({address:DATA_PROVIDER as Address,abi:dataProviderAbi,functionName:"getReserveConfigurationData",args:[asset]}),
   publicClient.readContract({address:DATA_PROVIDER as Address,abi:dataProviderAbi,functionName:"getPaused",args:[asset]}),
   publicClient.readContract({address:POOL as Address,abi:poolAbi,functionName:"getUserAccountData",args:[user]})
  ]);
  const [supply,stableDebt,variableDebt,,,,,,collateral]=reserveData;
  const [, , , , , , borrowingEnabled, , isActive, isFrozen]=config;
  setSnapshot({supply,stableDebt,variableDebt,collateral,walletBalance,allowance,borrowingEnabled,active:isActive&&!isFrozen,paused});
  setHealthFactor(account[1]>0n?Number(formatUnits(account[5],18)).toFixed(4):null);
 },[selected]);
 useEffect(()=>{
  let active=true;
  const sync=async()=>{try{const current=await getWalletConnection();if(active){setWallet(current);if(current?.chainId===84532)await refresh(current.address)}}catch(e){if(active)setError(e instanceof Error?e.message:"Wallet state unavailable.")}};
  void sync();let stop=()=>{};
  try{stop=onWalletChange(()=>{void getWalletConnection().then(current=>{if(active){setWallet(current);setSnapshot(null);setHealthFactor(null);if(current?.chainId===84532)void refresh(current.address)}}).catch(()=>{if(active){setWallet(null);setSnapshot(null)}})})}catch{/* Wallet is optional. */}
  return()=>{active=false;stop()};
 },[refresh]);
 const connect=async()=>{
  setBusy(true);setError("");setNotice("");
  try{const current=await connectBaseSepoliaWallet();setWallet(current);await refresh(current.address);setNotice("Connected to Base Sepolia. All Aave actions remain testnet-only and require wallet confirmation.")}catch(e){setError(e instanceof Error?e.message:"Wallet connection failed.")}finally{setBusy(false)}
 };
 const read=async()=>{
  if(!wallet||!chainReady){setError("Connect a wallet on Base Sepolia first.");return}
  setBusy(true);setError("");setNotice("");
  try{await refresh(wallet.address);setNotice("Aave reserve, wallet balance and position data refreshed from Base Sepolia.")}catch(e){setError(e instanceof Error?e.message:"Could not refresh the Aave testnet position.")}finally{setBusy(false)}
 };
 const send=async(label:string,address:Address,abi:typeof poolAbi|typeof tokenAbi,functionName:string,args:readonly unknown[],account:Address)=>{
  const activeWallet=await getWalletConnection();
  if(!activeWallet||activeWallet.chainId!==84532||activeWallet.address.toLowerCase()!==account.toLowerCase())throw new Error("Wallet changed away from Base Sepolia or the active account changed. No transaction was submitted.");
  if(await publicClient.getChainId()!==84532)throw new Error("Public RPC network mismatch. No transaction was submitted.");
  const simulation=await publicClient.simulateContract({address,abi:abi as never,functionName:functionName as never,args:args as never,account});
  const beforeSend=await getWalletConnection();
  if(!beforeSend||beforeSend.chainId!==84532||beforeSend.address.toLowerCase()!==account.toLowerCase())throw new Error("Wallet changed during transaction preflight. No transaction was submitted.");
  const walletClient=createWalletClient({chain,transport:custom(getEvmProvider() as never)});
  const hash=await walletClient.writeContract(simulation.request as never) as Hash;
  setTxs(current=>[{hash,label,status:"pending"},...current].slice(0,5));
  const receipt=await publicClient.waitForTransactionReceipt({hash,timeout:120000});
  if(receipt.status!=="success"){setTxs(current=>current.map(tx=>tx.hash===hash?{...tx,status:"failed"}:tx));throw new Error(label+" transaction reverted on Base Sepolia.")}
  setTxs(current=>current.map(tx=>tx.hash===hash?{...tx,status:"confirmed"}:tx));
  return hash;
 };
 const execute=async()=>{
  if(!wallet||!chainReady){setError("Connect a wallet on Base Sepolia before using the lending lab.");return}
  if(!window.confirm("Base Sepolia testnet only. Review the selected Aave action and approve each transaction in your wallet. No Base Mainnet transaction is possible from this tool. Continue?"))return;
  setBusy(true);setError("");setNotice("");setTxs([]);
  try{
   const current=await getWalletConnection();
   if(!current||current.chainId!==84532||current.address.toLowerCase()!==wallet.address.toLowerCase())throw new Error("Wallet account or network changed. Reconnect and refresh before retrying.");
   const user=current.address as Address,asset=assetAddress(selected);
   const [poolCode,dataCode,tokenCode]=await Promise.all([publicClient.getCode({address:POOL as Address}),publicClient.getCode({address:DATA_PROVIDER as Address}),publicClient.getCode({address:asset})]);
   if(!poolCode||poolCode==="0x"||!dataCode||dataCode==="0x"||!tokenCode||tokenCode==="0x")throw new Error("Aave contract bytecode verification failed. No transaction was sent.");
   const [config,paused]=await Promise.all([
    publicClient.readContract({address:DATA_PROVIDER as Address,abi:dataProviderAbi,functionName:"getReserveConfigurationData",args:[asset]}),
    publicClient.readContract({address:DATA_PROVIDER as Address,abi:dataProviderAbi,functionName:"getPaused",args:[asset]})
   ]);
   const [, , , , , collateralEnabled, borrowingEnabled, , isActive, isFrozen]=config;
   if(operation==="collateral-on"&&!collateralEnabled)throw new Error("Collateral use is disabled for this reserve.");
   if(!isActive||isFrozen||paused)throw new Error("This Aave reserve is inactive, frozen or paused. The action is blocked.");
   const amountRaw=operation==="collateral-on"||operation==="collateral-off"?0n:parseUnits(amount,selected.decimals);
   if(operation!=="collateral-on"&&operation!=="collateral-off"&&amountRaw<=0n)throw new Error("Enter a positive amount.");
   if(operation==="borrow"&&!borrowingEnabled)throw new Error("Borrowing is not enabled for this reserve.");
   if(operation==="supply"||operation==="repay"){
    const balance=await publicClient.readContract({address:asset,abi:tokenAbi,functionName:"balanceOf",args:[user]});
    if(balance<amountRaw)throw new Error("Wallet token balance is lower than the requested amount. No transaction was sent.");
    const allowance=await publicClient.readContract({address:asset,abi:tokenAbi,functionName:"allowance",args:[user,POOL as Address]});
    if(allowance<amountRaw){
     await send("Exact token approval",asset,tokenAbi,"approve",[POOL as Address,amountRaw],user);
     const after=await publicClient.readContract({address:asset,abi:tokenAbi,functionName:"allowance",args:[user,POOL as Address]});
     if(after<amountRaw)throw new Error("Approval transaction confirmed but allowance is still insufficient. Lending action stopped.");
    }
   }
   if(operation==="supply")await send("Supply "+selected.symbol,POOL as Address,poolAbi,"supply",[asset,amountRaw,user,0],user);
   else if(operation==="withdraw")await send("Withdraw "+selected.symbol,POOL as Address,poolAbi,"withdraw",[asset,amountRaw,user],user);
   else if(operation==="borrow")await send("Borrow "+selected.symbol,POOL as Address,poolAbi,"borrow",[asset,amountRaw,2n,0,user],user);
   else if(operation==="repay")await send("Repay "+selected.symbol,POOL as Address,poolAbi,"repay",[asset,amountRaw,2n,user],user);
   else await send(operation==="collateral-on"?"Enable collateral":"Disable collateral",POOL as Address,poolAbi,"setUserUseReserveAsCollateral",[asset,operation==="collateral-on"],user);
   await refresh(user);
   setNotice("Aave testnet action confirmed. Review the transaction record and refreshed position below.");
  }catch(e){setError(e instanceof Error?e.message:"Aave testnet action failed or was rejected by the wallet.")}finally{setBusy(false)}
 };
 const operations:{value:Operation;label:string}[]=[{value:"supply",label:"Supply"},{value:"withdraw",label:"Withdraw"},{value:"borrow",label:"Borrow · variable rate"},{value:"repay",label:"Repay · variable debt"},{value:"collateral-on",label:"Enable as collateral"},{value:"collateral-off",label:"Disable collateral"}];
 const amountRequired=operation!=="collateral-on"&&operation!=="collateral-off";
 return <section className="panel aave-testnet-lab">
  <div className="panel-head"><div><span className="overline">NATIVE DEFI · AAVE V3 · BASE SEPOLIA</span><h2>Aave lending lab</h2><p>Supply, withdraw, borrow, repay and manage collateral on Aave's Base Sepolia test market using faucet-funded test assets.</p></div><ShieldCheck size={19}/></div>
  <div className="safety-strip"><AlertTriangle size={15}/> TESTNET ONLY · CHAIN 84532 · No mainnet addresses, funds or transactions are used by this lab. Test tokens and test ETH have no intended monetary value.</div>
  <div className="wallet-status-card"><div className="wallet-status-left"><div className={"wallet-status-icon "+(wallet?"connected":"")}><Wallet size={18}/></div><div><b>{wallet?"Wallet connected":"Connect Base Sepolia wallet"}</b><small>{wallet?wallet.address:"Compatible EVM wallet required."}</small></div></div><div className="wallet-status-right">{wallet&&<span className="wallet-chain-chip"><i/> {wallet.chainId===84532?"Base Sepolia":"Chain "+wallet.chainId}</span>}<button className="refresh-button" onClick={()=>void connect()} disabled={busy}>{busy?"Connecting…":wallet?"Reconnect / switch":"Connect / switch to Base Sepolia"}</button></div></div>
  <div className="aave-lab-form"><label>Reserve asset</label><select value={assetSymbol} onChange={e=>{setAssetSymbol(e.target.value);setSnapshot(null)}}>{assets.map(a=><option key={a.symbol} value={a.symbol}>{a.symbol}</option>)}</select><label>Action</label><select value={operation} onChange={e=>setOperation(e.target.value as Operation)}>{operations.map(op=><option key={op.value} value={op.value}>{op.label}</option>)}</select>{amountRequired&&<><label>Amount ({selected.symbol})</label><input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Enter amount" inputMode="decimal"/></>}<div className="aave-lab-actions"><button className="secondary-button" onClick={()=>void read()} disabled={busy||!chainReady}><RefreshCw size={14}/> Refresh position</button><button className="refresh-button" onClick={()=>void execute()} disabled={busy||!chainReady}>{busy?"Processing…":"Review & execute on testnet"}</button></div></div>
  {snapshot&&<div className="aave-summary"><article><small>YOUR SUPPLIED</small><strong>{formatUnits(snapshot.supply,selected.decimals)} {selected.symbol}</strong><span>{snapshot.collateral?"Collateral enabled":"Not enabled as collateral"}</span></article><article><small>VARIABLE DEBT</small><strong>{formatUnits(snapshot.variableDebt,selected.decimals)} {selected.symbol}</strong><span>Stable debt: {formatUnits(snapshot.stableDebt,selected.decimals)}</span></article><article><small>WALLET BALANCE</small><strong>{formatUnits(snapshot.walletBalance,selected.decimals)} {selected.symbol}</strong><span>Allowance to Aave Pool: {formatUnits(snapshot.allowance,selected.decimals)}</span></article></div>}
  {snapshot&&<div className="detail-list"><div><span>Borrowing enabled</span><b>{snapshot.borrowingEnabled?"Yes":"No"}</b></div><div><span>Reserve active</span><b>{snapshot.active&&!snapshot.paused?"Yes":"No / paused"}</b></div><div><span>Aave health factor</span><b>{healthFactor??"No active debt"}</b></div></div>}
  {error&&<div className="callout warning"><AlertTriangle size={15}/><div><b>Action blocked or failed</b><span>{error}</span></div></div>}
  {notice&&<div className="safety-strip"><CheckCircle2 size={15}/>{notice}</div>}
  {txs.length>0&&<div className="aave-lab-transactions"><b>Transaction lifecycle</b>{txs.map(tx=><div key={tx.hash}><span>{tx.label}</span><b className={tx.status==="confirmed"?"positive":tx.status==="failed"?"negative":""}>{tx.status.toUpperCase()}</b><a href={EXPLORER+"/tx/"+tx.hash} target="_blank" rel="noreferrer">Explorer <ExternalLink size={12}/></a></div>)}</div>}
  <p className="panel-source">Aave V3 Base Sepolia Pool {POOL} · Data Provider {DATA_PROVIDER} · <a href={ADDRESS_BOOK} target="_blank" rel="noreferrer">Official Aave DAO address book</a>. Exact-amount token approvals only; each approval and lending transaction requires a separate wallet confirmation. Borrowing uses variable rate mode. Actions are simulated before wallet submission and remain Base Sepolia-only.</p>
 </section>;
}
