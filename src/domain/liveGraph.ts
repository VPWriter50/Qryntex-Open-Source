import type { Feed, MarketAsset, Protocol, Stablecoin } from "../services/intelligence";
import {
  deduplicateEntities,
  offchainEntityId,
  type EntityIdentity,
  type EntityRelationship,
  type EvidenceRecord,
  type IntelligenceClaim
} from "./intelligenceGraph";

export type LiveGraphSnapshot = {
  entities: EntityIdentity[];
  evidence: EvidenceRecord[];
  claims: IntelligenceClaim[];
  relationships: EntityRelationship[];
  generatedAt: string;
};

/**
 * Converts the currently fetched public feeds into a provenance-preserving
 * in-memory graph snapshot. This is not a historical store or verification
 * service: every provider observation remains unverified until corroborated.
 */
export function buildLiveIntelligenceGraph(input: {
  protocols: Feed<Protocol[]>;
  assets: Feed<MarketAsset[]>;
  stablecoins: Feed<Stablecoin[]>;
}): LiveGraphSnapshot {
  const entities: EntityIdentity[] = [];
  const evidence: EvidenceRecord[] = [];
  const claims: IntelligenceClaim[] = [];
  const relationships: EntityRelationship[] = [];

  const addEvidence = (feed: Feed<unknown>, providerId: string): string | null => {
    if (feed.status !== "live" || !feed.fetchedAt) return null;
    const id = `evidence:${providerId}:${feed.fetchedAt}`;
    evidence.push({
      id,
      providerId,
      providerName: feed.source,
      sourceUrl: feed.sourceUrl,
      retrievedAt: feed.fetchedAt,
      networkScope: feed.networkScope,
      status: "unverified",
      confidence: "medium",
      methodology: "Provider response captured by the Qryntex browser adapter; no independent corroboration performed.",
      limitations: ["Provider-reported data; field-level accuracy is not independently verified.", "Current-session snapshot only; no historical persistence."]
    });
    return id;
  };

  const protocolEvidence = addEvidence(input.protocols, "defillama-protocols");
  const assetEvidence = addEvidence(input.assets, "coingecko-markets");
  const stablecoinEvidence = addEvidence(input.stablecoins, "defillama-stablecoins");

  const addNetwork = (chainName: string): string => {
    const label = chainName.trim();
    const normalized = label.toLowerCase();
    if (normalized === "base") {
      const id = "network:eip155:8453";
      entities.push({
        kind: "network",
        canonicalId: id,
        displayName: "Base",
        network: { namespace: "eip155", chainId: "8453", name: "Base", environment: "mainnet" }
      });
      return id;
    }
    const id = `network:provider:${encodeURIComponent(`defillama-chain:${normalized}`)}`;
    entities.push({
      kind: "network",
      canonicalId: id,
      displayName: label,
      network: { namespace: "provider", chainId: `defillama:${normalized}`, name: label, environment: "mainnet" }
    });
    return id;
  };

  if (protocolEvidence) {
    for (const protocol of input.protocols.data) {
      const id = offchainEntityId("protocol", `defillama:${protocol.id}`);
      entities.push({ kind: "protocol", canonicalId: id, displayName: protocol.name });
      for (const chain of protocol.chains ?? []) {
        const networkId = addNetwork(chain);
        relationships.push({
          id: `relationship:${id}:deployed-on:${networkId}`,
          fromEntityId: id,
          relation: "deployed-on",
          toEntityId: networkId,
          evidenceIds: [protocolEvidence]
        });
      }
      claims.push({
        id: `claim:${id}:reported-tvl:${input.protocols.fetchedAt}`,
        subjectEntityId: id,
        predicate: "provider-reported-tvl",
        objectValue: protocol.tvl,
        unit: "USD",
        currency: "USD",
        asOf: input.protocols.fetchedAt!,
        evidenceIds: [protocolEvidence]
      });
    }
  }

  if (assetEvidence) {
    for (const asset of input.assets.data) {
      const id = offchainEntityId("token", `coingecko:${asset.id}`);
      entities.push({ kind: "token", canonicalId: id, displayName: asset.name });
      claims.push(
        {
          id: `claim:${id}:market-price:${input.assets.fetchedAt}`,
          subjectEntityId: id,
          predicate: "provider-reported-market-price",
          objectValue: asset.current_price,
          unit: "USD per token",
          currency: "USD",
          asOf: input.assets.fetchedAt!,
          evidenceIds: [assetEvidence]
        },
        {
          id: `claim:${id}:market-cap:${input.assets.fetchedAt}`,
          subjectEntityId: id,
          predicate: "provider-reported-market-cap",
          objectValue: asset.market_cap,
          unit: "USD",
          currency: "USD",
          asOf: input.assets.fetchedAt!,
          evidenceIds: [assetEvidence]
        }
      );
    }
  }

  if (stablecoinEvidence) {
    for (const stablecoin of input.stablecoins.data) {
      const id = offchainEntityId("stablecoin", `defillama:${stablecoin.id}`);
      entities.push({ kind: "stablecoin", canonicalId: id, displayName: stablecoin.name });
      for (const chain of stablecoin.chains ?? []) {
        const networkId = addNetwork(chain);
        relationships.push({
          id: `relationship:${id}:deployed-on:${networkId}`,
          fromEntityId: id,
          relation: "deployed-on",
          toEntityId: networkId,
          evidenceIds: [stablecoinEvidence]
        });
      }
      if (typeof stablecoin.circulating?.peggedUSD === "number") {
        claims.push({
          id: `claim:${id}:reported-circulating:${input.stablecoins.fetchedAt}`,
          subjectEntityId: id,
          predicate: "provider-reported-circulating-value",
          objectValue: stablecoin.circulating.peggedUSD,
          unit: "USD-equivalent",
          currency: "USD",
          asOf: input.stablecoins.fetchedAt!,
          evidenceIds: [stablecoinEvidence]
        });
      }
    }
  }

  return {
    entities: deduplicateEntities(entities),
    evidence,
    claims,
    relationships,
    generatedAt: new Date().toISOString()
  };
}
