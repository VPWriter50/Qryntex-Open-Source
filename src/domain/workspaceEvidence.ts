export type WorkspaceDivision = "payments" | "business" | "markets" | "identity" | "intelligence" | "community";
export type WorkspaceEvidenceScope = "browser-local" | "public-source" | "base-sepolia";
export type WorkspaceReviewState = "unreviewed" | "operator-reviewed" | "conflicted";
export type WorkspaceReference = {
  id: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  reference: string;
  sourceDivision: WorkspaceDivision;
  relatedDivision: WorkspaceDivision;
  recordType: string;
  sourceLabel: string;
  evidenceUrl: string;
  scope: WorkspaceEvidenceScope;
  reviewState: WorkspaceReviewState;
  note: string;
};

export const WORKSPACE_DIVISIONS: { id: WorkspaceDivision; label: string }[] = [
  { id: "payments", label: "Payments" },
  { id: "business", label: "Business" },
  { id: "markets", label: "Markets" },
  { id: "identity", label: "Identity & Trust" },
  { id: "intelligence", label: "Intelligence" },
  { id: "community", label: "Community" },
];

export const WORKSPACE_REFERENCE_KEY = "qryntex.workspace.references.v1";
export const WORKSPACE_REFERENCE_EVENT = "qryntex:workspace-references-changed";

export function isSafeEvidenceUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseWorkspaceReferences(raw: string | null): WorkspaceReference[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is WorkspaceReference =>
      Boolean(item && typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        typeof item.reference === "string" &&
        typeof item.createdAt === "string" &&
        typeof item.updatedAt === "string" &&
        WORKSPACE_DIVISIONS.some(x => x.id === item.sourceDivision) &&
        WORKSPACE_DIVISIONS.some(x => x.id === item.relatedDivision) &&
        isSafeEvidenceUrl(typeof item.evidenceUrl === "string" ? item.evidenceUrl : ""))
    ).slice(0, 500);
  } catch {
    return [];
  }
}
