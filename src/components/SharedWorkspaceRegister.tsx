import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, BookOpen, Link2, Plus, Trash2 } from "lucide-react";
import {
  WORKSPACE_DIVISIONS, WORKSPACE_REFERENCE_EVENT, WORKSPACE_REFERENCE_KEY,
  isSafeEvidenceUrl, parseWorkspaceReferences, type WorkspaceDivision,
  type WorkspaceEvidenceScope, type WorkspaceReference, type WorkspaceReviewState,
} from "../domain/workspaceEvidence";

const labels = Object.fromEntries(WORKSPACE_DIVISIONS.map(item => [item.id, item.label])) as Record<WorkspaceDivision, string>;
const makeId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `ref-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
function readRows(): WorkspaceReference[] {
  try { return parseWorkspaceReferences(localStorage.getItem(WORKSPACE_REFERENCE_KEY)); } catch { return []; }
}

export default function SharedWorkspaceRegister({ sourceDivision }: { sourceDivision: WorkspaceDivision }) {
  const [rows, setRows] = useState<WorkspaceReference[]>(readRows);
  const [title, setTitle] = useState("");
  const [reference, setReference] = useState("");
  const [relatedDivision, setRelatedDivision] = useState<WorkspaceDivision>(sourceDivision === "intelligence" ? "business" : "intelligence");
  const [recordType, setRecordType] = useState("Operational reference");
  const [sourceLabel, setSourceLabel] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [scope, setScope] = useState<WorkspaceEvidenceScope>("browser-local");
  const [reviewState, setReviewState] = useState<WorkspaceReviewState>("unreviewed");
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const refresh = () => setRows(readRows());
    const onStorage = (event: StorageEvent) => { if (event.key === WORKSPACE_REFERENCE_KEY) refresh(); };
    window.addEventListener("storage", onStorage);
    window.addEventListener(WORKSPACE_REFERENCE_EVENT, refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(WORKSPACE_REFERENCE_EVENT, refresh);
    };
  }, []);

  const relatedRows = useMemo(() => rows.filter(row =>
    row.sourceDivision === sourceDivision || row.relatedDivision === sourceDivision
  ).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [rows, sourceDivision]);

  const persist = (next: WorkspaceReference[]) => {
    try {
      localStorage.setItem(WORKSPACE_REFERENCE_KEY, JSON.stringify(next));
      setRows(next);
      setNotice("Saved to this browser profile. Other Qryntex users and devices cannot see this record.");
      window.dispatchEvent(new Event(WORKSPACE_REFERENCE_EVENT));
    } catch {
      setNotice("Browser storage is unavailable or full. Export or record this information elsewhere before leaving this page.");
    }
  };

  const addRecord = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !reference.trim()) { setNotice("Add both a title and a stable reference."); return; }
    if (!isSafeEvidenceUrl(evidenceUrl)) { setNotice("Evidence links must use a valid http:// or https:// URL."); return; }
    const now = new Date().toISOString();
    const row: WorkspaceReference = {
      id: makeId(), createdAt: now, updatedAt: now, title: title.trim().slice(0, 120),
      reference: reference.trim().slice(0, 160), sourceDivision, relatedDivision,
      recordType, sourceLabel: sourceLabel.trim().slice(0, 120),
      evidenceUrl: evidenceUrl.trim(), scope, reviewState, note: note.trim().slice(0, 1000),
    };
    persist([row, ...rows].slice(0, 500));
    setTitle(""); setReference(""); setSourceLabel(""); setEvidenceUrl(""); setNote("");
  };

  const removeRecord = (id: string) => {
    if (!window.confirm("Remove this browser-local reference from this device/profile?")) return;
    persist(rows.filter(row => row.id !== id));
  };

  const exportRecords = () => {
    const payload = { product: "Qryntex", schemaVersion: "1.0", exportedAt: new Date().toISOString(), storage: "browser-local", verification: "Operator-entered references; not independently verified.", records: relatedRows };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "qryntex-workspace-references.json"; anchor.click(); URL.revokeObjectURL(url);
  };

  return <section className="panel shared-register" aria-labelledby="shared-register-title">
    <div className="panel-head">
      <div><span className="overline">CROSS-DIVISION · BROWSER-LOCAL</span><h2 id="shared-register-title"><Link2 size={17}/> Shared reference register</h2><p>Manually connect a business, payment, trust or market reference to another Qryntex division without copying or claiming verification of its source data.</p></div>
      <BookOpen size={19}/>
    </div>
    <div className="shared-register-summary">
      <div><b>{relatedRows.length}</b><span>references linked to {labels[sourceDivision]}</span></div>
      <span className="shared-register-scope">LOCAL TO THIS BROWSER</span>
      <button type="button" className="secondary-button" onClick={exportRecords} disabled={!relatedRows.length}>Export JSON</button>
    </div>
    <details className="shared-register-editor">
      <summary><Plus size={15}/> Add a shared reference</summary>
      <form onSubmit={addRecord}>
        <div className="shared-register-fields">
          <label>Record title<input value={title} onChange={e=>setTitle(e.target.value)} maxLength={120} required placeholder="e.g. Supplier onboarding review"/></label>
          <label>Stable reference<input value={reference} onChange={e=>setReference(e.target.value)} maxLength={160} required placeholder="e.g. SUP-2026-014 / TX hash / asset ID"/></label>
          <label>Related division<select value={relatedDivision} onChange={e=>setRelatedDivision(e.target.value as WorkspaceDivision)}>{WORKSPACE_DIVISIONS.filter(x=>x.id!==sourceDivision).map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
          <label>Record type<select value={recordType} onChange={e=>setRecordType(e.target.value)}>{["Operational reference","Purchase order","Invoice","Counterparty","Transaction hash","Market observation","Policy / review","Evidence link","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Source label<input value={sourceLabel} onChange={e=>setSourceLabel(e.target.value)} maxLength={120} placeholder="e.g. Operator note, CoinGecko, Base explorer"/></label>
          <label>Evidence URL<input value={evidenceUrl} onChange={e=>setEvidenceUrl(e.target.value)} type="url" placeholder="https://…"/></label>
          <label>Data scope<select value={scope} onChange={e=>setScope(e.target.value as WorkspaceEvidenceScope)}><option value="browser-local">Browser-local operator entry</option><option value="public-source">Public external source</option><option value="base-sepolia">Base Sepolia testnet reference</option></select></label>
          <label>Review state<select value={reviewState} onChange={e=>setReviewState(e.target.value as WorkspaceReviewState)}><option value="unreviewed">Unreviewed</option><option value="operator-reviewed">Operator reviewed (not verified)</option><option value="conflicted">Conflicting information noted</option></select></label>
        </div>
        <label className="shared-register-note">Context / limitations<textarea value={note} onChange={e=>setNote(e.target.value)} maxLength={1000} rows={3} placeholder="Record what this reference supports, who supplied it, and any caveats. Avoid secrets and sensitive personal data."/></label>
        <div className="shared-register-form-actions"><span>Only http/https evidence links are accepted. Records stay in this browser profile.</span><button type="submit"><Plus size={14}/> Save reference</button></div>
      </form>
    </details>
    {notice&&<p className="shared-register-notice" role="status">{notice}</p>}
    {relatedRows.length===0 ? <p className="empty-state">No shared references yet. Add a stable reference to connect work across divisions.</p> :
      <div className="shared-register-list">{relatedRows.slice(0,8).map(row=><article key={row.id}>
        <div className="shared-register-row-main"><b>{row.title}</b><code>{row.reference}</code><span>{labels[row.sourceDivision]} → {labels[row.relatedDivision]} · {row.recordType} · {row.sourceLabel || "Source not labelled"}</span></div>
        <div className="shared-register-row-meta"><span className={`shared-register-state ${row.reviewState}`}>{row.reviewState==="operator-reviewed"?"OPERATOR REVIEWED":row.reviewState==="conflicted"?"CONFLICT NOTED":"UNREVIEWED"}</span><span>{row.scope==="base-sepolia"?"BASE SEPOLIA":row.scope==="public-source"?"PUBLIC SOURCE":"BROWSER LOCAL"}</span>
          {row.evidenceUrl&&<a href={row.evidenceUrl} target="_blank" rel="noreferrer">Open source <ArrowUpRight size={12}/></a>}
          <button type="button" className="shared-register-remove" aria-label={`Remove ${row.title}`} onClick={()=>removeRecord(row.id)}><Trash2 size={13}/></button>
        </div>
        {row.note&&<p>{row.note}</p>}
        <small>Updated {new Date(row.updatedAt).toLocaleString()} · entered from {labels[row.sourceDivision]}</small>
      </article>)}</div>}
    <p className="shared-register-boundary">This is a manual reference index, not automatic synchronization, a shared server database, KYB/AML, identity verification, or independent evidence validation. Do not enter seed phrases, private keys, passwords, or confidential personal data.</p>
  </section>;
}
