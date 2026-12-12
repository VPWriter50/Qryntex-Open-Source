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
