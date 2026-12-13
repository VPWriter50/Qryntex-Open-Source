import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.mjs";
import { privateKeyToAccount } from "viem/accounts";

const origin="https://vpwriter50.github.io";
const account=privateKeyToAccount("0x0000000000000000000000000000000000000000000000000000000000000003");

class AuthMemoryDB {
  nonces=new Map(); sessions=new Map();
  prepare(sql){
    const db=this;let args=[];
    return {
      bind(...values){args=values;return this},
      async first(){
        if(sql.includes("SELECT COUNT(*) AS total FROM wallet_auth_nonces"))return{total:[...db.nonces.values()].filter(x=>x.wallet_address===args[0]&&x.created_at>args[1]).length};
        if(sql.includes("SELECT * FROM wallet_auth_nonces")){const row=db.nonces.get(args[0]);return row&&row.wallet_address===args[1]&&row.origin===args[2]&&row.chain_id===args[3]&&!row.consumed_at&&row.expires_at>args[4]?row:null;}
        if(sql.includes("UPDATE wallet_auth_nonces SET attempts")){const row=db.nonces.get(args[0]);if(!row||row.consumed_at||row.expires_at<=args[1]||row.attempts>=5)return null;row.attempts++;return{attempts:row.attempts};}
        if(sql.includes("UPDATE wallet_auth_nonces SET consumed_at")){const row=db.nonces.get(args[1]);if(!row||row.consumed_at||row.expires_at<=args[2])return null;row.consumed_at=args[0];return{id:row.id};}
        if(sql.includes("SELECT id,wallet_address,origin,chain_id,expires_at FROM wallet_auth_sessions"))return[...db.sessions.values()].find(x=>x.token_hash===args[0]&&!x.revoked_at&&x.expires_at>args[1])||null;
        return null;
      },
      async run(){
        if(sql.includes("INSERT INTO wallet_auth_nonces")){const [id,wallet_address,nonce_hash,message_text,origin,chain_id,issued_at,expires_at,created_at]=args;db.nonces.set(id,{id,wallet_address,nonce_hash,message_text,origin,chain_id,issued_at,expires_at,created_at,consumed_at:null,attempts:0});}
        else if(sql.includes("INSERT INTO wallet_auth_sessions")){const [id,wallet_address,token_hash,origin,chain_id,created_at,expires_at,last_seen_at]=args;db.sessions.set(id,{id,wallet_address,token_hash,origin,chain_id,created_at,expires_at,last_seen_at,revoked_at:null});}
        else if(sql.includes("UPDATE wallet_auth_sessions SET last_seen_at")){const row=db.sessions.get(args[1]);if(row)row.last_seen_at=args[0];}
        else if(sql.includes("UPDATE wallet_auth_sessions SET revoked_at")){const row=db.sessions.get(args[1]);if(row)row.revoked_at=args[0];}
        return{meta:{changes:1}};
      }
    };
  }
}
const request=(path,body,headers={})=>new Request("https://qryntex-worker.example"+path,{method:"POST",headers:{origin,"content-type":"application/json",...headers},body:JSON.stringify(body)});

test("wallet auth nonce endpoint is closed without provisioned D1",async()=>{
 const response=await worker.fetch(request("/v1/auth/nonce",{address:account.address,chainId:84532}),{ALLOWED_ORIGINS:origin});
 assert.equal(response.status,503);
});

test("wallet auth rejects untrusted origins before database access",async()=>{
 const response=await worker.fetch(new Request("https://qryntex-worker.example/v1/auth/nonce",{method:"POST",headers:{origin:"https://attacker.example","content-type":"application/json"},body:JSON.stringify({address:account.address,chainId:84532})}),{ALLOWED_ORIGINS:origin,DB:{prepare(){throw new Error("D1 must not be touched")}}});
 assert.equal(response.status,403);
});

