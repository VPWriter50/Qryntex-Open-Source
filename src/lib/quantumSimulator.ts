export type ComplexAmplitude = { re: number; im: number };
export type TwoQubitState = [ComplexAmplitude, ComplexAmplitude, ComplexAmplitude, ComplexAmplitude];

const ZERO: ComplexAmplitude = { re: 0, im: 0 };
const add = (a: ComplexAmplitude, b: ComplexAmplitude): ComplexAmplitude => ({ re: a.re + b.re, im: a.im + b.im });
const subtract = (a: ComplexAmplitude, b: ComplexAmplitude): ComplexAmplitude => ({ re: a.re - b.re, im: a.im - b.im });
const scale = (a: ComplexAmplitude, factor: number): ComplexAmplitude => ({ re: a.re * factor, im: a.im * factor });

export function initialTwoQubitState(): TwoQubitState {
  return [{ re: 1, im: 0 }, { ...ZERO }, { ...ZERO }, { ...ZERO }];
}

/** Apply a Hadamard gate to q0 or q1 in a two-qubit statevector. */
export function applyHadamard(state: TwoQubitState, qubit: 0 | 1): TwoQubitState {
  const bit = 1 << (1 - qubit);
  const next = [...state] as TwoQubitState;
  const invSqrt2 = 1 / Math.sqrt(2);
  for (let index = 0; index < 4; index += 1) {
    if ((index & bit) === 0) {
      const paired = index | bit;
      next[index] = scale(add(state[index], state[paired]), invSqrt2);
      next[paired] = scale(subtract(state[index], state[paired]), invSqrt2);
    }
  }
  return next;
}

/** Apply a CNOT gate with distinct control and target qubits. */
export function applyCnot(state: TwoQubitState, control: 0 | 1, target: 0 | 1): TwoQubitState {
  if (control === target) throw new RangeError('CNOT control and target must be different qubits.');
  const controlBit = 1 << (1 - control);
  const targetBit = 1 << (1 - target);
  const next = [...state] as TwoQubitState;
  for (let index = 0; index < 4; index += 1) {
    if ((index & controlBit) !== 0 && (index & targetBit) === 0) {
      const paired = index | targetBit;
      next[index] = state[paired];
      next[paired] = state[index];
    }
  }
  return next;
}

export function measureProbabilities(state: TwoQubitState): number[] {
  return state.map((amplitude) => amplitude.re * amplitude.re + amplitude.im * amplitude.im);
}
