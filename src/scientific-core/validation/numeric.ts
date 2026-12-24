/**
 * Validate a physical input that must be strictly positive and finite.
 * Rejecting Infinity and NaN prevents invalid values propagating silently.
 */
export function assertPositiveFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(name + " must be a positive, finite number.");
  }
}
