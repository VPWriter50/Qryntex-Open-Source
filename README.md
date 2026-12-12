# Qryntex — The Intelligence Layer for Web3

Qryntex is an open-source development project for evidence-based, multi-chain crypto intelligence.

The long-term platform is organized around six intelligence areas:

- Market Intelligence
- Ecosystem Intelligence
- Project Intelligence
- Capital Intelligence
- On-Chain Intelligence
- Research Intelligence

A shared Data Quality & Verification Centre will track sources, freshness, confidence, missing fields, duplicates, conflicts, and research evidence.

## Development principles

- Evidence-first: important claims should be traceable to sources.
- Clear data provenance, timestamps, and confidence.
- Separate testnet development activity from real market data.
- Prefer free, openly documented data sources where their terms permit.
- Never expose API keys, private keys, or other secrets in client code.
- No transaction signing or mainnet deployment in the initial testnet developer lab.

## Initial milestone: Base Sepolia Developer Lab

The first milestone is a read-only developer lab for Base Sepolia (chain ID 84532). It will provide RPC diagnostics, latest block information, gas-price readings, and optional wallet connection/network detection. It will not submit transactions or request signatures.

- Network: Base Sepolia
- Chain ID: 84532
- Public RPC: https://sepolia.base.org
- Explorer: https://sepolia-explorer.base.org

Public RPC endpoints are intended for development and testing and may be rate limited.

## Project status

Early-stage independent development. This repository is a new codebase and is not a copy of the existing Qryntex production or private repositories.

## Local development

The application uses React, TypeScript, and Vite. Once the application files are added:

```bash
npm install
npm run dev
```

Build verification:

```bash
npm run build
```

## Security

Do not commit secrets, credentials, private keys, wallet seed phrases, production environment files, or personal data. Report suspected vulnerabilities privately to the repository owner rather than publishing exploit details.

## License

No license has been selected yet. Until a license is added, standard copyright applies and reuse is not automatically granted.
