import { useEffect, useState } from "react";
import { decodeAbiParameters, encodeDeployData, toFunctionSelector, type Abi, type Hex } from "viem";
import { CheckCircle2, CircleAlert, ExternalLink, ShieldCheck, Wallet } from "lucide-react";
import { connectBaseSepoliaWallet, getEvmProvider, getWalletConnection, type WalletState } from "../lib/evidenceAnchor";

type Artifact = { contractName: string; compiler: string; abi: Abi; bytecode: Hex };
type Deployment = { token?: string; escrow?: string; evidence?: string; tokenTx?: string; escrowTx?: string; evidenceTx?: string };
type Receipt = { status?: string; contractAddress?: string | null; transactionHash?: string };
type Provider = { request(args: { method: string; params?: unknown[] }): Promise<unknown> };
const KEY = "qryntex.browser-deployments.base-sepolia.v1";
const EXPLORER = "https://sepolia-explorer.base.org";
const short = (value?: string) => value ? value.slice(0, 10) + "…" + value.slice(-8) : "Not deployed";
const addressOk = (value?: string): value is string => Boolean(value && /^0x[0-9a-fA-F]{40}$/.test(value));
const hashOk = (value: unknown): value is string => typeof value === "string" && /^0x[0-9a-fA-F]{64}$/.test(value);

