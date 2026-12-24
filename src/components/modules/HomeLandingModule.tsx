import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CircleDollarSign,
  Coins,
  Droplets,
  Eye,
  EyeOff,
  Globe,
  Layers,
  LineChart,
  Lock,
  Megaphone,
  Package,
  SearchCode,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Store,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ADMIN_MODULE_REGISTRY,
  ASSET_LIST,
  CORE_CONTRACTS,
  formatDisplayFiat,
  normalizeRegionCode,
  REGION_LIST,
  toInr,
} from '../../lib/config';
import { RouteId } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { HybridIntelligenceModule } from './HybridIntelligenceModule';

const MODULE_ICONS: Record<string, typeof Wallet> = {
  home: Layers,
  intelligence: SearchCode,
  'money-account': Wallet,
  'send-pay': Send,
  faucet: Droplets,
  onboarding: UserCheck,
  freelancer: Briefcase,
  payroll: Users,
  merchant: Store,
  remittance: Globe,
  treasury: Building2,
  'supply-chain': Package,
  dex: LineChart,
  markets: BarChart3,
  'paper-trading': TrendingUp,
  reputation: Award,
  'savings-circles': CircleDollarSign,
  tax: Calculator,
  quests: Trophy,
  transparency: BarChart3,
  'oco-token': Coins,
  explorer: SearchCode,
  learn: BookOpen,
  privacy: Lock,
  settings: Settings,
};

type BusinessObligation = {
  id: number;
  supplier: string;
  amount: number;
  dueDate: string;
};

const SAMPLE_OBLIGATIONS: BusinessObligation[] = [
  { id: 1, supplier: 'Northstar Components', amount: 18500, dueDate: '2027-01-05' },
  { id: 2, supplier: 'Workspace & Internet', amount: 7200, dueDate: '2027-01-02' },
  { id: 3, supplier: 'Packaging Partner', amount: 12400, dueDate: '2027-01-12' },
];

