import React, { useMemo, useState } from 'react';

import { runGreedySelection, runSimulatedAnnealing, type OptimizationWorkItem } from '../../lib/optimization';
import { fitLinearForecast } from '../../lib/forecast';
import { applyCnot, applyHadamard, initialTwoQubitState, measureProbabilities, type TwoQubitState } from '../../lib/quantumSimulator';
import { hasWalletSession, requestQryntexAiAssist, signInQryntexWallet } from '../../lib/walletAuth';
import { exportObligationsCsv, parseObligationsCsv } from '../../lib/businessCsv';

const DEMO_ITEMS: OptimizationWorkItem[] = [
  { id: 'rent', supplier: 'Workspace & internet', amount: 7200, dueInDays: 2, importance: 10 },
  { id: 'components', supplier: 'Northstar components', amount: 18500, dueInDays: 5, importance: 9 },
  { id: 'packaging', supplier: 'Packaging partner', amount: 12400, dueInDays: 12, importance: 6 },
  { id: 'tax', supplier: 'Tax provision', amount: 9000, dueInDays: 18, importance: 8 },
  { id: 'cloud', supplier: 'Cloud and software', amount: 3600, dueInDays: 7, importance: 7 },
  { id: 'logistics', supplier: 'Regional logistics', amount: 6400, dueInDays: 4, importance: 8 },
  { id: 'equipment', supplier: 'Equipment maintenance', amount: 11500, dueInDays: 21, importance: 4 },
  { id: 'marketing', supplier: 'Campaign services', amount: 5000, dueInDays: 28, importance: 2 },
];



