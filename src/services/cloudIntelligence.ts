import type { LiveGraphSnapshot } from "../domain/liveGraph";

export type CloudSnapshotSummary = {
  id: string;
  capturedAt: string;
  createdAt: string;
  entityCount: number;
  evidenceCount: number;
  claimCount: number;
  relationshipCount: number;
  sourceStatus: Record<string, { source?: string; status?: string; fetchedAt?: string | null; error?: string | null }>;
};

export type CloudGraphResult = {
  configured: boolean;
  available: boolean;
  apiUrl: string | null;
  snapshot: CloudSnapshotSummary | null;
  graph: LiveGraphSnapshot | null;
  error: string | null;
};

const apiUrl = (): string | null => {
  const value = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_QRYNTEX_API_URL?.trim();
  return value ? value.replace(/\/+$/, "") : null;
};

export async function fetchCloudIntelligence(): Promise<CloudGraphResult> {
  const base = apiUrl();
  if (!base) return { configured: false, available: false, apiUrl: null, snapshot: null, graph: null, error: null };
  try {
    const response = await fetch(base + "/v1/graph/latest", { headers: { accept: "application/json" }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Cloud API returned HTTP " + response.status);
    const payload = await response.json() as { snapshot?: CloudSnapshotSummary | null; graph?: LiveGraphSnapshot | null };
    if (payload.graph && (!Array.isArray(payload.graph.entities) || !Array.isArray(payload.graph.evidence) || !Array.isArray(payload.graph.claims) || !Array.isArray(payload.graph.relationships))) {
      throw new Error("Cloud API returned an invalid graph payload.");
    }
    return { configured: true, available: true, apiUrl: base, snapshot: payload.snapshot ?? null, graph: payload.graph ?? null, error: null };
  } catch (error) {
    return { configured: true, available: false, apiUrl: base, snapshot: null, graph: null, error: error instanceof Error ? error.message : "Cloud API unavailable" };
  }
}
