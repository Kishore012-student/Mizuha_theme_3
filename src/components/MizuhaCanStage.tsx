import React, { useEffect, useRef } from 'react';
import { CAN_ASSETS } from '../data/mizuhaContent';
import { CanPose, clamp01, computeCanPose, lerp, smoothstep } from '../utils/scrollChoreography';

interface MizuhaCanStageProps {
  /** Ref holding the latest normalized scroll progress [0..1] for zero-re-render updates */
  progressRef: React.MutableRefObject<number>;
  /** Callback registered by the stage so the parent scroll listener triggers on-demand motion */
  onRegisterRenderTrigger: (trigger: () => void) => void;
  /**
   * Element the can settles onto during the final beat (the flanking trio cans),
   * so it lands seated with them on every viewport height instead of floating.
   */
  settleTargetRef?: React.MutableRefObject<HTMLElement | null>;
}

/**
 * Pixel parity with the previous WebGL stage:
 * a 32deg camera at z = 8.4 framed 2 * 8.4 * tan(16deg) = 4.8167 world units vertically,
 * so one choreography "world unit" is stageHeight / VISIBLE_WORLD_UNITS pixels.
 */
const VISIBLE_WORLD_UNITS = 2 * 8.4 * Math.tan((16 * Math.PI) / 180);

const RAD_TO_DEG = 180 / Math.PI;

/** Peak sideways tilt (deg) the front can view leans through while scrolling */
const MAX_TILT_Y_DEG = 18;

const POSE_KEYS: Array<keyof CanPose> = ['x', 'y', 'z', 'rotX', 'rotY', 'rotZ', 'scale'];

/**
 * Scroll-choreographed Mizuha aluminium can built entirely from the real front
 * product photograph: no WebGL, no 3D model, no filters. The can glides along
 * the authored path and leans into a gentle tilt as it travels.
 *
 * Everything is driven through a single composited transform on one wrapper to
 * keep mobile rendering glitch-free (no preserve-3d chains, no drop-shadow
 * filters, no rasterised layers being rescaled every frame).
 */