function BusinessOperationsWorkbench() {
  const [cashAvailable, setCashAvailable] = useState(30000);
  const [obligations, setObligations] = useState<BusinessObligation[]>(SAMPLE_OBLIGATIONS);
  const [supplier, setSupplier] = useState('');
  const [amount, setAmount] = useState('5000');
  const [dueDate, setDueDate] = useState('2027-01-15');
  const [showForm, setShowForm] = useState(false);

  const totalDue = obligations.reduce((sum, item) => sum + item.amount, 0);
  const today = new Date().toISOString().slice(0, 10);
  const overdueCount = obligations.filter((item) => item.dueDate < today).length;
  let remainingCash = Math.max(0, cashAvailable);
  const prioritized = [...obligations]
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.amount - b.amount)
    .map((item) => {
      const covered = item.amount <= remainingCash;
      if (covered) remainingCash -= item.amount;
      return { ...item, covered };
    });

  function addObligation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (!supplier.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0 || !dueDate) return;
    setObligations((current) => [
      ...current,
      { id: Date.now(), supplier: supplier.trim(), amount: parsedAmount, dueDate },
    ]);
    setSupplier('');
    setAmount('5000');
    setShowForm(false);
  }

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-teal-400">QRYNTEX FINANCE · FIRST WORKING PREVIEW</span>
            <span className="rounded-full border border-amber-300 dark:border-amber-800 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">LOCAL SAMPLE DATA</span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Business cash & obligations planner</h2>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-2xl">Try a simple cash-availability scenario, add supplier obligations and see a transparent due-date-first allocation. This preview runs in your browser and does not connect to bank accounts or move money.</p>
        </div>
        <button type="button" onClick={() => setShowForm((value) => !value)} className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 text-xs font-semibold whitespace-nowrap">{showForm ? 'Close form' : '＋ Add obligation'}</button>
      </div>

      {showForm && (
        <form onSubmit={addObligation} className="grid grid-cols-1 sm:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3">
          <label className="sm:col-span-2 text-xs font-medium text-slate-600 dark:text-slate-300">Supplier / obligation<input required value={supplier} onChange={(event) => setSupplier(event.target.value)} placeholder="e.g. Office rent" className="mt-1 w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-white" /></label>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Amount (INR)<input required min="1" step="0.01" type="number" value={amount} onChange={(event) => setAmount(event.target.value)} className="mt-1 w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-white" /></label>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Due date<input required type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className="mt-1 w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-white" /></label>
          <div className="sm:col-span-4 flex justify-end"><button type="submit" className="h-9 rounded-lg bg-slate-900 dark:bg-slate-700 text-white px-4 text-xs font-semibold">Add to scenario</button></div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400" htmlFor="qryntex-cash-available">Cash available (INR)</label>
          <input id="qryntex-cash-available" type="number" min="0" step="100" value={cashAvailable} onChange={(event) => setCashAvailable(Math.max(0, Number(event.target.value) || 0))} className="mt-1 w-full bg-transparent font-mono text-2xl font-bold text-slate-900 dark:text-white outline-none" />
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Total obligations</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">₹{totalDue.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-slate-500">{obligations.length} items in this scenario</div>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Cash after fully covered items</div>
          <div className={`mt-1 font-mono text-2xl font-bold ${remainingCash > 0 ? 'text-teal-600 dark:text-teal-400' : 'text-amber-600 dark:text-amber-400'}`}>₹{remainingCash.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-slate-500">{overdueCount} overdue by calendar date</div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Suggested due-date priority</h3>
          <button type="button" onClick={() => setObligations(SAMPLE_OBLIGATIONS)} className="text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:underline">Reset sample</button>
        </div>
        {prioritized.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 text-xs text-slate-500">No obligations added yet. Add one to start a scenario.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead><tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500"><th className="py-2 pr-3 font-medium">Priority</th><th className="py-2 pr-3 font-medium">Supplier</th><th className="py-2 pr-3 font-medium">Due</th><th className="py-2 pr-3 text-right font-medium">Amount</th><th className="py-2 text-right font-medium">Scenario result</th></tr></thead>
              <tbody>{prioritized.map((item, index) => (
                <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <td className="py-3 pr-3 font-mono text-slate-500">0{index + 1}</td>
                  <td className="py-3 pr-3 font-semibold text-slate-800 dark:text-slate-200">{item.supplier}</td>
                  <td className="py-3 pr-3 font-mono text-slate-500">{item.dueDate}</td>
                  <td className="py-3 pr-3 text-right font-mono text-slate-800 dark:text-slate-200">₹{item.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3 text-right"><span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${item.covered ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'}`}>{item.covered ? 'Covered in plan' : 'Cash shortfall'}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>
      <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">Method: obligations are sorted by due date, then amount; each item is marked covered only when the remaining scenario cash can cover it in full. This is a transparent illustrative heuristic, not accounting advice, a credit decision, a payment instruction or an optimized/quantum-computing result. Data is temporary and resets when the page is refreshed.</p>
    </section>
  );
}

export function HomeLandingModule() {
  const {
    identity,
    balances,
    transactions,
    blocks,
    jobs,
    streams,
    circles,
    quests,
    seasonPoints,
    displayCurrency,
    privacyPrefs,
    adminConfig,
    setPrivacyPref,
    navigate,
    claimDailyFaucet,
  } = useOnChainOneStore();

  const [sectionFilter, setSectionFilter] = useState<string>('All');
  const [faucetLoading, setFaucetLoading] = useState(false);

  const masked = privacyPrefs.hideBalances;
  const totalInr = ASSET_LIST.reduce((sum, a) => sum + toInr(a.symbol, balances[a.symbol]), 0);
  const currentRegion = REGION_LIST.find((r) => r.code === normalizeRegionCode(identity.region)) ?? REGION_LIST[0];
  const completedQuests = quests.filter((q) => q.completed).length;

  const sections = ['All', 'Core Account', 'Work & Ops', 'DEX & Markets', 'Credit & Tax', 'Ecosystem & Trust', 'System & Admin'];

  const directoryItems = useMemo(() => {
    const items = ADMIN_MODULE_REGISTRY.filter((m) => m.id !== 'home');
    if (sectionFilter === 'All') return items;
    return items.filter((m) => m.section === sectionFilter);
  }, [sectionFilter]);

  async function handleQuickFaucet() {
    setFaucetLoading(true);
    await claimDailyFaucet();
    setFaucetLoading(false);
  }

  return (
    <div className="space-y-8">
      {/* Live Admin Homepage Announcement */}
      {adminConfig.homepageAnnouncement.trim() && (
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/40 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-indigo-900 dark:text-indigo-200">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>{adminConfig.homepageAnnouncement}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="font-semibold text-indigo-700 dark:text-teal-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Manage in Admin →
          </button>
        </div>
      )}

      {/* Split Hero Focal Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span>Base Sepolia Testnet</span>
              <span aria-hidden="true">·</span>
              <span>Smart Account UX (Simulated)</span>
              <span aria-hidden="true">·</span>
              <span>Zero Real Monetary Value</span>
              <span aria-hidden="true">·</span>
              <span>14 Demo Regions</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight text-balance">
              Cross-Border Payments, Global Work & Finance — One Demo Workspace
            </h1>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Qryntex is a testnet product demo for cross-border payment orchestration. Most balances, transfers, FX, escrow and fiat flows are local simulations. Only the Settings wallet panel supports native test ETH on Base Sepolia; the connected wallet pays gas. No paymaster, USDC contract or fiat payout partner is connected.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('money-account')}
                className="h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Wallet className="h-4 w-4" />
                <span>Open Money Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleQuickFaucet}
                disabled={faucetLoading || !adminConfig.faucetEnabled}
                className="h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Droplets className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>
                  {!adminConfig.faucetEnabled
                    ? 'Faucet Paused by Admin'
                    : faucetLoading
                    ? 'Minting Test Tokens...'
                    : 'Claim Daily Test Faucet'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('admin')}
                className="h-11 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-rose-400 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldAlert className="h-4 w-4 text-rose-500" />
                <span>Admin Control Center</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span>Active Region: <strong className="text-slate-800 dark:text-slate-200">{currentRegion.label}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Gas Mode: <strong className="text-teal-600 dark:text-teal-400">Wallet-paid test ETH · No paymaster</strong></span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => navigate('learn')}
                className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
              >
                Read 8-Chapter Testnet Playbook →
              </button>
            </div>
          </div>
        </div>

        {/* Live Smart Account Snapshot Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-indigo-300">Local Demo Account (Fixture)</div>
              <div className="text-lg font-bold tracking-tight mt-0.5">@{identity.username}</div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                {identity.smartAccountAddress.slice(0, 10)}...{identity.smartAccountAddress.slice(-6)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPrivacyPref('hideBalances', !masked)}
              className="h-9 rounded-lg border border-white/15 bg-white/10 hover:bg-white/15 px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {masked ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{masked ? 'Show' : 'Mask'}</span>
            </button>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-300">Combined Test Portfolio Value ({displayCurrency})</div>
            <div className="font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight">
              {masked ? '••••••' : formatDisplayFiat(totalInr, displayCurrency)}
            </div>
            <div className="text-[11px] text-teal-300 font-mono">
              Simulated Human Score: {identity.humanScore}/100 · Test Data Only
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/10 text-xs">
            {ASSET_LIST.map((a) => (
              <div key={a.symbol} className="rounded-lg bg-white/5 px-2.5 py-2">
                <div className="text-[11px] text-slate-400 font-semibold">{a.symbol}</div>
                <div className="font-mono tabular-nums font-bold text-white mt-0.5">
                  {masked
                    ? '••••'
                    : balances[a.symbol].toLocaleString('en-US', {
                        maximumFractionDigits: a.symbol === 'tETH' || a.symbol === 'tBTC' ? 3 : 0,
                      })}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('send-pay')}
              className="h-9 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Send / Scan QR
            </button>
            <button
              type="button"
              onClick={() => navigate('dex')}
              className="h-9 rounded-lg border border-white/20 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              Swap on DEX
            </button>
          </div>
        </div>
      </section>

      <BusinessOperationsWorkbench />

      <HybridIntelligenceModule />

      {/* 4-Column Live Ecosystem KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Money Account Assets</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            {masked ? '••••••' : formatDisplayFiat(totalInr, displayCurrency)}
          </div>
          <div className="text-[11px] text-teal-600 dark:text-teal-400">6 test assets across 14 demo regions</div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Simulated Block & Ledger</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            #{blocks[0]?.number.toLocaleString('en-US')}
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
            {transactions.length} recorded test receipts
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Work, Streams & Circles (Demo)</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            {jobs.length} Demo Escrows · {streams.filter((s) => s.active).length} Demo Streams
          </div>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">
            {circles.length} demo savings circles
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Local Testnet Demo Campaign</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            {seasonPoints.toLocaleString('en-US')} pts
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-mono tabular-nums">
            {completedQuests}/{quests.length} core missions completed
          </div>
        </div>
      </section>

      {/* Interactive Feature & Section Directory (24 Demo Modules, Local Admin State) */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Complete Platform Directory & Section Switchboard
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Jump directly to any module across Core Account, Work & Commerce, DEX & Markets, Credit & Tax, Ecosystem, or Admin Controls.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {sections.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionFilter === sec
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {directoryItems.map((item) => {
            const Icon = MODULE_ICONS[item.id] ?? Layers;
            const cfg = adminConfig.moduleConfigs[item.id];
            const status = cfg?.status ?? item.defaultStatus;
            const statusTone =
              status === 'Active'
                ? 'text-teal-600 dark:text-teal-400'
                : status === 'Simulated'
                ? 'text-indigo-600 dark:text-indigo-400'
                : status === 'Maintenance'
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-red-600 dark:text-red-400';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id as RouteId)}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 p-5 flex flex-col justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">{item.section}</span>
                    <span className={`font-mono font-semibold ${statusTone}`}>{status}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-indigo-600 dark:text-teal-400 shrink-0" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.summary}</p>
                  {cfg?.notice && (
                    <div className="text-[11px] font-mono text-amber-600 dark:text-amber-300">
                      Notice: {cfg.notice}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-indigo-600 dark:text-teal-400">
                  <span>Open Section</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8-Layer Shared Core Architecture Map */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              8-Layer Shared Core Architecture (Simulated OpenZeppelin Standards)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Demo workflows share local browser state and simulated identity. The architecture layers below are design placeholders, not deployed or connected contracts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('explorer')}
            className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 text-xs font-semibold text-indigo-600 dark:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SearchCode className="h-3.5 w-3.5" />
            <span>Inspect in Block Explorer</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {CORE_CONTRACTS.map((c) => (
            <div
              key={c.layer}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-1"
            >
              <div className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-teal-400">
                {c.layer}
              </div>
              <div className="font-bold text-slate-900 dark:text-white">{c.name}</div>
              <div className="text-[11px] text-slate-500">{c.standard}</div>
              <div className="font-mono text-[10.5px] text-slate-400 pt-1 truncate">{c.address}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust, Privacy & Admin Shortcuts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-teal-500" />
              <span>Privacy Policy & Client-Side Data Vault</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Audit exact localStorage bytes, mask balances, enforce Strict Allowlist Mode, export JSON, or erase local records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('privacy')}
            className="h-9 rounded-lg bg-slate-900 dark:bg-slate-800 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Vault
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldAlert className="h-4 w-4 text-rose-500" />
              <span>Admin Control Center (/admin)</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage local demo switches, test balances, simulated disputes, and illustrative DEX/FX settings. No deployed contracts or payment providers are controlled here.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="h-9 rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Admin
          </button>
        </div>
      </section>
    </div>
  );
}
