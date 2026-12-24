export type LinearForecast = { slope: number; intercept: number; predictions: number[] };

/** Ordinary least-squares trend baseline for a short, ordered numeric series. */
export function fitLinearForecast(values: number[], horizon = 3): LinearForecast {
  if (values.length < 2 || values.some((value) => !Number.isFinite(value))) {
    throw new RangeError('At least two finite observations are required.');
  }
  if (!Number.isInteger(horizon) || horizon < 1 || horizon > 24) {
    throw new RangeError('Forecast horizon must be an integer from 1 to 24.');
  }
  const n = values.length;
  const meanX = (n - 1) / 2;
  const meanY = values.reduce((sum, value) => sum + value, 0) / n;
  const numerator = values.reduce((sum, value, index) => sum + (index - meanX) * (value - meanY), 0);
  const denominator = values.reduce((sum, _, index) => sum + (index - meanX) ** 2, 0);
  const slope = denominator === 0 ? 0 : numerator / denominator;
  const intercept = meanY - slope * meanX;
  return {
    slope,
    intercept,
    predictions: Array.from({ length: horizon }, (_, index) => intercept + slope * (n + index)),
  };
}
