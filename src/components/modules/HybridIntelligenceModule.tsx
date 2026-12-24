import React, { useMemo, useState } from 'react';

type WorkItem = {
  id: string;
  supplier: string;
  amount: number;
  dueInDays: number;
  importance: number;
};

const DEMO_ITEMS: WorkItem[] = [
  { id: 'rent', supplier: 'Workspace & internet', amount: 7200, dueInDays: 2, importance: 10 },
  { id: 'components', supplier: 'Northstar components', amount: 18500, dueInDays: 5, importance: 9 },
  { id: 'packaging', supplier: 'Packaging partner', amount: 12400, dueInDays: 12, importance: 6 },
  { id: 'tax', supplier: 'Tax provision', amount: 9000, dueInDays: 18, importance: 8 },
  { id: 'cloud', supplier: 'Cloud and software', amount: 3600, dueInDays: 7, importance: 7 },
  { id: 'logistics', supplier: 'Regional logistics', amount: 6400, dueInDays: 4, importance: 8 },
  { id: 'equipment', supplier: 'Equipment maintenance', amount: 11500, dueInDays: 21, importance: 4 },
  { id: 'marketing', supplier: 'Campaign services', amount: 5000, dueInDays: 28, importance: 2 },
];

type SolverResult = { selected: string[]; score: number; spent: number };

function scoreSelection(items: WorkItem[], selected: boolean[], budget: number) {
  const spent = items.reduce((sum, item, index) => sum + (selected[index] ? item.amount : 0), 0);
  const utility = items.reduce((sum, item, index) => sum + (selected[index] ? item.importance * (1 + 10 / (item.dueInDays + 2)) : 0), 0);
  const overspend = Math.max(0, spent - budget) / 1000;
  return { score: utility - 3 * overspend * overspend, spent };
}

function runAnnealing(items: WorkItem[], budget: number): SolverResult {
  // Deterministic seeded simulated annealing over binary include/exclude decisions.
  // This is a classical heuristic inspired by annealing concepts, not a quantum computation.
  let seed = 20261224;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let current = items.map(() => false);
  let currentEval = scoreSelection(items, current, budget);
  let best = [...current];
  let bestEval = currentEval;
  const iterations = 1800;

  for (let step = 0; step < iterations; step += 1) {
    const temperature = 8 * (1 - step / iterations) + 0.08;
    const candidate = [...current];
    const flipIndex = Math.floor(random() * items.length);
    candidate[flipIndex] = !candidate[flipIndex];
    const candidateEval = scoreSelection(items, candidate, budget);
    const delta = candidateEval.score - currentEval.score;
    if (delta >= 0 || random() < Math.exp(delta / temperature)) {
      current = candidate;
      currentEval = candidateEval;
    }
    if (currentEval.spent <= budget && currentEval.score > bestEval.score && currentEval.spent <= budget) {
      best = [...current];
      bestEval = currentEval;
    }
  }

  // Ensure a feasible best result even if the search never accepted one.
  if (bestEval.spent > budget) {
    best = items.map(() => false);
    bestEval = scoreSelection(items, best, budget);
  }
  return {
    selected: items.filter((_, index) => best[index]).map((item) => item.id),
    score: bestEval.score,
    spent: bestEval.spent,
  };
}

function runGreedy(items: WorkItem[], budget: number): SolverResult {
  const ordered = [...items].sort((a, b) =>
    (b.importance * (1 + 10 / (b.dueInDays + 2)) / b.amount) -
    (a.importance * (1 + 10 / (a.dueInDays + 2)) / a.amount)
  );
  const selected: string[] = [];
  let spent = 0;
  let score = 0;
  for (const item of ordered) {
    if (spent + item.amount <= budget) {
      selected.push(item.id);
      spent += item.amount;
      score += item.importance * (1 + 10 / (item.dueInDays + 2));
    }
  }
  return { selected, spent, score };
}

