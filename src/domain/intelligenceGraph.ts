/**
 * Qryntex canonical intelligence graph.
 *
 * Identity and evidence primitives only: this module does not assert that an
 * entity or claim is true. Callers must attach source evidence and preserve
 * verification state when displaying derived intelligence.
 */

export type EntityKind =
  | "network"
  | "protocol"
  | "project"
  | "token"
  | "stablecoin"
  | "rwa-asset"
  | "issuer"
  | "contract"
  | "wallet"
  | "fund"
  | "investor"
  | "funding-round"
  | "source";

export type ChainNamespace = "eip155" | "solana" | "cosmos" | "provider" | "offchain";
export type EvidenceStatus = "unverified" | "corroborated" | "conflicted" | "rejected";
export type EvidenceConfidence = "low" | "medium" | "high";

export type NetworkIdentity = {
  namespace: ChainNamespace;
  chainId: string;
  name: string;
  environment: "mainnet" | "testnet" | "offchain";
};

export type EntityIdentity = {
  kind: EntityKind;
  canonicalId: string;
  displayName: string;
  network?: NetworkIdentity;
  /** Lowercase normalized EVM address; never use address alone as identity. */
  address?: string;
  /** Links wrapped/bridged representations without merging their identities. */
  underlyingEntityId?: string;
};

export type EvidenceRecord = {
  /** Scope reported by the upstream feed; not a claim that every record is on one chain. */
  networkScope?: "global" | "multi-chain-mainnet" | "base-mainnet" | "base-sepolia";
  id: string;
  providerId: string;
  providerName: string;
  sourceUrl: string;
  retrievedAt: string;
  providerObservedAt?: string;
  network?: NetworkIdentity;
  status: EvidenceStatus;
  confidence: EvidenceConfidence;
  methodology?: string;
  limitations?: string[];
};

export type IntelligenceClaim = {
  id: string;
  subjectEntityId: string;
  predicate: string;
  objectValue: string | number | boolean | null;
  unit?: string;
  currency?: string;
  asOf: string;
  evidenceIds: string[];
  /** AI-generated interpretation is never itself evidence. */
  analysisOnly?: boolean;
};

export type EntityRelationship = {
  id: string;
  fromEntityId: string;
  relation:
    | "deployed-on"
    | "issues"
    | "represents"
    | "backed-by"
    | "bridges-to"
    | "integrates-with"
    | "invested-in"
    | "funded-by"
    | "operated-by";
  toEntityId: string;
  evidenceIds: string[];
};

export function normalizeEvmAddress(address: string): string {
  const value = address.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(value)) {
    throw new Error("Invalid EVM address: expected 0x followed by 40 hexadecimal characters.");
  }
  return value.toLowerCase();
}

/**
 * EVM identity is scoped by namespace + chain ID + address.
 * Base mainnet (8453) and Base Sepolia (84532) are intentionally distinct.
 */
export function evmEntityId(kind: EntityKind, chainId: number, address: string): string {
  if (!Number.isSafeInteger(chainId) || chainId <= 0) {
    throw new Error("EVM chain ID must be a positive safe integer.");
  }
  return `${kind}:eip155:${chainId}:${normalizeEvmAddress(address)}`;
}

export function offchainEntityId(kind: EntityKind, providerScopedId: string): string {
  const value = providerScopedId.trim();
  if (!value) throw new Error("A non-empty provider-scoped identifier is required.");
  return `${kind}:offchain:${encodeURIComponent(value.toLowerCase())}`;
}

export function isUsableEvidence(record: EvidenceRecord): boolean {
  const retrieved = Date.parse(record.retrievedAt);
  const observed = record.providerObservedAt ? Date.parse(record.providerObservedAt) : null;
  return Boolean(
    record.id.trim() &&
    record.providerId.trim() &&
    record.providerName.trim() &&
    /^https?:\/\//i.test(record.sourceUrl) &&
    Number.isFinite(retrieved) &&
    (observed === null || Number.isFinite(observed)) &&
    record.status !== "rejected"
  );
}

/** Keep entity identity distinct; only remove exact duplicate canonical IDs. */
export function deduplicateEntities<T extends EntityIdentity>(entities: T[]): T[] {
  const seen = new Set<string>();
  return entities.filter(entity => {
    if (!entity.canonicalId.trim() || seen.has(entity.canonicalId)) return false;
    seen.add(entity.canonicalId);
    return true;
  });
}