test("wallet login verifies a one-time signature and issues a revocable server session",async()=>{
 const DB=new AuthMemoryDB(),env={ALLOWED_ORIGINS:origin,DB};
 const challengeResponse=await worker.fetch(request("/v1/auth/nonce",{address:account.address,chainId:84532}),env);
 assert.equal(challengeResponse.status,200);
 const challenge=await challengeResponse.json();
 assert.ok(challenge.challengeId);
 const signature=await account.signMessage({message:challenge.message});
 const verifyResponse=await worker.fetch(request("/v1/auth/verify",{challengeId:challenge.challengeId,address:account.address,signature}),env);
 assert.equal(verifyResponse.status,200);
 const session=await verifyResponse.json();
 assert.equal(session.authenticated,true);
 assert.equal(session.user.address,account.address.toLowerCase());
 assert.match(session.accessToken,/^[a-f0-9]{64}$/);
 const authHeaders={origin,authorization:"Bearer "+session.accessToken};
 const me=await worker.fetch(new Request("https://qryntex-worker.example/v1/auth/me",{headers:authHeaders}),env);
 assert.equal(me.status,200);
 assert.equal((await me.json()).user.address,account.address.toLowerCase());
 const crossOrigin=await worker.fetch(new Request("https://qryntex-worker.example/v1/auth/me",{headers:{origin:"https://preview.example",authorization:authHeaders.authorization}}),{...env,ALLOWED_ORIGINS:origin+",https://preview.example"});
 assert.equal(crossOrigin.status,401);
 const replay=await worker.fetch(request("/v1/auth/verify",{challengeId:challenge.challengeId,address:account.address,signature}),env);
 assert.equal(replay.status,401);
 const logout=await worker.fetch(new Request("https://qryntex-worker.example/v1/auth/logout",{method:"POST",headers:authHeaders}),env);
 assert.equal(logout.status,200);
 const afterLogout=await worker.fetch(new Request("https://qryntex-worker.example/v1/auth/me",{headers:authHeaders}),env);
 assert.equal(afterLogout.status,401);
});

test("wallet login refuses a challenge for a non-Base-Sepolia chain",async()=>{
 const response=await worker.fetch(request("/v1/auth/nonce",{address:account.address,chainId:8453}),{ALLOWED_ORIGINS:origin,DB:new AuthMemoryDB()});
 assert.equal(response.status,400);
});

test("wallet login locks a challenge after five invalid signatures",async()=>{
 const DB=new AuthMemoryDB(),env={ALLOWED_ORIGINS:origin,DB};
 const challengeResponse=await worker.fetch(request("/v1/auth/nonce",{address:account.address,chainId:84532}),env);
 const challenge=await challengeResponse.json();
 const wrongSignature=await privateKeyToAccount("0x0000000000000000000000000000000000000000000000000000000000000004").signMessage({message:challenge.message});
 for(let i=0;i<5;i++){
  const response=await worker.fetch(request("/v1/auth/verify",{challengeId:challenge.challengeId,address:account.address,signature:wrongSignature}),env);
  assert.equal(response.status,401);
 }
 const validSignature=await account.signMessage({message:challenge.message});
 const locked=await worker.fetch(request("/v1/auth/verify",{challengeId:challenge.challengeId,address:account.address,signature:validSignature}),env);
 assert.equal(locked.status,429);
});


test("only the server-allowlisted Base Sepolia wallet can access the admin console",async()=>{
 const DB=new AuthMemoryDB(),env={ALLOWED_ORIGINS:origin,ADMIN_WALLET_ADDRESSES:account.address.toLowerCase(),DB};
 const challengeResponse=await worker.fetch(request("/v1/auth/nonce",{address:account.address,chainId:84532}),env);
 const challenge=await challengeResponse.json();
 const signature=await account.signMessage({message:challenge.message});
 const verifyResponse=await worker.fetch(request("/v1/auth/verify",{challengeId:challenge.challengeId,address:account.address,signature}),env);
 const session=await verifyResponse.json();
 const adminRequest=new Request("https://qryntex-worker.example/v1/admin/me",{headers:{origin,authorization:"Bearer "+session.accessToken}});
 const authorized=await worker.fetch(adminRequest,env);
 assert.equal(authorized.status,200);
 const identity=await authorized.json();
 assert.equal(identity.admin,true);
 assert.equal(identity.user.walletAddress,account.address.toLowerCase());
 const denied=await worker.fetch(adminRequest,{...env,ADMIN_WALLET_ADDRESSES:"0x0000000000000000000000000000000000000001"});
 assert.equal(denied.status,403);
});
