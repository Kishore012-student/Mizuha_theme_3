export interface CanPose {
  /** Horizontal normalized offset in world units (-1.75 left to +1.75 right) */
  x: number;
  /** Vertical normalized offset in world units */
  y: number;
  /** Depth offset (positive brings can closer) */
  z: number;
  /** Tilt forward/back in radians (positive reveals top lid) */
  rotX: number;
  /** Spin around vertical axis in radians (0 = front MIZUHA, PI = back Nutrition label) */
  rotY: number;
  /** Sideways lean in radians */
  rotZ: number;
  /** Uniform scale multiplier */
  scale: number;
}

interface PoseKeyframe {
  t: number;
  pose: CanPose;
}

/**
 * Scroll-choreographed 3D aluminium can path matching the reference landing video:
 * 0.00 -> Enters from below showing metallic pull-tab lid, tucked left of Card 1 (PURE TASTE)
 * 0.22 -> Upright on right side beside Card 2 (ZERO PLASTIC), rotating to reveal side waves
 * 0.44 -> Glides left beside Card 3 (CHILLS FASTER), spinning through the back Tiruchirapalli nutrition label
 * 0.66 -> Glides right beside Card 4 (ZERO ADDITIVES), completing the 360° spin back toward front
 * 0.84 -> Moves dead center while turning upright and square
 * 1.00 -> Lands cleanly dead center facing front for the 3-Can Trio Reveal
 */
export const CAN_KEYFRAMES: PoseKeyframe[] = [
  {
    t: 0.0,
    pose: {
      x: -0.78,
      y: -1.15,
      z: 0.1,
      rotX: 0.52,
      rotY: -0.25,
      rotZ: 0.12,
      scale: 0.94,
    },
  },
  {
    t: 0.14,
    pose: {
      x: -0.72,
      y: -0.05,
      z: 0.15,
      rotX: 0.24,
      rotY: 0.18,
      rotZ: 0.06,
      scale: 0.98,
    },
  },
  {
    t: 0.34,
    pose: {
      x: 0.52,
      y: 0.02,
      z: 0.12,
      rotX: 0.08,
      rotY: Math.PI * 0.62,
      rotZ: -0.05,
      scale: 0.96,
    },
  },
  {
    t: 0.54,
    pose: {
      x: -0.58,
      y: 0.02,
      z: 0.12,
      rotX: 0.08,
      rotY: Math.PI * 1.15,
      rotZ: 0.05,
      scale: 0.96,
    },
  },
  {
    t: 0.74,
    pose: {
      x: 0.56,
      y: 0.02,
      z: 0.14,
      rotX: 0.06,
      rotY: Math.PI * 1.78,
      rotZ: -0.04,
      scale: 0.98,
    },
  },
  {
    t: 0.89,
    pose: {
      x: 0.0,
      y: -0.1,
      z: 0.25,
      rotX: 0.02,
      rotY: Math.PI * 2.0,
      rotZ: 0.0,
      scale: 1.04,
    },
  },
  {
    t: 1.0,
    pose: {
      x: 0.0,
      y: -0.45,
      z: 0.35,
      rotX: 0.0,
      rotY: Math.PI * 2.0,
      rotZ: 0.0,
      scale: 1.08,
    },
  },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes the interpolated 3D pose for the Mizuha aluminium can given normalized scroll progress [0..1].
 * Automatically scales horizontal sway on narrower viewports so the can never clips off-screen.
 */
export function computeCanPose(progress: number, viewportWidth = 1440): CanPose {
  const t = clamp01(progress);
  const horizontalScale = viewportWidth < 768 ? 0.28 : viewportWidth < 1100 ? 0.68 : 1.0;

  let prev = CAN_KEYFRAMES[0];
  let next = CAN_KEYFRAMES[CAN_KEYFRAMES.length - 1];

  for (let i = 0; i < CAN_KEYFRAMES.length - 1; i++) {
    if (t >= CAN_KEYFRAMES[i].t && t <= CAN_KEYFRAMES[i + 1].t) {
      prev = CAN_KEYFRAMES[i];
      next = CAN_KEYFRAMES[i + 1];
      break;
    }
  }

  const localT = smoothstep(prev.t, next.t, t);

  return {
    x: lerp(prev.pose.x, next.pose.x, localT) * horizontalScale,
    y: lerp(prev.pose.y, next.pose.y, localT),
    z: lerp(prev.pose.z, next.pose.z, localT),
    rotX: lerp(prev.pose.rotX, next.pose.rotX, localT),
    rotY: lerp(prev.pose.rotY, next.pose.rotY, localT),
    rotZ: lerp(prev.pose.rotZ, next.pose.rotZ, localT),
    scale: lerp(prev.pose.scale, next.pose.scale, localT) * (viewportWidth < 768 ? 0.82 : 1.0),
  };
}

/**
 * Computes normalized progress [0..1] for the Trio flanking cans rising into frame
 * during the final 16% of the scroll choreography stage.
 */
export function computeTrioRevealProgress(scrollProgress: number): number {
  return smoothstep(0.82, 0.98, clamp01(scrollProgress));
}
