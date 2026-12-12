# Qryntex 2.0 — Base Sepolia to Mainnet Promotion Standard

## Environment separation
- Base Sepolia (84532 / 0x14a34): contract development, wallet-connect tests, signing tests with valueless test assets, RPC diagnostics, event-indexing experiments and adversarial/failure testing.
- Base mainnet (8453 / 0x2105): real ecosystem activity, real contracts, market/adoption intelligence and production deployments only after explicit release approval.
- Testnet activity must never be included in mainnet TVL, market capitalization, adoption, revenue or user metrics.
- Maintain distinct contract registries, deployment manifests, explorer links, RPC configuration and environment labels.
- No mainnet write/signing functionality is enabled by default.

## Testnet acceptance gates
1. Verify chain ID at runtime before every network-specific action.
2. Record contract source, compiler settings, constructor arguments and deployment transaction.
3. Pass unit, integration and invariant tests; cover reverts, malformed inputs, access-control failures and paused states.
4. Test wallet connect/disconnect, wrong-chain handling, rejected signatures and account changes.
5. Reconcile indexed events against explorer/RPC receipts; test retries and reorg behavior.
6. Review access control, upgradeability, external calls, reentrancy, arithmetic, oracle assumptions and privileged roles as applicable.
7. Complete threat model, dependency review, secret scan and reproducible build.
8. Rehearse monitoring, backup, incident response and rollback.
9. Obtain independent review for contracts handling material value or sensitive permissions.
10. Human release owner signs off on exact commit, bytecode, addresses and configuration.

## Mainnet promotion
- Deploy only reviewed, reproducibly built artifacts from a tagged commit.
- Verify deployed bytecode and publish source/constructor metadata.
- Use multisig/timelock for material admin powers where appropriate.
- Start with constrained permissions and conservative exposure.
- Monitor transactions, events, balances, RPC/indexer lag and anomalies.
- Document pause/rollback/incident procedures and communication owner.
- Mainnet deployment requires explicit owner approval; passing CI is not authorization.

## Production data boundary
Market prices, TVL, stablecoin supply, DEX liquidity, funding and adoption come from attributed mainnet/public providers. Testnet is a sandbox for validating product behavior, not a source of real economic activity.
