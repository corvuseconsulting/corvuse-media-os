export function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

export function average(values: number[]) {
  if (!values.length) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function safeDivide(numerator: number, denominator: number) {
  if (!denominator) {
    return 0;
  }

  const value = numerator / denominator;
  return Number.isFinite(value) ? value : 0;
}
