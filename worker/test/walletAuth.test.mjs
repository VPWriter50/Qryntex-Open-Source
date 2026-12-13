import test from "node:test";
import assert from "node:assert/strict";
import { privateKeyToAccount } from "viem/accounts";
import { buildWalletLoginMessage, isWalletAddress, randomHex, recoverWalletSigner, sha256Hex, WALLET_LOGIN_CHAIN_ID } from "../src/walletAuth.mjs";

const owner=privateKeyToAccount("0x0000000000000000000000000000000000000000000000000000000000000001");
const other=privateKeyToAccount("0x0000000000000000000000000000000000000000000000000000000000000002");

test("builds an origin-bound Base Sepolia sign-in message with an expiring nonce",()=>{
 const issuedAt="2026-12-13T00:00:00.000Z",expiresAt="2026-12-13T00:05:00.000Z";
 const message=buildWalletLoginMessage({address:owner.address,origin:"https://vpwriter50.github.io",nonce:"a".repeat(64),issuedAt,expiresAt});
 assert.match(message,/vpwriter50\.github\.io wants you to sign in/);
 assert.match(message,new RegExp("Chain ID: "+WALLET_LOGIN_CHAIN_ID));
 assert.match(message,/Nonce: a{64}/);
 assert.match(message,/Expiration Time: 2026-12-13T00:05:00\.000Z/);
 assert.match(message,new RegExp(owner.address));
});

test("recovers the signer from a valid EIP-191 personal signature",async()=>{
 const message=buildWalletLoginMessage({address:owner.address,origin:"https://vpwriter50.github.io",nonce:randomHex(),issuedAt:new Date().toISOString(),expiresAt:new Date(Date.now()+300000).toISOString()});
 const signature=await owner.signMessage({message});
 assert.equal(await recoverWalletSigner(message,signature),owner.address.toLowerCase());
});

test("rejects a signature from a different wallet",async()=>{
 const message=buildWalletLoginMessage({address:owner.address,origin:"https://vpwriter50.github.io",nonce:randomHex(),issuedAt:new Date().toISOString(),expiresAt:new Date(Date.now()+300000).toISOString()});
 const signature=await other.signMessage({message});
 assert.notEqual(await recoverWalletSigner(message,signature),owner.address.toLowerCase());
});

test("rejects malformed wallet addresses and signatures",async()=>{
 assert.equal(isWalletAddress(owner.address),true);
 assert.equal(isWalletAddress("0x1234"),false);
 await assert.rejects(()=>recoverWalletSigner("login","0x1234"),/signature has an invalid format/);
});

test("generates cryptographically random hex tokens and SHA-256 hashes",async()=>{
 const first=randomHex(32),second=randomHex(32);
 assert.match(first,/^[a-f0-9]{64}$/);
 assert.notEqual(first,second);
 assert.match(await sha256Hex(first),/^[a-f0-9]{64}$/);
 assert.notEqual(await sha256Hex(first),first);
});
