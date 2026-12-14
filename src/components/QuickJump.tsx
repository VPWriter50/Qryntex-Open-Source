import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Command, Search, X } from "lucide-react";

export type QuickJumpOption = {
  id: string;
  name: string;
  group: string;
  description?: string;
};

export default function QuickJump({
  options,
  onNavigate,
}: {
  options: QuickJumpOption[];
  onNavigate: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return options.filter((item) =>
      !q || [item.name, item.group, item.description ?? ""].some((value) => value.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [options, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
        setQuery("");
        setActive(0);
      } else if (event.key === "Escape") {
        setOpen(false);
      } else if (open && event.key === "ArrowDown") {
        event.preventDefault();
        setActive((value) => Math.min(value + 1, Math.max(results.length - 1, 0)));
      } else if (open && event.key === "ArrowUp") {
        event.preventDefault();
        setActive((value) => Math.max(value - 1, 0));
      } else if (open && event.key === "Enter" && results[active]) {
        event.preventDefault();
        onNavigate(results[active].id);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, onNavigate, open, results]);

  useEffect(() => setActive(0), [query]);

  return (
    <>
      <button type="button" className="quick-jump-trigger" onClick={() => { setOpen(true); setQuery(""); }} aria-haspopup="dialog" aria-expanded={open}>
        <Search size={14} />
        <span>Jump to a workspace</span>
        <kbd><Command size={10} /> K</kbd>
      </button>
      {open && (
        <div className="quick-jump-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <section className="quick-jump-dialog" role="dialog" aria-modal="true" aria-label="Navigate Qryntex">
            <div className="quick-jump-search">
              <Search size={17} />
              <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search divisions, workspaces and tools…" aria-label="Search Qryntex workspaces" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close quick jump"><X size={16} /></button>
            </div>
            <div className="quick-jump-results">
              <div className="quick-jump-label">{query ? "MATCHING WORKSPACES" : "SUGGESTED DESTINATIONS"}</div>
              {results.length ? results.map((item, index) => (
                <button type="button" key={item.id} className={"quick-jump-result " + (index === active ? "active" : "")} onMouseEnter={() => setActive(index)} onClick={() => { onNavigate(item.id); setOpen(false); }}>
                  <span className="quick-jump-result-copy"><small>{item.group}</small><b>{item.name}</b>{item.description && <span>{item.description}</span>}</span>
                  <ArrowRight size={15} />
                </button>
              )) : <div className="quick-jump-empty">No matching workspace. Try a division name or a different search.</div>}
            </div>
            <footer className="quick-jump-footer"><span>↑ ↓ Navigate</span><span>↵ Open workspace</span><span>Esc Close</span></footer>
          </section>
        </div>
      )}
    </>
  );
}