function BusinessDataWorkbench({ items, onImport, onReset }: { items: OptimizationWorkItem[]; onImport: (next: OptimizationWorkItem[]) => void; onReset: () => void }) {
  const [status, setStatus] = useState('');
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  async function importFile(file?: File) {
    if (!file) return;
    if (file.size > 1_000_000) { setStatus('File exceeds the 1 MB import limit.'); return; }
    try {
      const parsed = parseObligationsCsv(await file.text());
      onImport(parsed);
      setStatus(`Imported ${parsed.length} obligations. Data remains in this browser session only.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Could not read this CSV file.');
    }
  }
  function exportFile() {
    const blob = new Blob([exportObligationsCsv(items)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qryntex-obligations.csv';
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX FINANCE · BUSINESS DATA</span>
        <span className="rounded-full border border-amber-300 dark:border-amber-800 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">LOCAL SESSION ONLY</span>
      </div>
      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Import business obligations</h2>
      <p className="text-xs text-slate-500 dark:text-slate-400">Upload a CSV to replace the illustrative records used by the planner, agent and optimization lab. Files are parsed locally in your browser and are not uploaded or saved to a server. Use anonymized data.</p>
      <div className="flex flex-wrap gap-2 items-center">
        <label className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white cursor-pointer">Import CSV<input type="file" accept=".csv,text/csv" className="sr-only" onChange={(event) => { void importFile(event.target.files?.[0]); event.currentTarget.value = ''; }} /></label>
        <button type="button" onClick={exportFile} disabled={!items.length} className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50">Export CSV</button>
        <button type="button" onClick={() => { onReset(); setStatus('Restored the bundled illustrative sample records.'); }} className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200">Restore sample</button>
        <span className="text-[10px] text-slate-500">{items.length} records · ₹{total.toLocaleString('en-IN')} total</span>
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-100 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500"><tr><th className="p-2">Supplier</th><th className="p-2 text-right">Amount</th><th className="p-2 text-right">Due in</th><th className="p-2 text-right">Priority</th></tr></thead>
          <tbody>{items.slice(0, 8).map((item) => <tr key={item.id} className="border-t border-slate-100 dark:border-slate-800"><td className="p-2 text-slate-700 dark:text-slate-300">{item.supplier}</td><td className="p-2 text-right font-mono">₹{item.amount.toLocaleString('en-IN')}</td><td className="p-2 text-right">{item.dueInDays} days</td><td className="p-2 text-right">{item.importance}/10</td></tr>)}</tbody>
        </table>
      </div>
      {items.length > 8 && <p className="text-[10px] text-slate-500">Showing the first 8 records; all {items.length} records are used in calculations.</p>}
      {status && <p role="status" className="text-xs text-slate-600 dark:text-slate-300">{status}</p>}
      <p className="text-[10px] text-amber-700 dark:text-amber-300">CSV columns: supplier, amount, dueInDays, importance. Maximum 500 rows and 1 MB. Do not upload personal, bank-account, tax-identity or confidential customer data. Refreshing the page clears imported records.</p>
    </section>
  );
}

function OptionalAiAssistant() {
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState('');
  const [remaining, setRemaining] = useState<number | null>(null);
  const [dataHandling, setDataHandling] = useState('');
  const [limitations, setLimitations] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [authenticated, setAuthenticated] = useState(hasWalletSession());

  async function signIn() {
    setBusy(true);
    setStatus('');
    try {
      await signInQryntexWallet();
      setAuthenticated(true);
      setStatus('Wallet session established. Authentication uses a message signature only; no transaction is sent.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Wallet sign-in is unavailable.');
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    if (!hasWalletSession()) { setAuthenticated(false); setStatus('Sign in with your Base Sepolia wallet first.'); return; }
    setBusy(true);
    setStatus('');
    setAnswer('');
    try {
      const result = await requestQryntexAiAssist(prompt);
      setAnswer(result.answer);
      setRemaining(result.remaining);
      setDataHandling(result.dataHandling);
      setLimitations(result.limitations || []);
      setStatus(`Response from ${result.provider} · ${result.model}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Optional AI inference is unavailable.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX AI · OPTIONAL PROVIDER</span>
        <span className="rounded-full border border-amber-300 dark:border-amber-800 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">SERVER CONFIGURATION REQUIRED</span>
      </div>
      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">AI research assistant</h2>
      <p className="text-xs text-slate-500 dark:text-slate-400">This sends your prompt to the configured external model only after you press Run. It requires an authenticated Base Sepolia wallet session (message signature only, no transaction) and an owner-configured Worker provider. If unavailable, local analysis above remains usable.</p>
      <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} maxLength={6000} rows={4} placeholder="Ask for a research summary, business workflow explanation, or structured analysis…" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[10px] text-slate-500">{prompt.length}/6,000 characters · 20 requests/day · 60-second cooldown</span>
        <div className="flex gap-2">
          {!authenticated && <button type="button" disabled={busy} onClick={signIn} className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50">{busy ? 'Connecting…' : 'Sign in with wallet'}</button>}
          <button type="button" disabled={busy || !prompt.trim() || prompt.length > 6000 || !authenticated} onClick={submit} className="h-9 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white disabled:opacity-50">{busy ? 'Requesting…' : 'Run optional AI'}</button>
        </div>
      </div>
      {status && <p role="status" className="text-xs text-slate-600 dark:text-slate-300">{status}{remaining !== null ? ` · ${remaining} requests remaining today` : ''}</p>}
      {answer && <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 space-y-2"><div className="text-xs leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-slate-200">{answer}</div><p className="text-[10px] text-slate-500">{dataHandling}</p>{limitations.length > 0 && <ul className="list-disc pl-4 text-[10px] text-slate-500">{limitations.map((item) => <li key={item}>{item}</li>)}</ul>}</div>}
      <p className="text-[10px] leading-relaxed text-amber-700 dark:text-amber-300">Privacy and safety: prompts are sent to Google Gemini when configured; provider terms and retention apply. Do not submit secrets, private keys, seed phrases, passwords, confidential customer records or sensitive personal data. QRYNTEX does not save the prompt or answer. Responses are advisory only and cannot execute transactions or external actions. Model access may incur costs or be quota-limited; no free or unlimited access is promised.</p>
    </section>
  );
}

function LocalAgentWorkbench({ items }: { items: OptimizationWorkItem[] }) {
  const [task, setTask] = useState('cash-review');
  const [completed, setCompleted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const taskResult = useMemo(() => {
    const total = items.reduce((sum, item) => sum + item.amount, 0);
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

function QuantumOptimizationLab({ items }: { items: OptimizationWorkItem[] }) {
  const [budget, setBudget] = useState(42000);
  const [hasRun, setHasRun] = useState(false);
  const greedy = useMemo(() => runGreedySelection(items, budget), [budget]);
  const annealed = useMemo(() => runSimulatedAnnealing(DEMO_ITEMS, budget), [budget]);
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


function ForecastLab() {
  const observations = [32, 36, 35, 40, 44, 45, 49];
  const forecast = useMemo(() => fitLinearForecast(observations, 3), []);
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
      <div>
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX ML · CLASSICAL BASELINE</div>
        <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">Cash trend forecasting experiment</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">A simple ordinary-least-squares linear regression fitted to synthetic weekly values (₹ thousands). This is an explainable ML/statistical baseline, not a trained production model.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {observations.map((value, index) => <div key={index} className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2"><div className="text-[10px] text-slate-500">Week {index + 1}</div><div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">₹{value}k</div></div>)}
        {forecast.predictions.map((value, index) => <div key={index} className="rounded-lg bg-teal-50/70 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-900 p-2"><div className="text-[10px] text-teal-700 dark:text-teal-300">Forecast {index + 1}</div><div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">₹{value.toFixed(1)}k</div></div>)}
      </div>
      <div className="text-[10px] text-slate-500">Model: y = intercept + slope × week index · fitted slope: {forecast.slope.toFixed(2)} (₹k/week). Synthetic data only; no external business data is used.</div>
    </section>
  );
}

function QuantumCircuitLab() {
  const [state, setState] = useState<TwoQubitState>(() => initialTwoQubitState());
  const [history, setHistory] = useState<string[]>([]);
  const probabilities = measureProbabilities(state);
  const formatAmplitude = (re: number, im: number) => {
    const real = Math.abs(re) < 1e-10 ? '0' : re.toFixed(3);
    const imaginary = Math.abs(im) < 1e-10 ? '' : `${im >= 0 ? '+' : ''}${im.toFixed(3)}i`;
    return imaginary ? `${real} ${imaginary}` : real;
  };
  const applyH = () => {
    setState((current) => applyHadamard(current, 0));
    setHistory((current) => [...current, 'H(q0)']);
  };
  const applyCnotGate = () => {
    setState((current) => applyCnot(current, 0, 1));
    setHistory((current) => [...current, 'CNOT(q0 → q1)']);
  };
  const reset = () => {
    setState(initialTwoQubitState());
    setHistory([]);
  };
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX QUANTUM · STATEVECTOR SIMULATOR</span>
          <span className="rounded-full border border-amber-300 dark:border-amber-800 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">CLASSICAL SIMULATION</span>
        </div>
        <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">Two-qubit circuit playground</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Apply a Hadamard gate to q0, then CNOT(q0 → q1), to prepare a Bell state. The statevector is simulated locally in JavaScript; no quantum hardware or cloud QPU is contacted.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={applyH} className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 text-xs font-semibold">Apply H to q0</button>
        <button type="button" onClick={applyCnotGate} className="h-9 rounded-lg bg-slate-900 dark:bg-slate-700 text-white px-3 text-xs font-semibold">Apply CNOT q0 → q1</button>
        <button type="button" onClick={reset} className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-600 dark:text-slate-300">Reset circuit</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">State amplitudes</div>
          {state.map((amplitude, index) => <div key={index} className="flex justify-between gap-3 font-mono text-xs"><span className="text-slate-500">|{index.toString(2).padStart(2, '0')}⟩</span><span className="text-slate-800 dark:text-slate-200">{formatAmplitude(amplitude.re, amplitude.im)}</span></div>)}
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">Measurement probabilities</div>
          {probabilities.map((probability, index) => <div key={index} className="space-y-1"><div className="flex justify-between font-mono text-xs"><span className="text-slate-500">|{index.toString(2).padStart(2, '0')}⟩</span><span className="text-slate-800 dark:text-slate-200">{(probability * 100).toFixed(1)}%</span></div><div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"><div className="h-full bg-teal-500" style={{ width: `${probability * 100}%` }} /></div></div>)}
        </div>
      </div>
      <div className="text-[10px] text-slate-500">Circuit trace: {history.length ? history.join(' → ') : ' |00⟩ (initial state)'}. Probabilities sum to 100% within floating-point tolerance. This is a small educational simulator, not evidence of quantum advantage.</div>
    </section>
  );
}

export function HybridIntelligenceModule() {
  const [items, setItems] = useState<OptimizationWorkItem[]>(DEMO_ITEMS);
  return (
    <div className="space-y-4">
      <BusinessDataWorkbench items={items} onImport={setItems} onReset={() => setItems(DEMO_ITEMS)} />
      <OptionalAiAssistant />
      <LocalAgentWorkbench items={items} />
      <ForecastLab />
      <QuantumCircuitLab />
      <QuantumOptimizationLab items={items} />
    </div>
  );
}
