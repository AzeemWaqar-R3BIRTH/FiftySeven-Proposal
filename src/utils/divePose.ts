export const DIVE_DURATION_SEC = 2.45;

export interface DivePose {
  /** Normalized timeline progress in [0, 1] */
  progress: number;
  /** Front brass clasp rotation in radians (0 = latched, ~1.38 = open) */
  claspAngleRad: number;
  /** Rear-hinged couture lid opening angle in radians (0 = closed, ~2.08 = 119 deg open) */
  lidAngleRad: number;
  /** Interior point light & glowing portal ring intensity in [0, 1] */
  interiorGlow: number;
  /** Rising silk/oud particle intensity in [0, 1] */
  particleActivity: number;
  /** Concentric vortex ring scale multiplier */
  ringPulse: number;
  /** Camera world position [x, y, z] */
  cameraPos: [number, number, number];
  /** Camera look-at target [x, y, z] */
  lookAt: [number, number, number];
  /** Additional FOV widening in degrees [0, 34] */
  fovBoostDeg: number;
  /** Warm veil transition opacity into Chapter 01 in [0, 1] */
  veilOpacity: number;
  /** True once elapsedSec >= DIVE_DURATION_SEC */
  done: boolean;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value) || value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function quadraticBezier(p0: number, p1: number, p2: number, t: number): number {
  const u = clamp01(t);
  const inv = 1 - u;
  return inv * inv * p0 + 2 * inv * u * p1 + u * u * p2;
}

export function shouldBypassIntro(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) return true;
  if (!search) return false;
  try {
    const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}

export function evaluateDivePose(
  elapsedSec: number,
  idleCameraPos: [number, number, number] = [0, 1.55, 5.2],
): DivePose {
  const safeElapsed = Math.max(0, elapsedSec);
  const progress = clamp01(safeElapsed / DIVE_DURATION_SEC);

  // Phase 1 (0.00s - 0.55s): Sculpted brass clasp pops open
  const claspT = easeInOutCubic(smoothstep(0.0, 0.55, safeElapsed));
  const claspAngleRad = claspT * 1.38;

  // Phase 2 (0.28s - 1.38s): Hinged lid swings past 90 degrees (~119.2 deg = 2.08 rad)
  // Fully opened past 90 deg well before the plunge begins at 1.25s
  const lidT = easeInOutCubic(smoothstep(0.28, 1.38, safeElapsed));
  const lidAngleRad = lidT * 2.08;

  // Interior golden illumination & rising particle bloom
  const interiorGlow = smoothstep(0.32, 1.35, safeElapsed);
  const particleActivity = smoothstep(0.38, 1.25, safeElapsed);
  const ringPulse = 0.72 + smoothstep(0.35, 2.35, safeElapsed) * 0.48;

  // Phase 3 (1.20s - 2.45s): Camera arcs overhead on quadratic Bezier and plunges inside
  const plungeT = easeInOutCubic(smoothstep(1.2, DIVE_DURATION_SEC, safeElapsed));
  const camX = quadraticBezier(idleCameraPos[0], 0.0, 0.0, plungeT);
  const camY = quadraticBezier(idleCameraPos[1], 3.9, 0.28, plungeT);
  const camZ = quadraticBezier(idleCameraPos[2], 2.1, 0.06, plungeT);

  const lookY = quadraticBezier(0.36, 0.2, -0.95, plungeT);
  const lookZ = quadraticBezier(0.0, 0.0, -0.05, plungeT);

  const fovBoostDeg = smoothstep(1.3, DIVE_DURATION_SEC, safeElapsed) * 34;
  const veilOpacity = smoothstep(1.92, DIVE_DURATION_SEC, safeElapsed);
  const done = safeElapsed >= DIVE_DURATION_SEC;

  return {
    progress,
    claspAngleRad,
    lidAngleRad,
    interiorGlow,
    particleActivity,
    ringPulse,
    cameraPos: [camX, camY, camZ],
    lookAt: [0, lookY, lookZ],
    fovBoostDeg,
    veilOpacity,
    done,
  };
}
