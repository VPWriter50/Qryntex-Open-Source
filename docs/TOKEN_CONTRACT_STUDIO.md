# Qryntex Token & Contract Studio — Base Sepolia

## Scope and safety

This first token implementation is a minimal, capped ERC-20 experiment for **Base Sepolia (84532) only**. It supports transfers, approvals, allowance reads/revocation, holder burns and owner-only minting up to an immutable cap. It is not audited and must not be used for real assets, fundraising, public distribution or mainnet.

- No private key is collected by the browser.
- Browser interactions use the connected EIP-1193 wallet and require wallet confirmation.
- Deployment uses a dedicated test-only key kept in the user's local shell. Never paste it into ChatGPT or commit it.
- The deployment script hard-reverts unless chain ID is 84532.
- Test tokens have no monetary value. A successful testnet deployment is not adoption, liquidity, TVL or revenue.
- No mainnet contract, write, signing or transaction is enabled.

## Build and test

Run `forge build` and `forge test -vvv`.

## Deploy a test token

Use a fresh test-only wallet and fund it with Base Sepolia ETH from a faucet. Supply values below are whole tokens; the deployment script scales them to 18 decimals.

```sh
export BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
export DEPLOYER_PRIVATE_KEY="0x<TESTNET-ONLY-PRIVATE-KEY>"
export TOKEN_NAME="Qryntex Lab Token"
export TOKEN_SYMBOL="QLAB"
export TOKEN_INITIAL_SUPPLY=1000000
export TOKEN_MAX_SUPPLY=10000000
forge script contracts/script/DeployQryntexTestToken.s.sol:DeployQryntexTestToken --rpc-url "$BASE_SEPOLIA_RPC_URL" --broadcast -vvvv
```

Keep the deployment address and transaction hash in your own release notes. Add the address in Token Studio to inspect and interact with it. The browser checks the connected chain and account again before every write.

## Contract behavior

- Constructor sets name, symbol, 18 decimals, initial supply and immutable maximum supply.
- Initial supply is minted to the deploying wallet.
- Only the current owner can mint, and only up to the cap.
- Any holder can burn their own balance.
- `transfer`, `approve` and `transferFrom` implement ERC-20-style balances and allowances.
- `approve(spender, 0)` revokes an allowance. When changing a non-zero allowance, revoke to zero first and then set a new allowance to reduce the standard allowance-change race.
- Ownership can be transferred; an incorrect destination can permanently remove owner control.

This is a deliberately small educational implementation, not a substitute for OpenZeppelin, independent review or a production token standard assessment.


## Lifecycle workspace additions

The Token & Contract Studio now includes three additional read/record workflows:

- **Wallet token discovery:** queries the public Base Sepolia Blockscout explorer for indexed ERC-20 balances belonging to the connected wallet. This is a read-only indexer view; it may be incomplete, delayed, unavailable, or include arbitrary test tokens. It is not a curated or trusted token list. Selecting a result only fills the contract-address field; the user must still inspect it.
- **Contract source-verification lookup:** after on-chain bytecode and ERC-20 metadata/supply/balance reads succeed, Qryntex checks the Base Sepolia Blockscout contract record. “Source verified” means the explorer reports a published source record; it does **not** mean audited, safe, legitimate, or bug-free. Explorer lookup failure is shown separately from on-chain inspection.
- **Local deployment records:** users can save inspected contract addresses and an optional transaction hash in browser local storage. Records are local to that browser/profile and are not synced, backed up, or attached to a Qryntex account. They contain no wallet credentials, seed phrases, private keys, or authentication tokens. Clearing browser storage removes them.

The inspector treats owner() as optional because it is not part of the standard ERC-20 interface. Tokens that do not expose owner() can still be read; owner-only mint controls remain disabled unless ownership is explicitly returned and matches the connected wallet.

Explorer dependency: Base Sepolia Blockscout (https://base-sepolia.blockscout.com/). Its API is a third-party read/indexing service; Qryntex falls back to an “unavailable” status rather than treating an explorer outage as proof that a contract is unverified.


## Qryntex test token profile

The canonical community test profile is **Qryntex Test Token (QRYN)** on Base Sepolia:

| Parameter | Test profile |
|---|---:|
| Name | Qryntex Test Token |
| Symbol | QRYN |
| Decimals | 18 |
| Initial supply | 1,000,000 QRYN |
| Maximum supply | 10,000,000 QRYN |
| Initial recipient | Deploying test wallet |
| Network | Base Sepolia (84532) |

These are test configuration values only. QRYN on Base Sepolia has no promised monetary value, redemption, market, liquidity, governance rights or investment utility. It must not be represented as a mainnet asset or offered for sale. A separate contract deployment creates a separate test-token instance; do not assume different instances are interchangeable.

The existing generic deployment script accepts different test-only name, symbol, initial supply and cap values through local environment variables. Keep all private-key material outside source control and ChatGPT. Do not deploy until you have reviewed the source, tests, deployment address and testnet wallet yourself.


## On-chain Activity Intelligence — pagination and evidence export

The Base Sepolia activity page supports cursor-based pagination for wallet transactions, ERC-20/721/1155 token transfers and contract event logs using Blockscout's `next_page_params` response. Cursor values are serialized as query parameters; the UI loads only the currently selected view when the user requests another page. Pages are merged with duplicate suppression.

Users can export the records loaded in the current browser session as a JSON evidence bundle. The bundle includes the query addresses, Base Sepolia chain ID, Blockscout provider identity, export timestamp, loaded page counts, whether each view's cursor is exhausted, returned records and explicit limitations. Exporting does not upload the file or write to a Qryntex account.

The bundle is a research aid, not an immutable attestation or complete chain archive. It may contain incomplete, delayed, reorg-affected or incorrectly indexed third-party data. It does not prove identity, ownership, legal status, token safety or audit status. Keep the exported file private if it contains wallet addresses or activity.


## QRYN Deployment Verification dashboard

The QRYN Deployment Verification page performs read-only checks against the public Base Sepolia RPC and Blockscout:

- Confirms the RPC-reported chain ID is 84532 and contract bytecode exists at the supplied address.
- Reads ERC-20 name, symbol, decimals and total supply, plus the Qryntex contract's `maxSupply()` and optional `owner()` methods.
- Compares name, symbol, decimals and cap with the canonical QRYN test profile.
- Retrieves the explorer's currently returned contract logs and classifies recognized ERC-20 Transfer events involving the zero address as mint or burn events; it also counts recognized ownership-transfer events.
- Exports the checked contract fields and returned log records as a local JSON evidence file.

A profile match is not proof that deployed bytecode is identical to the repository source. Bytecode size and explorer logs are descriptive metadata, not an audit. The first log response may not contain the contract's complete lifetime history; event counts must be interpreted as counts in the returned explorer sample. No wallet connection, signature, approval, transaction or contract write is performed by this page.