export const MizuhaCanStage: React.FC<MizuhaCanStageProps> = ({
  progressRef,
  onRegisterRenderTrigger,
  settleTargetRef,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const canRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const current: CanPose = { ...computeCanPose(progressRef.current, window.innerWidth) };
    let rafId = 0;
    let lastTime = performance.now();
    let disposed = false;

    const applyPose = (pose: CanPose) => {
      const unitPx = Math.max(240, stage.clientHeight) / VISIBLE_WORLD_UNITS;
      const x = pose.x * unitPx;
      const scale = pose.scale * (1 + pose.z * 0.16);
      let y = -pose.y * unitPx;

      // Final beat: blend the can down onto the flanking cans' baseline so it
      // settles with them on every viewport instead of floating between them.
      const settleT = smoothstep(0.9, 1, progressRef.current);
      if (settleT > 0 && settleTargetRef?.current && imgRef.current) {
        const stageRect = stage.getBoundingClientRect();
        const targetRect = settleTargetRef.current.getBoundingClientRect();
        let targetBottom = targetRect.bottom;
        for (const child of Array.from(settleTargetRef.current.children)) {
          targetBottom = Math.max(targetBottom, child.getBoundingClientRect().bottom);
        }
        const canHalfHeight = (imgRef.current.clientHeight * scale) / 2;
        const stageCenterY = stageRect.top + stageRect.height / 2;
        const settledY = targetBottom - canHalfHeight - stageCenterY;
        y = lerp(y, settledY, settleT);
      }

      // Tilt only (never a spin): the front view sways side to side along the
      // scroll path, tips back slightly on the entry beat, and settles square
      // and upright for the final trio reveal.
      const tiltYDeg = Math.sin(pose.rotY) * MAX_TILT_Y_DEG;
      const tiltXDeg = pose.rotX * RAD_TO_DEG * 0.55;
      const tiltZDeg = pose.rotZ * RAD_TO_DEG * 0.85;

      if (canRef.current) {
        canRef.current.style.transform =
          `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) ` +
          `scale(${scale.toFixed(4)}) ` +
          `perspective(1400px) ` +
          `rotateX(${tiltXDeg.toFixed(2)}deg) rotateY(${tiltYDeg.toFixed(2)}deg) rotateZ(${tiltZDeg.toFixed(2)}deg)`;
      }

      // Soft contact shadow: trails the can horizontally, lags it vertically,
      // and shrinks a touch as the can lifts away from the page.
      if (shadowRef.current) {
        const canH = imgRef.current ? imgRef.current.clientHeight : 310;
        const lift = clamp01(-y / (unitPx * 1.6));
        const shadowY = canH * 0.54 + y * 0.42;
        const shadowScale = (0.94 + pose.z * 0.22) * (1 - lift * 0.22);
        shadowRef.current.style.transform =
          `translate3d(${(x * 0.94).toFixed(2)}px, ${shadowY.toFixed(2)}px, 0) scale(${shadowScale.toFixed(4)})`;
        shadowRef.current.style.opacity = (0.62 - lift * 0.24).toFixed(3);
      }
    };

    const tick = () => {
      rafId = 0;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = computeCanPose(progressRef.current, window.innerWidth);
      const lambda = 13;
      const k = 1 - Math.exp(-lambda * dt);

      let diff = 0;
      for (const key of POSE_KEYS) {
        const delta = target[key] - current[key];
        current[key] += delta * k;
        diff += Math.abs(delta);
      }

      if (diff < 0.0025) {
        for (const key of POSE_KEYS) current[key] = target[key];
        applyPose(current);
        return;
      }

      applyPose(current);
      rafId = requestAnimationFrame(tick);
    };

    const requestRender = () => {
      if (disposed || rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    // Keep the settle target in sync while the trio cans finish rising.
    let settleRaf = 0;
    const watchSettle = () => {
      settleRaf = 0;
      if (disposed) return;
      if (progressRef.current > 0.8 && progressRef.current < 1) {
        requestRender();
        settleRaf = requestAnimationFrame(watchSettle);
      }
    };

    const requestSettleWatch = () => {
      if (!settleRaf && progressRef.current > 0.8 && progressRef.current < 1) {
        settleRaf = requestAnimationFrame(watchSettle);
      }
    };

    onRegisterRenderTrigger(() => {
      requestRender();
      requestSettleWatch();
    });
    window.addEventListener('resize', requestRender);
    applyPose(current);
    requestRender();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (settleRaf) cancelAnimationFrame(settleRaf);
      window.removeEventListener('resize', requestRender);
      onRegisterRenderTrigger(() => {});
    };
  }, [onRegisterRenderTrigger, progressRef, settleTargetRef]);

  return (
    <div
      ref={stageRef}
      data-testid="mizuha-can-stage"
      role="img"
      aria-label="Mizuha 300ml aluminium water can gliding and tilting on scroll"
      className="relative w-full h-full flex items-center justify-center"
    >
      {/* Soft grounded contact shadow (sibling layer, positioned by the same scroll pose) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="w-[132px] h-[24px] sm:w-[180px] sm:h-[32px] lg:w-[210px] lg:h-[38px] rounded-[50%]"
          style={{
            background:
              'radial-gradient(50% 50% at 50% 50%, rgba(7,54,111,0.32) 0%, rgba(7,54,111,0.13) 55%, rgba(7,54,111,0) 100%)',
            opacity: 0.62,
          }}
        />
      </div>

      {/* Moving product: one composited transform layer + the idle bob on the image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={canRef} className="will-change-transform">
          <img
            ref={imgRef}
            src={CAN_ASSETS.front}
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            className="animate-mizuha-can-bob w-[116px] sm:w-[152px] lg:w-[196px] aspect-[0.375] object-contain select-none pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
};