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

export interface ResponsiveCameraFraming {
  fov: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
}

/**
 * Computes exact camera distance so a 3D hero bounding sphere of radius `subjectRadius`
 * fits cleanly inside BOTH horizontal and vertical frustums on any screen aspect ratio
 * (narrow portrait phones, tablets, and wide desktop displays) with zero edge clipping.
 */
export function computeResponsiveCameraFraming(
  aspect: number,
  subjectRadius: number,
  centerY: number,
  options?: {
    elevationRatio?: number;
    marginFactor?: number;
    portraitCenterShiftY?: number;
  },
): ResponsiveCameraFraming {
  const safeAspect = Math.max(0.35, Math.min(3.0, Number.isFinite(aspect) ? aspect : 1.6));
  const elevationRatio = options?.elevationRatio ?? 0.24;
  const marginFactor = options?.marginFactor ?? 1.24;
  const portraitShift = options?.portraitCenterShiftY ?? -0.18;

  const isPortrait = safeAspect < 0.85;
  const fov = isPortrait ? 44 : safeAspect < 1.2 ? 42 : 39;
  const vHalfRad = ((fov * Math.PI) / 180) * 0.5;
  const tanV = Math.tan(vHalfRad);
  const tanH = tanV * safeAspect;

  const effectiveRadius = subjectRadius * marginFactor;
  const distForHeight = effectiveRadius / tanV;
  const distForWidth = effectiveRadius / tanH;
  const dist = Math.max(distForHeight, distForWidth);

  const lookY = centerY + (isPortrait ? portraitShift : 0);
  const camY = lookY + dist * elevationRatio;

  return {
    fov,
    camPos: [0, Number(camY.toFixed(3)), Number(dist.toFixed(3))],
    lookAt: [0, Number(lookY.toFixed(3)), 0],
  };
}

export function evaluateDivePose(
  elapsedSec: number,
  idleCameraPos: [number, number, number] = [0, 1.85, 6.4],
  idleLookAt: [number, number, number] = [0, 0.95, 0],
): DivePose {
  const safeElapsed = Math.max(0, elapsedSec);
  const progress = clamp01(safeElapsed / DIVE_DURATION_SEC);

  // Phase 1 (0.00s - 0.55s): Sculpted brass 57 boutique seal unlatches
  const claspT = easeInOutCubic(smoothstep(0.0, 0.55, safeElapsed));
  const claspAngleRad = claspT * 1.38;

  // Phase 2 (0.28s - 1.38s): Double couture doors swing wide open past 90 deg (~119.2 deg = 2.08 rad)
  const lidT = easeInOutCubic(smoothstep(0.28, 1.38, safeElapsed));
  const lidAngleRad = lidT * 2.08;

  // Interior golden salon illumination & rising silk-dust particle bloom
  const interiorGlow = smoothstep(0.32, 1.35, safeElapsed);
  const particleActivity = smoothstep(0.38, 1.25, safeElapsed);
  const ringPulse = 0.72 + smoothstep(0.35, 2.35, safeElapsed) * 0.48;

  // Phase 3 (1.20s - 2.45s): Camera glides forward through the open couture archway into the illuminated salon
  const plungeT = easeInOutCubic(smoothstep(1.2, DIVE_DURATION_SEC, safeElapsed));
  const camX = quadraticBezier(idleCameraPos[0], 0.0, 0.0, plungeT);
  const camY = quadraticBezier(idleCameraPos[1], 1.55, 1.08, plungeT);
  const camZ = quadraticBezier(idleCameraPos[2], 2.15, 0.12, plungeT);

  const lookY = quadraticBezier(idleLookAt[1], 1.12, 1.05, plungeT);
  const lookZ = quadraticBezier(idleLookAt[2], -0.25, -1.2, plungeT);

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
