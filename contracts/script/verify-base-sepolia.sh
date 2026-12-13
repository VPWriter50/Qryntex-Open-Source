#!/usr/bin/env bash
set -euo pipefail

RPC_URL="${BASE_SEPOLIA_RPC_URL:-https://sepolia.base.org}"
ADDRESS="${QRYN_CONTRACT_ADDRESS:-}"

if [[ -z "$ADDRESS" ]]; then
  echo "Set QRYN_CONTRACT_ADDRESS to the deployed Base Sepolia token address." >&2
  exit 2
fi
if [[ ! "$ADDRESS" =~ ^0x[0-9a-fA-F]{40}$ ]]; then
  echo "QRYN_CONTRACT_ADDRESS is not a valid EVM address." >&2
  exit 2
fi

CHAIN_ID="$(cast chain-id --rpc-url "$RPC_URL")"
if [[ "$CHAIN_ID" != "84532" ]]; then
  echo "Refusing verification: expected Base Sepolia chain ID 84532, received $CHAIN_ID." >&2
  exit 3
fi

CODE="$(cast code "$ADDRESS" --rpc-url "$RPC_URL")"
if [[ -z "$CODE" || "$CODE" == "0x" ]]; then
  echo "No deployed bytecode at $ADDRESS on Base Sepolia." >&2
  exit 4
fi

NAME="$(cast call "$ADDRESS" "name()(string)" --rpc-url "$RPC_URL")"
SYMBOL="$(cast call "$ADDRESS" "symbol()(string)" --rpc-url "$RPC_URL")"
NAME="${NAME#\"}"; NAME="${NAME%\"}"
SYMBOL="${SYMBOL#\"}"; SYMBOL="${SYMBOL%\"}"
DECIMALS="$(cast call "$ADDRESS" "decimals()(uint8)" --rpc-url "$RPC_URL")"
SUPPLY="$(cast call "$ADDRESS" "totalSupply()(uint256)" --rpc-url "$RPC_URL")"
CAP="$(cast call "$ADDRESS" "maxSupply()(uint256)" --rpc-url "$RPC_URL")"
OWNER="$(cast call "$ADDRESS" "owner()(address)" --rpc-url "$RPC_URL")"

EXPECTED_CAP="10000000000000000000000000"
if [[ "$NAME" != "Qryntex Test Token" || "$SYMBOL" != "QRYN" || "$DECIMALS" != "18" ]]; then
  echo "Contract metadata does not match the Qryntex test-token profile." >&2
  exit 5
fi
if [[ "$CAP" != "$EXPECTED_CAP" ]]; then
  echo "Unexpected maxSupply: expected $EXPECTED_CAP base units, received $CAP." >&2
  exit 6
fi
if ! python3 -c 'import sys; raise SystemExit(0 if int(sys.argv[1]) <= int(sys.argv[2]) else 1)' "$SUPPLY" "$CAP"; then
  echo "Reported totalSupply exceeds maxSupply." >&2
  exit 7
fi
if [[ "$OWNER" == "0x0000000000000000000000000000000000000000" ]]; then
  echo "Contract reports a zero owner." >&2
  exit 8
fi

printf '\nQRYN BASE SEPOLIA VERIFICATION\n'
printf 'Chain ID: %s\nContract: %s\nName: %s\nSymbol: %s\nDecimals: %s\nTotal supply (raw): %s\nMaximum supply (raw): %s\nOwner: %s\nBytecode bytes: %s\n' "$CHAIN_ID" "$ADDRESS" "$NAME" "$SYMBOL" "$DECIMALS" "$SUPPLY" "$CAP" "$OWNER" "$(( (${#CODE} - 2) / 2 ))"
printf 'Explorer: https://sepolia-explorer.base.org/address/%s\n' "$ADDRESS"
printf '\nPASS: Base Sepolia chain, deployed bytecode and Qryntex test-token metadata/cap checks passed. This is not a security audit.\n'