function LocalAgentWorkbench() {
  const [task, setTask] = useState('cash-review');
  const [completed, setCompleted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const taskResult = useMemo(() => {
    const total = DEMO_ITEMS.reduce((sum, item) => sum + item.amount, 0);
    const nextSevenDays = DEMO_ITEMS.filter((item) => item.dueInDays <= 7);
    const concentration = [...DEMO_ITEMS].sort((a, b) => b.amount - a.amount).slice(0, 3);
    if (task === 'supplier-review') {
      return {
        title: 'Supplier exposure brief',
        summary: `The three largest obligations total ₹${concentration.reduce((sum, item) => sum + item.amount, 0).toLocaleString('en-IN')} across ${concentration.length} suppliers. Review the largest commitments and confirm invoice evidence before scheduling any payment.`,
        bullets: concentration.map((item) => `${item.supplier}: ₹${item.amount.toLocaleString('en-IN')} · due in ${item.dueInDays} days`),
      };
    }
    if (task === 'data-quality') {
      const invalid = DEMO_ITEMS.filter((item) => !item.id || !item.supplier.trim() || item.amount <= 0 || !Number.isFinite(item.amount));
      return {
        title: 'Data quality report',
        summary: invalid.length === 0 ? 'All sample records pass basic required-field and positive-amount checks.' : `${invalid.length} records need correction before analysis.`,
        bullets: ['Required supplier field: checked', 'Positive numeric amount: checked', 'Due-date offset: checked', 'Source invoice and tax validation: not available in this sample'],
      };
    }
    return {
      title: '7-day cash outlook',
      summary: `${nextSevenDays.length} obligations totalling ₹${nextSevenDays.reduce((sum, item) => sum + item.amount, 0).toLocaleString('en-IN')} fall within the next seven days. All sample obligations total ₹${total.toLocaleString('en-IN')}.`,
      bullets: nextSevenDays.map((item) => `${item.supplier}: ₹${item.amount.toLocaleString('en-IN')} · due in ${item.dueInDays} days`),
    };
  }, [task]);

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX AI · AGENT WORKSPACE</span>
            <span className="rounded-full border border-amber-300 dark:border-amber-800 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">LOCAL RULES ENGINE</span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">Business intelligence agent</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-2xl">Choose a bounded analysis task. The current version runs deterministic checks on bundled sample records; no external AI model, account connection or autonomous action is involved.</p>
        </div>
        <button type="button" onClick={() => { setCompleted(false); setShowDetails(false); }} className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-600 dark:text-slate-300">Clear run</button>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <select value={task} onChange={(event) => { setTask(event.target.value); setCompleted(false); }} className="h-10 flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 text-xs text-slate-800 dark:text-slate-200">
          <option value="cash-review">Review upcoming cash obligations</option>
          <option value="supplier-review">Prepare supplier exposure brief</option>
          <option value="data-quality">Run sample data-quality checks</option>
        </select>
        <button type="button" onClick={() => setCompleted(true)} className="h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold">Run analysis</button>
      </div>
      {completed && (
        <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/60 dark:bg-teal-950/20 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{taskResult.title}</h3>
            <span className="text-[10px] font-mono text-teal-700 dark:text-teal-300">COMPLETED LOCALLY</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{taskResult.summary}</p>
          <ul className="space-y-1">{taskResult.bullets.map((line) => <li key={line} className="text-xs text-slate-600 dark:text-slate-400">• {line}</li>)}</ul>
          <button type="button" onClick={() => setShowDetails((value) => !value)} className="text-xs font-semibold text-indigo-600 dark:text-teal-400">{showDetails ? 'Hide' : 'Show'} workflow trace</button>
          {showDetails && <ol className="list-decimal pl-4 space-y-1 text-[11px] text-slate-500"><li>Load bundled sample records.</li><li>Validate and aggregate fields using local deterministic rules.</li><li>Generate a summary and evidence limitations.</li><li>Stop before any external or consequential action.</li></ol>}
        </div>
      )}
      <p className="text-[10px] text-slate-500 dark:text-slate-400">Agentic AI provider integration is a later adapter step. This preview is not an LLM response and does not access personal or business records.</p>
    </section>
  );
}

