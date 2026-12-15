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


export type NewWorkspaceReference = Omit<WorkspaceReference, "id" | "createdAt" | "updatedAt">;

/** Append a source-attributed reference to this browser profile and notify open workspace views. */
export function appendWorkspaceReference(input: NewWorkspaceReference): WorkspaceReference | null {
  if (!input.title.trim() || !input.reference.trim() ||
      !WORKSPACE_DIVISIONS.some(x => x.id === input.sourceDivision) ||
      !WORKSPACE_DIVISIONS.some(x => x.id === input.relatedDivision) ||
      input.sourceDivision === input.relatedDivision ||
      !isSafeEvidenceUrl(input.evidenceUrl)) return null;
  if (typeof window === "undefined") return null;
  try {
    const existing = parseWorkspaceReferences(window.localStorage.getItem(WORKSPACE_REFERENCE_KEY));
    const duplicate = existing.find(row =>
      row.reference === input.reference &&
      row.sourceDivision === input.sourceDivision &&
      row.relatedDivision === input.relatedDivision &&
      row.recordType === input.recordType
    );
    if (duplicate) return duplicate;
    const now = new Date().toISOString();
    const row: WorkspaceReference = {
      ...input,
      id: typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `ref-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
      createdAt: now,
      updatedAt: now,
    };
    window.localStorage.setItem(WORKSPACE_REFERENCE_KEY, JSON.stringify([row, ...existing].slice(0, 500)));
    window.dispatchEvent(new Event(WORKSPACE_REFERENCE_EVENT));
    return row;
  } catch {
    return null;
  }
}
