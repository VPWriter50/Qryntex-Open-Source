export type OptimizationWorkItem = {
  id: string;
  supplier: string;
  amount: number;
  dueInDays: number;
  importance: number;
};

export type OptimizationResult = {
  selected: string[];
  score: number;
  spent: number;
};

function evaluate(items: OptimizationWorkItem[], selected: boolean[], budget: number) {
  const spent = items.reduce((sum, item, index) => sum + (selected[index] ? item.amount : 0), 0);
  const utility = items.reduce((sum, item, index) => sum + (selected[index] ? item.importance * (1 + 10 / (item.dueInDays + 2)) : 0), 0);
  const overspend = Math.max(0, spent - budget) / 1000;
  return { score: utility - 3 * overspend * overspend, spent };
}

/** Deterministic simulated-annealing heuristic; it is not a quantum computation. */
export function runSimulatedAnnealing(items: OptimizationWorkItem[], budget: number): OptimizationResult {
  if (!Number.isFinite(budget) || budget < 0) throw new RangeError('Budget must be a finite non-negative number.');
  if (items.some((item) => !Number.isFinite(item.amount) || item.amount < 0 || !Number.isFinite(item.importance) || item.importance < 0 || !Number.isFinite(item.dueInDays) || item.dueInDays < 0)) {
    throw new RangeError('Work items must have non-negative finite amounts, importance and due dates.');
  }
  if (items.length === 0 || budget === 0) return { selected: [], score: 0, spent: 0 };

  let seed = 20261224;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let current = items.map(() => false);
  let currentEval = evaluate(items, current, budget);
  let best = [...current];
  let bestEval = currentEval;
  const iterations = 1800;

  for (let step = 0; step < iterations; step += 1) {
    const temperature = 8 * (1 - step / iterations) + 0.08;
    const candidate = [...current];
    const flipIndex = Math.floor(random() * items.length);
    candidate[flipIndex] = !candidate[flipIndex];
    const candidateEval = evaluate(items, candidate, budget);
    const delta = candidateEval.score - currentEval.score;
    if (delta >= 0 || random() < Math.exp(delta / temperature)) {
      current = candidate;
      currentEval = candidateEval;
    }
    if (currentEval.spent <= budget && currentEval.score > bestEval.score) {
      best = [...current];
      bestEval = currentEval;
    }
  }
  return {
    selected: items.filter((_, index) => best[index]).map((item) => item.id),
    score: bestEval.score,
    spent: bestEval.spent,
  };
}

/** Greedy priority-per-rupee baseline for the same illustrative objective. */
export function runGreedySelection(items: OptimizationWorkItem[], budget: number): OptimizationResult {
  if (!Number.isFinite(budget) || budget < 0) throw new RangeError('Budget must be a finite non-negative number.');
  const ordered = [...items].sort((a, b) =>
    (b.importance * (1 + 10 / (b.dueInDays + 2)) / Math.max(1, b.amount)) -
    (a.importance * (1 + 10 / (a.dueInDays + 2)) / Math.max(1, a.amount))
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
