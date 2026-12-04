const MAX_DELTA_MS = 100

/**
 * Computes a framerate-independent exponential smoothing factor in [0, 1].
 * Ensures identical interpolation speed across 60Hz, 120Hz, 144Hz, and 200Hz+
 * monitors while clamping frame-time spikes from tab switches or asset loads.
 */
export function expDampFactor(ratePerSecond: number, deltaTimeMs: number): number {
  const clampedDtSec = Math.min(Math.max(deltaTimeMs, 0), MAX_DELTA_MS) / 1000
  return 1 - Math.exp(-ratePerSecond * clampedDtSec)
}