export default function BaseSepoliaDeploymentConsole() {
  const [wallet, setWallet] = useState<WalletState | null>(null);
  const [artifacts, setArtifacts] = useState<Record<string, Artifact>>({});
  const [deployment, setDeployment] = useState<Deployment>({});
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [artifactError, setArtifactError] = useState("");

  useEffect(() => {
    void getWalletConnection().then(setWallet).catch(() => setWallet(null));
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setDeployment(JSON.parse(saved) as Deployment);
    } catch { /* Local records are optional and never affect chain state. */ }
    const base = import.meta.env.BASE_URL + "contracts/";
    const names = ["qryntex-test-token.json", "qryntex-settlement-escrow.json", "evidence-anchor.json"];
    void Promise.all(names.map(async name => {
      const response = await fetch(base + name);
      if (!response.ok) throw new Error("Deployment artifact unavailable: " + name);
      return await response.json() as Artifact;
    })).then(items => {
      setArtifacts({
        token: items[0],
        escrow: items[1],
        evidence: items[2],
      });
    }).catch(e => setArtifactError(e instanceof Error ? e.message : "Could not load compiled contract artifacts."));
  }, []);

  const connect = async () => {
    setBusy("connect"); setError(""); setNotice("");
    try {
      const current = await connectBaseSepoliaWallet();
      setWallet(current);
      setNotice("Wallet connected on Base Sepolia. No transaction was sent.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Wallet connection failed.");
    } finally { setBusy(""); }
  };

  const persist = (next: Deployment) => {
    setDeployment(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); }
    catch { setNotice("Deployment confirmed on-chain, but this browser could not save the local address record. Copy the address and transaction hash."); }
  };

  const deploy = async (kind: "token" | "escrow" | "evidence") => {
    setBusy(kind); setError(""); setNotice("");
    let failedReceipt = false;
    try {
      const p = getEvmProvider() as unknown as Provider;
      const currentWallet = await getWalletConnection();
      if (!currentWallet || currentWallet.chainId !== 84532) throw new Error("Connect the dedicated test wallet on Base Sepolia (84532) first.");
      if (!wallet || currentWallet.address.toLowerCase() !== wallet.address.toLowerCase()) throw new Error("The active wallet changed. Reconnect before deploying.");
      const accounts = await p.request({ method: "eth_accounts" }) as string[];
      const chainHex = await p.request({ method: "eth_chainId" }) as string;
      if (Number.parseInt(chainHex, 16) !== 84532 || !accounts?.[0] || accounts[0].toLowerCase() !== currentWallet.address.toLowerCase()) {
        throw new Error("Wallet account or network changed. No transaction was sent.");
      }
      const artifact = artifacts[kind];
      if (!artifact?.bytecode || !Array.isArray(artifact.abi)) throw new Error("Compiled deployment artifact is not available. Refresh the testnet app after its build finishes.");
      let data: Hex;
      if (kind === "token") {
        data = encodeDeployData({
          abi: artifact.abi,
          bytecode: artifact.bytecode,
          args: ["Qryntex Test Token", "QRYN", 1_000_000n * 10n ** 18n, 10_000_000n * 10n ** 18n],
        });
      } else if (kind === "escrow") {
        if (!addressOk(deployment.token)) throw new Error("Deploy and verify the QRYN test token first.");
        const tokenCode = await p.request({ method: "eth_getCode", params: [deployment.token, "latest"] }) as string;
        if (!tokenCode || tokenCode === "0x") throw new Error("Saved QRYN token address has no Base Sepolia bytecode.");
        const call = async (selector: string) => await p.request({ method: "eth_call", params: [{ to: deployment.token, data: selector }, "latest"] }) as Hex;
        const [nameData, symbolData, decimalsData, capData] = await Promise.all([call("0x06fdde03"), call("0x95d89b41"), call("0x313ce567"), call(toFunctionSelector("maxSupply()"))]);
        const [tokenName] = decodeAbiParameters([{ type: "string" }], nameData);
        const [tokenSymbol] = decodeAbiParameters([{ type: "string" }], symbolData);
        const [tokenDecimals] = decodeAbiParameters([{ type: "uint8" }], decimalsData);
        const [tokenCap] = decodeAbiParameters([{ type: "uint256" }], capData);
        if (tokenName !== "Qryntex Test Token" || tokenSymbol !== "QRYN" || tokenDecimals !== 18n || tokenCap !== 10_000_000n * 10n ** 18n) throw new Error("The saved token address does not match the expected Qryntex QRYN test-token profile.");
        data = encodeDeployData({ abi: artifact.abi, bytecode: artifact.bytecode, args: [deployment.token as Hex] });
      } else {
        data = encodeDeployData({ abi: artifact.abi, bytecode: artifact.bytecode });
      }
      const request = { from: currentWallet.address, data, value: "0x0" };
      await p.request({ method: "eth_estimateGas", params: [request] });
      setNotice("Review the contract creation, network and estimated gas in your wallet. Nothing is deployed until you approve.");
      const txHash = await p.request({ method: "eth_sendTransaction", params: [request] });
      if (!hashOk(txHash)) throw new Error("Wallet did not return a valid transaction hash.");
      const pending = { ...deployment };
      if (kind === "token") pending.tokenTx = txHash;
      if (kind === "escrow") pending.escrowTx = txHash;
      if (kind === "evidence") pending.evidenceTx = txHash;
      persist(pending);
      setNotice("Deployment transaction submitted. Waiting for the Base Sepolia receipt…");
      let receipt: Receipt | null = null;
      for (let i = 0; i < 60; i++) {
        await new Promise(resolve => setTimeout(resolve, 3000));
        const result = await p.request({ method: "eth_getTransactionReceipt", params: [txHash] }) as Receipt | null;
        if (result) { receipt = result; break; }
      }
      if (!receipt) {
        setNotice("Transaction is still pending. Check the explorer before retrying; do not submit a duplicate deployment.");
        return;
      }
      const deployedAddress = receipt.contractAddress;
      if (receipt.status !== "0x1" || typeof deployedAddress !== "string" || !addressOk(deployedAddress)) {
        failedReceipt = true;
        throw new Error("Deployment receipt did not confirm a successful contract creation. Inspect the transaction before retrying.");
      }
      const next = { ...deployment };
      if (kind === "token") { next.token = deployedAddress; next.tokenTx = txHash; }
      if (kind === "escrow") { next.escrow = deployedAddress; next.escrowTx = txHash; }
      if (kind === "evidence") { next.evidence = deployedAddress; next.evidenceTx = txHash; }
      persist(next);
      setNotice(kind.toUpperCase() + " contract deployment confirmed on Base Sepolia.");
    } catch (e) {
      if (failedReceipt) {
        const retryable = { ...deployment };
        if (kind === "token") delete retryable.tokenTx;
        if (kind === "escrow") delete retryable.escrowTx;
        if (kind === "evidence") delete retryable.evidenceTx;
        persist(retryable);
      }
      setError(e instanceof Error ? e.message : "Deployment failed or was rejected by the wallet.");
    } finally { setBusy(""); }
  };

  const deployedRow = (label: string, address?: string, tx?: string) => (
    <div className="detail-list">
      <div><span>{label}</span><b className="mono">{address ? short(address) : "Not deployed"}</b></div>
      {address && <div><span>Contract address</span><b className="mono">{address}</b></div>}
      {tx && <div><span>Transaction</span><b><a href={EXPLORER + "/tx/" + tx} target="_blank" rel="noreferrer">{short(tx)} <ExternalLink size={12}/></a></b></div>}
      {address && <div><span>Explorer</span><b><a href={EXPLORER + "/address/" + address} target="_blank" rel="noreferrer">Inspect contract <ExternalLink size={12}/></a></b></div>}
    </div>
  );

  return <section className="panel">
    <div className="panel-head"><div><span className="overline">OWNER-CONTROLLED DEPLOYMENT · BASE SEPOLIA</span><h2>Browser deployment console</h2><p>Deploy the three test contracts from your browser wallet. Each contract is a separate transaction and requires your explicit wallet approval.</p></div><Wallet size={20}/></div>
    <div className="safety-strip"><ShieldCheck size={15}/> Base Sepolia only · chain ID 84532 · no private keys leave your wallet · no mainnet deployment path.</div>
    <div className="detail-list"><div><span>Connected wallet</span><b className="mono">{wallet?.address ?? "Not connected"}</b></div><div><span>Network</span><b>{wallet?.chainId === 84532 ? "Base Sepolia · 84532" : wallet ? "Wrong network · " + wallet.chainId : "Not connected"}</b></div></div>
    <div className="token-form-row"><button type="button" onClick={() => void connect()} disabled={Boolean(busy)}>{busy === "connect" ? "Connecting…" : "Connect / switch wallet"}</button><a className="inline-link" href="https://portal.cdp.coinbase.com/products/faucet" target="_blank" rel="noreferrer">Get Base Sepolia test ETH <ExternalLink size={13}/></a></div>
    {artifactError && <div className="callout warning"><CircleAlert size={16}/><div><b>Deployment files not ready</b><span>{artifactError}</span></div></div>}
    {error && <div className="callout warning"><CircleAlert size={16}/><div><b>Deployment blocked</b><span>{error}</span></div></div>}
    {notice && <div className="safety-strip"><CheckCircle2 size={15}/>{notice}</div>}
    <div className="token-operation-grid">
      <article className="inspector-form"><b>1 · QRYN test token</b><p>Deploys 1,000,000 QRYN initial supply, 10,000,000 QRYN immutable cap, 18 decimals. No monetary value.</p>{deployedRow("QRYN", deployment.token, deployment.tokenTx)}<button type="button" onClick={() => void deploy("token")} disabled={Boolean(busy) || !wallet || !artifacts.token || Boolean(deployment.token) || Boolean(deployment.tokenTx)}>{busy === "token" ? "Waiting for wallet / receipt…" : deployment.token ? "Token deployed" : deployment.tokenTx ? "Deployment submitted — inspect receipt" : "Review & deploy QRYN"}</button></article>
      <article className="inspector-form"><b>2 · Settlement escrow</b><p>Constructor permanently fixes the QRYN token address. Deploy only after QRYN is confirmed.</p>{deployedRow("Escrow", deployment.escrow, deployment.escrowTx)}<button type="button" onClick={() => void deploy("escrow")} disabled={Boolean(busy) || !wallet || !artifacts.escrow || !addressOk(deployment.token) || Boolean(deployment.escrow) || Boolean(deployment.escrowTx)}>{busy === "escrow" ? "Waiting for wallet / receipt…" : deployment.escrow ? "Escrow deployed" : deployment.escrowTx ? "Deployment submitted — inspect receipt" : "Review & deploy escrow"}</button></article>
      <article className="inspector-form"><b>3 · EvidenceAnchor</b><p>Deploys the evidence-hash registry. Never anchor personal, confidential or sensitive source content.</p>{deployedRow("EvidenceAnchor", deployment.evidence, deployment.evidenceTx)}<button type="button" onClick={() => void deploy("evidence")} disabled={Boolean(busy) || !wallet || !artifacts.evidence || Boolean(deployment.evidence) || Boolean(deployment.evidenceTx)}>{busy === "evidence" ? "Waiting for wallet / receipt…" : deployment.evidence ? "EvidenceAnchor deployed" : deployment.evidenceTx ? "Deployment submitted — inspect receipt" : "Review & deploy EvidenceAnchor"}</button></article>
    </div>
    <p className="table-note">A confirmed transaction proves contract creation on this testnet, not contract safety or an audit. The experimental escrow has no dispute resolution, delivery oracle, timeout refund or production protections. Test assets have no monetary value. Save the three addresses and receipts outside this browser as well.</p>
  </section>;
}