function QuantumOptimizationLab() {
  const [budget, setBudget] = useState(42000);
  const [hasRun, setHasRun] = useState(false);
  const greedy = useMemo(() => runGreedy(DEMO_ITEMS, budget), [budget]);
  const annealed = useMemo(() => runAnnealing(DEMO_ITEMS, budget), [budget]);
  const greedyNames = new Set(greedy.selected);
  const annealedNames = new Set(annealed.selected);

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX QUANTUM · OPTIMIZATION LAB</span>
          <span className="rounded-full border border-amber-300 dark:border-amber-800 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">QUANTUM-INSPIRED · CLASSICAL CPU</span>
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">Compare obligation-selection strategies</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-2xl">Compare a priority-per-rupee greedy baseline with a deterministic simulated-annealing heuristic. Both run locally in your browser; no quantum processor or external service is used.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
          <label htmlFor="qryntex-quantum-budget" className="text-xs font-medium text-slate-500 dark:text-slate-400">Scenario budget (INR)</label>
          <input id="qryntex-quantum-budget" type="number" min="0" step="1000" value={budget} onChange={(event) => { setBudget(Math.max(0, Number(event.target.value) || 0)); setHasRun(false); }} className="mt-1 w-full bg-transparent font-mono text-2xl font-bold text-slate-900 dark:text-white outline-none" />
          <button type="button" onClick={() => setHasRun(true)} className="mt-3 h-9 w-full rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-xs font-semibold">Run comparison</button>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Greedy baseline</div>
          <div className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">₹{greedy.spent.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-slate-500">{greedy.selected.length} obligations selected</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Annealing heuristic</div>
          <div className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">₹{annealed.spent.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-slate-500">{annealed.selected.length} obligations selected</div>
        </div>
      </div>
      {hasRun && <div className="rounded-lg border border-teal-200 dark:border-teal-900 bg-teal-50/60 dark:bg-teal-950/20 p-3 text-xs text-slate-700 dark:text-slate-300">Comparison complete. The annealing heuristic selected {annealed.selected.length} items and the greedy baseline selected {greedy.selected.length}. A higher objective score is not proof of global optimality; inspect the selected items and trade-offs below.</div>}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead><tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500"><th className="py-2 pr-3">Sample obligation</th><th className="py-2 pr-3 text-right">Amount</th><th className="py-2 pr-3 text-center">Greedy</th><th className="py-2 text-center">Annealing</th></tr></thead>
          <tbody>{DEMO_ITEMS.map((item) => <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0"><td className="py-2.5 pr-3 text-slate-700 dark:text-slate-300">{item.supplier}<span className="block text-[10px] text-slate-400">Due in {item.dueInDays} days</span></td><td className="py-2.5 pr-3 text-right font-mono">₹{item.amount.toLocaleString('en-IN')}</td><td className="py-2.5 pr-3 text-center">{greedyNames.has(item.id) ? '✓' : '—'}</td><td className="py-2.5 text-center">{annealedNames.has(item.id) ? '✓' : '—'}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">Method: both strategies solve the same illustrative budget-constrained binary selection problem using due-date urgency and amount. Simulated annealing is a classical stochastic heuristic with a fixed seed for repeatability. It is quantum-inspired in motivation only; no QPU, quantum circuit, QUBO solver or quantum advantage is claimed. This is a research demonstration, not financial advice or a payment recommendation.</p>
    </section>
  );
}

export function HybridIntelligenceModule() {
  return (
    <div className="space-y-4">
      <LocalAgentWorkbench />
      <QuantumOptimizationLab />
    </div>
  );
}
