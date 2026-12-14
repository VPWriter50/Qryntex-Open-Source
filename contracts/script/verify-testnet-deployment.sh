#!/usr/bin/env bash
set -euo pipefail

RPC_URL="${BASE_SEPOLIA_RPC_URL:-https://sepolia.base.org}"
TOKEN_ADDRESS="${QRYN_CONTRACT_ADDRESS:-}"
ESCROW_ADDRESS="${QRYNTEX_ESCROW_ADDRESS:-}"
EVIDENCE_ADDRESS="${QRYNTEX_EVIDENCE_ANCHOR_ADDRESS:-}"

require_address() {
  local label="$1" value="$2"
  if [[ ! "$value" =~ ^0x[0-9a-fA-F]{40}$ ]]; then
    echo "$label must be a 20-byte EVM address." >&2
    exit 2
  fi
}

check_code() {
  local label="$1" address="$2" code
  code="$(cast code "$address" --rpc-url "$RPC_URL")"
  if [[ -z "$code" || "$code" == "0x" ]]; then
    echo "No deployed bytecode for $label at $address on Base Sepolia." >&2
    exit 4
  fi
  printf '%s bytecode bytes: %s\n' "$label" "$(( (${#code} - 2) / 2 ))"
}

if [[ -z "$TOKEN_ADDRESS" ]]; then
  echo "Set QRYN_CONTRACT_ADDRESS to the deployed Qryntex test-token address." >&2
  exit 2
fi
require_address "QRYN_CONTRACT_ADDRESS" "$TOKEN_ADDRESS"

CHAIN_ID="$(cast chain-id --rpc-url "$RPC_URL")"
if [[ "$CHAIN_ID" != "84532" ]]; then
  echo "Refusing verification: expected Base Sepolia chain ID 84532, received $CHAIN_ID." >&2
  exit 3
fi

check_code "QRYN test token" "$TOKEN_ADDRESS"

TOKEN_NAME="$(cast call "$TOKEN_ADDRESS" "name()(string)" --rpc-url "$RPC_URL")"
TOKEN_SYMBOL="$(cast call "$TOKEN_ADDRESS" "symbol()(string)" --rpc-url "$RPC_URL")"
TOKEN_NAME="${TOKEN_NAME#\"}"; TOKEN_NAME="${TOKEN_NAME%\"}"
TOKEN_SYMBOL="${TOKEN_SYMBOL#\"}"; TOKEN_SYMBOL="${TOKEN_SYMBOL%\"}"
DECIMALS="$(cast call "$TOKEN_ADDRESS" "decimals()(uint8)" --rpc-url "$RPC_URL")"
SUPPLY="$(cast call "$TOKEN_ADDRESS" "totalSupply()(uint256)" --rpc-url "$RPC_URL")"
CAP="$(cast call "$TOKEN_ADDRESS" "maxSupply()(uint256)" --rpc-url "$RPC_URL")"
OWNER="$(cast call "$TOKEN_ADDRESS" "owner()(address)" --rpc-url "$RPC_URL")"
EXPECTED_CAP="10000000000000000000000000"
OWNER_NORMALIZED="$(printf '%s' "$OWNER" | tr '[:upper:]' '[:lower:]')"

if [[ "$TOKEN_NAME" != "Qryntex Test Token" || "$TOKEN_SYMBOL" != "QRYN" || "$DECIMALS" != "18" ]]; then
  echo "QRYN test-token metadata does not match the approved Base Sepolia profile." >&2
  exit 5
fi
if [[ "$CAP" != "$EXPECTED_CAP" ]]; then
  echo "Unexpected QRYN maxSupply: expected $EXPECTED_CAP, received $CAP." >&2
  exit 6
fi
if ! python3 -c 'import sys; raise SystemExit(0 if int(sys.argv[1]) <= int(sys.argv[2]) else 1)' "$SUPPLY" "$CAP"; then
  echo "QRYN totalSupply exceeds maxSupply." >&2
  exit 7
fi
if [[ "$OWNER_NORMALIZED" == "0x0000000000000000000000000000000000000000" ]]; then
  echo "QRYN token reports a zero owner." >&2
  exit 8
fi

printf '\nQRYN BASE SEPOLIA VERIFICATION\n'
printf 'Chain ID: %s\nToken: %s\nName: %s\nSymbol: %s\nDecimals: %s\nTotal supply (raw): %s\nMaximum supply (raw): %s\nOwner: %s\n' "$CHAIN_ID" "$TOKEN_ADDRESS" "$TOKEN_NAME" "$TOKEN_SYMBOL" "$DECIMALS" "$SUPPLY" "$CAP" "$OWNER"
printf 'Token explorer: https://sepolia-explorer.base.org/address/%s\n' "$TOKEN_ADDRESS"

if [[ -n "$ESCROW_ADDRESS" ]]; then
  require_address "QRYNTEX_ESCROW_ADDRESS" "$ESCROW_ADDRESS"
  check_code "Qryntex settlement escrow" "$ESCROW_ADDRESS"
  ESCROW_TOKEN="$(cast call "$ESCROW_ADDRESS" "paymentToken()(address)" --rpc-url "$RPC_URL" | tr '[:upper:]' '[:lower:]')"
  TOKEN_NORMALIZED="$(printf '%s' "$TOKEN_ADDRESS" | tr '[:upper:]' '[:lower:]')"
  if [[ "$ESCROW_TOKEN" != "$TOKEN_NORMALIZED" ]]; then
    echo "Escrow immutable paymentToken does not match the supplied QRYN token address." >&2
    exit 9
  fi
  printf 'Escrow: %s\nEscrow payment token: %s\nEscrow explorer: https://sepolia-explorer.base.org/address/%s\n' "$ESCROW_ADDRESS" "$ESCROW_TOKEN" "$ESCROW_ADDRESS"
else
  echo "SKIP: escrow address not supplied; token verified only."
fi

if [[ -n "$EVIDENCE_ADDRESS" ]]; then
  require_address "QRYNTEX_EVIDENCE_ANCHOR_ADDRESS" "$EVIDENCE_ADDRESS"
  check_code "EvidenceAnchor" "$EVIDENCE_ADDRESS"
  printf 'EvidenceAnchor: %s\nEvidence explorer: https://sepolia-explorer.base.org/address/%s\n' "$EVIDENCE_ADDRESS" "$EVIDENCE_ADDRESS"
else
  echo "SKIP: EvidenceAnchor address not supplied."
fi

printf '\nPASS: supplied contracts have deployed bytecode and the QRYN profile/escrow token link passed. This is not a security audit.\n'
