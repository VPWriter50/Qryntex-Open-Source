import { useEffect, useState } from "react";
import { createPublicClient, createWalletClient, custom, defineChain, formatUnits, http, isAddress, parseUnits, type Address } from "viem";
import { AlertTriangle, ArrowDownUp, ArrowUpRight, CheckCircle2, ExternalLink, RefreshCw, ShieldCheck, Wallet, Zap } from "lucide-react";
import { getEvmProvider, getWalletConnection, onWalletChange, type WalletState } from "../lib/evidenceAnchor";

const CHAIN_ID=84532;
const RPC="https://sepolia.base.org";
const FACTORY="0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24" as Address;
const QUOTER="0xC5290058841028F1614F3A6F0F5816cAd0df5E27" as Address;
const ROUTER="0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4" as Address;
const WETH="0x4200000000000000000000000000000000000006" as Address;
const EXPLORER="https://sepolia.basescan.org";
const chain=defineChain({id:CHAIN_ID,name:"Base Sepolia",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:[RPC]}},blockExplorers:{default:{name:"Base Sepolia Explorer",url:EXPLORER}}});
const client=createPublicClient({chain,transport:http(RPC)});
const factoryAbi=[{type:"function",name:"getPool",stateMutability:"view",inputs:[{name:"tokenA",type:"address"},{name:"tokenB",type:"address"},{name:"fee",type:"uint24"}],outputs:[{name:"pool",type:"address"}]}] as const;
const quoterAbi=[{type:"function",name:"quoteExactInputSingle",stateMutability:"nonpayable",inputs:[{name:"params",type:"tuple",components:[
 {name:"tokenIn",type:"address"},{name:"tokenOut",type:"address"},{name:"amountIn",type:"uint256"},{name:"fee",type:"uint24"},{name:"sqrtPriceLimitX96",type:"uint160"}
]}],outputs:[{name:"amountOut",type:"uint256"},{name:"sqrtPriceX96After",type:"uint160"},{name:"initializedTicksCrossed",type:"uint32"},{name:"gasEstimate",type:"uint256"}]}] as const;
const routerAbi=[{type:"function",name:"exactInputSingle",stateMutability:"payable",inputs:[{name:"params",type:"tuple",components:[
 {name:"tokenIn",type:"address"},{name:"tokenOut",type:"address"},{name:"fee",type:"uint24"},{name:"recipient",type:"address"},
 {name:"deadline",type:"uint256"},{name:"amountIn",type:"uint256"},{name:"amountOutMinimum",type:"uint256"},{name:"sqrtPriceLimitX96",type:"uint160"}
]}],outputs:[{name:"amountOut",type:"uint256"}]}] as const;
const tokenAbi=[
 {type:"function",name:"symbol",stateMutability:"view",inputs:[],outputs:[{name:"",type:"string"}]},
 {type:"function",name:"decimals",stateMutability:"view",inputs:[],outputs:[{name:"",type:"uint8"}]},
 {type:"function",name:"balanceOf",stateMutability:"view",inputs:[{name:"owner",type:"address"}],outputs:[{name:"",type:"uint256"}]},
 {type:"function",name:"allowance",stateMutability:"view",inputs:[{name:"owner",type:"address"},{name:"spender",type:"address"}],outputs:[{name:"",type:"uint256"}]},
 {type:"function",name:"approve",stateMutability:"nonpayable",inputs:[{name:"spender",type:"address"},{name:"amount",type:"uint256"}],outputs:[{name:"",type:"bool"}]}
] as const;
type Fee=500|3000|10000;
type Quote={tokenIn:Address;tokenOut:Address;symbolIn:string;symbolOut:string;decimalsIn:number;decimalsOut:number;amountIn:bigint;amountOut:bigint;minimumOut:bigint;balance:bigint;allowance:bigint;fee:Fee;slippageBps:number;pool:Address;gasEstimate:bigint;blockNumber:bigint;quotedAt:string};
type Tx={hash:string;state:"submitted"|"confirmed"|"failed";message:string};
const ZERO="0x0000000000000000000000000000000000000000";
const format=(value:bigint,decimals:number)=>formatUnits(value,decimals);
export default function BaseSepoliaUniswapSwapCockpit(){
 const [wallet,setWallet]=useState<WalletState|null>(null);
 const [tokenIn,setTokenIn]=useState<string>(WETH);
 const [tokenOut,setTokenOut]=useState("");
 const [amount,setAmount]=useState("0.001");
 const [fee,setFee]=useState<Fee>(3000);
 const [slippage,setSlippage]=useState(100);
 const [quote,setQuote]=useState<Quote|null>(null);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [tx,setTx]=useState<Tx|null>(null);
 useEffect(()=>{let active=true,stop=()=>{};const sync=async()=>{try{const current=await getWalletConnection();if(active)setWallet(current)}catch{if(active)setWallet(null)}};void sync();try{stop=onWalletChange(()=>{void sync();if(active){setQuote(null);setTx(null)}})}catch{/* Wallet is optional until the user connects. */}return()=>{active=false;stop()}},[]);
 const connect=async()=>{setBusy(true);setError("");setNotice("");try{const provider=getEvmProvider();await provider.request({method:"eth_requestAccounts"});const current=await getWalletConnection();setWallet(current);if(current?.chainId!==CHAIN_ID)throw new Error("Switch your wallet to Base Sepolia (84532). No transaction was sent.");setNotice("Wallet connected. Swaps and approvals remain separate, user-confirmed testnet transactions.")}catch(e){setError(e instanceof Error?e.message:"Wallet connection failed.")}finally{setBusy(false)}};
 const readQuote=async():Promise<Quote>=>{
  const current=await getWalletConnection();
  if(!current)throw new Error("Connect a wallet before requesting a swap quote.");
  if(current.chainId!==CHAIN_ID)throw new Error("Switch the connected wallet to Base Sepolia (84532). Mainnet swaps are not enabled.");
  if(await client.getChainId()!==CHAIN_ID)throw new Error("Public RPC network mismatch. No quote was accepted.");
  if(!isAddress(tokenIn,{strict:false})||!isAddress(tokenOut,{strict:false}))throw new Error("Enter valid ERC-20 token contract addresses.");
  const input=tokenIn.toLowerCase() as Address,output=tokenOut.toLowerCase() as Address;
  if(input===output)throw new Error("Choose two different token contracts.");
  const [inputCode,outputCode,quoterCode,routerCode,factoryCode]=await Promise.all([
   client.getCode({address:input}),client.getCode({address:output}),client.getCode({address:QUOTER}),client.getCode({address:ROUTER}),client.getCode({address:FACTORY})
  ]);
  if(!inputCode||inputCode==="0x"||!outputCode||outputCode==="0x")throw new Error("One or both token addresses have no contract bytecode on Base Sepolia.");
  if(!quoterCode||quoterCode==="0x"||!routerCode||routerCode==="0x"||!factoryCode||factoryCode==="0x")throw new Error("The official Uniswap V3 Base Sepolia deployment bytecode check failed.");
  const [symbolIn,symbolOut,decimalsInRaw,decimalsOutRaw]=await Promise.all([
   client.readContract({address:input,abi:tokenAbi,functionName:"symbol"}),
   client.readContract({address:output,abi:tokenAbi,functionName:"symbol"}),
   client.readContract({address:input,abi:tokenAbi,functionName:"decimals"}),
   client.readContract({address:output,abi:tokenAbi,functionName:"decimals"})
  ]);
  const decimalsIn=Number(decimalsInRaw),decimalsOut=Number(decimalsOutRaw);
  if(!Number.isInteger(decimalsIn)||decimalsIn<0||decimalsIn>36||!Number.isInteger(decimalsOut)||decimalsOut<0||decimalsOut>36)throw new Error("Token decimals are outside the supported display range.");
  let amountIn:bigint;try{amountIn=parseUnits(amount,decimalsIn)}catch{throw new Error("Enter a valid input amount using the input token's decimal precision.")};
  if(amountIn<=0n)throw new Error("Input amount must be greater than zero.");
  const blockNumber=await client.getBlockNumber();
  const [balance,allowance,pool]=await Promise.all([
   client.readContract({address:input,abi:tokenAbi,functionName:"balanceOf",args:[current.address as Address],blockNumber}),
   client.readContract({address:input,abi:tokenAbi,functionName:"allowance",args:[current.address as Address,ROUTER],blockNumber}),
   client.readContract({address:FACTORY,abi:factoryAbi,functionName:"getPool",args:[input,output,fee],blockNumber})
  ]);
  if(balance<amountIn)throw new Error("The connected wallet does not have enough of the input token for this exact amount.");
  if(pool.toLowerCase()===ZERO)throw new Error("No Uniswap V3 pool exists for this token pair and fee tier on Base Sepolia.");
  const poolCode=await client.getCode({address:pool,blockNumber});
  if(!poolCode||poolCode==="0x")throw new Error("The factory returned a pool address without bytecode.");
  const simulated=await client.simulateContract({address:QUOTER,abi:quoterAbi,functionName:"quoteExactInputSingle",args:[{tokenIn:input,tokenOut:output,amountIn,fee,sqrtPriceLimitX96:0n}],account:current.address as Address,blockNumber});
  const [amountOut,,,gasEstimate]=simulated.result;
  if(amountOut<=0n)throw new Error("The Uniswap quoter returned zero output.");
  const minimumOut=amountOut*BigInt(10000-slippage)/10000n;
  return{tokenIn:input,tokenOut:output,symbolIn,symbolOut,decimalsIn,decimalsOut,amountIn,amountOut,minimumOut,balance,allowance,fee,slippageBps:slippage,pool,gasEstimate,blockNumber,quotedAt:new Date().toISOString()};
 };
 const getQuote=async()=>{setBusy(true);setError("");setNotice("");setTx(null);setQuote(null);try{const next=await readQuote();setQuote(next);setNotice("Quote simulated by the official Uniswap V3 QuoterV2 on Base Sepolia. No transaction was sent.")}catch(e){setError(e instanceof Error?e.message:"A Uniswap quote could not be loaded.")}finally{setBusy(false)}};
 const signAndWait=async(request:unknown,label:string)=>{
  const current=await getWalletConnection();
  if(!current||current.chainId!==CHAIN_ID||!wallet||current.address.toLowerCase()!==wallet.address.toLowerCase())throw new Error("Wallet account or network changed. Reconnect and review again; no transaction was submitted.");
  if(await client.getChainId()!==CHAIN_ID)throw new Error("Public RPC network mismatch. No transaction was submitted.");
  const provider=getEvmProvider();
  const [accounts,chainHex]=await Promise.all([provider.request({method:"eth_accounts"}),provider.request({method:"eth_chainId"})]);
  if(!(accounts as string[])?.[0]||(accounts as string[])[0].toLowerCase()!==current.address.toLowerCase()||Number.parseInt(chainHex as string,16)!==CHAIN_ID)throw new Error("Wallet changed during preflight. No transaction was submitted.");
  const walletClient=createWalletClient({chain,transport:custom(provider as never)});
  const hash=await walletClient.writeContract(request as never);
  setTx({hash,state:"submitted",message:label+" submitted by your wallet. Waiting for a Base Sepolia receipt."});
  const receipt=await client.waitForTransactionReceipt({hash,timeout:120_000});
  if(receipt.status!=="success"){setTx({hash,state:"failed",message:label+" was mined but reverted. The requested state change was not confirmed."});throw new Error(label+" transaction reverted on Base Sepolia.");}
  setTx({hash,state:"confirmed",message:label+" receipt confirmed on Base Sepolia."});
  return hash;
 };
 const approve=async()=>{
  if(!quote)return;setBusy(true);setError("");setNotice("");
  try{
   const current=await getWalletConnection();if(!current||current.chainId!==CHAIN_ID||current.address.toLowerCase()!==wallet?.address.toLowerCase())throw new Error("Connect the same wallet on Base Sepolia before approving.");
   const latest=await client.readContract({address:quote.tokenIn,abi:tokenAbi,functionName:"allowance",args:[current.address as Address,ROUTER]});
   if(latest>=quote.amountIn){setQuote({...quote,allowance:latest});setNotice("The existing allowance already covers this exact input amount. No approval transaction was sent.");return;}
   const approvalAmount=latest>0n?0n:quote.amountIn;
   const approvalLabel=latest>0n?"Allowance reset":"Exact token approval";
   const confirmation=latest>0n?"Reset the existing partial allowance for "+quote.symbolIn+" to zero before setting the exact amount? This does not execute a swap.":"Approve exactly "+format(quote.amountIn,quote.decimalsIn)+" "+quote.symbolIn+" for the official Uniswap V3 Base Sepolia router? This does not execute a swap.";
   if(!window.confirm(confirmation+" Continue to your wallet for final review?"))return;
   const simulation=await client.simulateContract({address:quote.tokenIn,abi:tokenAbi,functionName:"approve",args:[ROUTER,approvalAmount],account:current.address as Address});
   await signAndWait(simulation.request,approvalLabel);
   const updated=await client.readContract({address:quote.tokenIn,abi:tokenAbi,functionName:"allowance",args:[current.address as Address,ROUTER]});
   setQuote({...quote,allowance:updated});setNotice(latest>0n?"Partial allowance reset confirmed. Click approve again to set the exact swap amount.":updated>=quote.amountIn?"Exact approval confirmed. Review a fresh quote before swapping.":"Approval receipt confirmed, but allowance is below the requested amount.");
  }catch(e){setError(e instanceof Error?e.message:"Token approval failed or was rejected.")}finally{setBusy(false)}
 };
 const swap=async()=>{
  if(!quote)return;setBusy(true);setError("");setNotice("");
  try{
   const fresh=await readQuote();setQuote(fresh);
   const current=await getWalletConnection();if(!current||current.chainId!==CHAIN_ID||current.address.toLowerCase()!==wallet?.address.toLowerCase())throw new Error("Connect the same wallet on Base Sepolia before swapping.");
   const allowance=await client.readContract({address:fresh.tokenIn,abi:tokenAbi,functionName:"allowance",args:[current.address as Address,ROUTER]});
   if(allowance<fresh.amountIn){setQuote({...fresh,allowance});throw new Error("The exact input allowance is insufficient. Approve the displayed amount first.");}
   if(!window.confirm("Review Base Sepolia swap: "+format(fresh.amountIn,fresh.decimalsIn)+" "+fresh.symbolIn+" for at least "+format(fresh.minimumOut,fresh.decimalsOut)+" "+fresh.symbolOut+" (slippage "+(fresh.slippageBps/100).toFixed(2)+"%). This submits a testnet transaction. Continue to your wallet for final review?"))return;
   const deadline=BigInt(Math.floor(Date.now()/1000)+300);
   const simulation=await client.simulateContract({address:ROUTER,abi:routerAbi,functionName:"exactInputSingle",args:[{tokenIn:fresh.tokenIn,tokenOut:fresh.tokenOut,fee:fresh.fee,recipient:current.address as Address,deadline,amountIn:fresh.amountIn,amountOutMinimum:fresh.minimumOut,sqrtPriceLimitX96:0n}],account:current.address as Address});
   const hash=await signAndWait(simulation.request,"Uniswap V3 swap");
   setNotice("Swap confirmed on Base Sepolia. Transaction hash: "+hash);
   setQuote(null);
  }catch(e){setError(e instanceof Error?e.message:"Swap failed or was rejected by the wallet.")}finally{setBusy(false)}
 };
 const allowanceReady=Boolean(quote&&quote.allowance>=quote.amountIn);
 return <section className="panel uniswap-swap-cockpit">
  <div className="panel-head"><div><span className="overline">NATIVE DEFI · UNISWAP V3 · BASE SEPOLIA</span><h2>Testnet swap cockpit</h2><p>Get a protocol quote, review slippage and gas, approve an exact amount and submit a simulated swap with your wallet.</p></div><ArrowDownUp size={20}/></div>
  <div className="safety-strip"><ShieldCheck size={14}/> Base Sepolia only · chain ID 84532 · test assets have no intended monetary value. Mainnet swap writes are not implemented.</div>
  <div className="wallet-status-card"><div className="wallet-status-left"><div className={"wallet-status-icon "+(wallet?"connected":"")}><Wallet size={18}/></div><div><b>{wallet?"Wallet detected":"Connect your wallet"}</b><small>{wallet?wallet.address:"Coinbase Wallet or another compatible EVM wallet"}</small></div></div><div className="wallet-status-right">{wallet&&<span className="wallet-chain-chip"><i/> {wallet.chainId===CHAIN_ID?"BASE SEPOLIA":"CHAIN "+wallet.chainId}</span>}<button className="refresh-button" onClick={()=>void connect()} disabled={busy}>{busy?"Connecting…":wallet?"Reconnect":"Connect wallet"}</button></div></div>
  {wallet&&wallet.chainId!==CHAIN_ID&&<div className="callout warning"><AlertTriangle size={15}/><div><b>Switch to Base Sepolia</b><span>Choose Base Sepolia (84532) in your wallet. This cockpit does not switch networks automatically.</span></div></div>}
  <div className="uniswap-swap-form">
   <label>Input token contract<input value={tokenIn} onChange={e=>{setTokenIn(e.target.value.trim());setQuote(null);setTx(null)}} placeholder="0x ERC-20 token address" spellCheck={false}/><small>Default input is Base Sepolia WETH. Only ERC-20 token swaps are supported.</small></label>
   <div className="uniswap-swap-direction"><ArrowDownUp size={16}/></div>
   <label>Output token contract<input value={tokenOut} onChange={e=>{setTokenOut(e.target.value.trim());setQuote(null);setTx(null)}} placeholder="0x Base Sepolia test token address" spellCheck={false}/></label>
   <div className="uniswap-swap-row"><label>Exact input amount<input value={amount} onChange={e=>{setAmount(e.target.value);setQuote(null)}} inputMode="decimal" placeholder="0.001"/></label><label>Pool fee<select value={fee} onChange={e=>{setFee(Number(e.target.value) as Fee);setQuote(null)}}><option value={500}>0.05%</option><option value={3000}>0.30%</option><option value={10000}>1.00%</option></select></label><label>Slippage tolerance<select value={slippage} onChange={e=>{setSlippage(Number(e.target.value));setQuote(null)}}><option value={50}>0.50%</option><option value={100}>1.00%</option><option value={200}>2.00%</option><option value={300}>3.00%</option></select></label></div>
   <button className="refresh-button" onClick={()=>void getQuote()} disabled={busy||!wallet||wallet.chainId!==CHAIN_ID||!tokenOut.trim()||!amount.trim()}><RefreshCw size={14} className={busy?"spin":""}/>{busy?"Requesting quote…":"Get Uniswap quote"}</button>
  </div>
  {error&&<div className="callout warning"><AlertTriangle size={15}/><div><b>Swap action blocked</b><span>{error}</span></div></div>}
  {notice&&<div className="safety-strip"><CheckCircle2 size={14}/>{notice}</div>}
  {quote&&<div className="uniswap-swap-quote">
   <div className="inspection-head"><div><span className="overline">QUOTER V2 · BLOCK {quote.blockNumber.toString()}</span><h3>{format(quote.amountIn,quote.decimalsIn)} {quote.symbolIn} → {format(quote.amountOut,quote.decimalsOut)} {quote.symbolOut}</h3></div><span className={"source-status "+(allowanceReady?"live":"pending")}><i/>{allowanceReady?"ALLOWANCE READY":"APPROVAL NEEDED"}</span></div>
   <div className="approval-metrics"><div><small>ESTIMATED OUTPUT</small><b>{format(quote.amountOut,quote.decimalsOut)} {quote.symbolOut}</b></div><div><small>MINIMUM RECEIVED</small><b>{format(quote.minimumOut,quote.decimalsOut)} {quote.symbolOut}</b></div><div><small>QUOTER GAS ESTIMATE</small><b>{quote.gasEstimate.toString()}</b></div></div>
   <div className="detail-list"><div><span>Input wallet balance</span><b>{format(quote.balance,quote.decimalsIn)} {quote.symbolIn}</b></div><div><span>Router allowance</span><b>{format(quote.allowance,quote.decimalsIn)} {quote.symbolIn}</b></div><div><span>Pool fee</span><b>{(quote.fee/10000).toFixed(2)}%</b></div><div><span>Slippage tolerance</span><b>{(quote.slippageBps/100).toFixed(2)}%</b></div><div><span>Pool contract</span><b className="mono">{quote.pool}</b></div><div><span>Quote time</span><b>{new Date(quote.quotedAt).toLocaleTimeString()}</b></div></div>
   <div className="guide-actions">{!allowanceReady?<button className="secondary-button" onClick={()=>void approve()} disabled={busy}><ShieldCheck size={14}/>{busy?"Approving…":quote.allowance>0n&&quote.allowance<quote.amountIn?"Reset partial allowance":"Approve exact amount"}</button>:<button className="primary-button" onClick={()=>void swap()} disabled={busy}><Zap size={14}/>{busy?"Simulating & submitting…":"Review & swap on Base Sepolia"}</button>}<a className="inline-link" href={EXPLORER+"/address/"+ROUTER} target="_blank" rel="noreferrer">Uniswap router <ExternalLink size={13}/></a></div>
   <p className="panel-source">The quote is a snapshot, not a guaranteed execution price. A fresh quote and transaction simulation are performed before the swap. The router receives only the exact approved input amount. No unlimited approval is requested.</p>
  </div>}
  {tx&&<div className="safety-strip"><CheckCircle2 size={14}/>{tx.message} <a href={EXPLORER+"/tx/"+tx.hash} target="_blank" rel="noreferrer">View transaction <ExternalLink size={12}/></a></div>}
  <div className="safety-strip"><Zap size={14}/> You need Base Sepolia ETH for gas and test ERC-20 tokens with an existing Uniswap V3 pool. Qryntex does not provide faucet tokens or guarantee testnet liquidity. Public RPCs may rate-limit or be unavailable.</div>
  <p className="panel-source"><a className="inline-link" href="https://developers.uniswap.org/docs/protocols/v3/deployments/v3-base-deployments" target="_blank" rel="noreferrer">Official Uniswap Base deployments <ArrowUpRight size={13}/></a> · QuoterV2 and SwapRouter02 addresses are chain-specific.</p>
 </section>;
}
