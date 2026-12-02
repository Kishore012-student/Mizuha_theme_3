import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CAN_ASSETS } from '../data/mizuhaContent';
import { computeCanPose } from '../utils/scrollChoreography';

interface MizuhaCan3DProps {
  /** Ref holding the latest normalized scroll progress [0..1] for zero-re-render updates */
  progressRef: React.MutableRefObject<number>;
  /** Callback registered by the canvas so the parent scroll listener triggers on-demand renders */
  onRegisterRenderTrigger: (trigger: () => void) => void;
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Stitches the user's 4 real orthographic Mizuha can photographs (left, front, right, back)
 * onto a seamless 2048x1024 cylindrical wraparound label CanvasTexture.
 */
function buildWraparoundLabelTexture(
  imgs: { left: HTMLImageElement; front: HTMLImageElement; right: HTMLImageElement; back: HTMLImageElement },
  maxAnisotropy: number
): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Clean snow-white satin aluminium base
  ctx.fillStyle = '#F6F9FC';
  ctx.fillRect(0, 0, width, height);

  // Order: [left, front, right, back] so that rotating the cylinder by -0.75*PI
  // centers `front` squarely at +Z, `right` at +X, `back` at -Z, `left` at -X.
  const ordered = [imgs.left, imgs.front, imgs.right, imgs.back];
  const slotW = width / 4;

  ordered.forEach((img, idx) => {
    // Crop away the curved silver metallic rim edges & top/bottom tapers
    const sx = img.naturalWidth * 0.085;
    const sw = img.naturalWidth * 0.83;
    const sy = img.naturalHeight * 0.088;
    const sh = img.naturalHeight * 0.858;
    const dx = idx * slotW;
    ctx.drawImage(img, sx, sy, sw, sh, dx, 0, slotW + 2, height);
  });

  // Subtle soft vertical veil along panel seams to eliminate any lighting discontinuity
  for (let i = 0; i < 4; i++) {
    const seamX = i * slotW;
    const grad = ctx.createLinearGradient(seamX - 18, 0, seamX + 18, 0);
    grad.addColorStop(0, 'rgba(246,249,252,0)');
    grad.addColorStop(0.5, 'rgba(244,248,252,0.28)');
    grad.addColorStop(1, 'rgba(246,249,252,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(seamX - 18, 0, 36, height * 0.72);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle radial brushed-metal bump/roughness texture for the top & bottom aluminium rims.
 */
function buildBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const shade = 115 + Math.floor(Math.sin(y * 0.9) * 14 + (y % 5) * 3);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export const MizuhaCan3D: React.FC<MizuhaCan3DProps> = ({
  progressRef,
  onRegisterRenderTrigger,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = React.useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    // Renderer (guarded in case WebGL context is unavailable in a restricted browser)
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Scene & Camera (framed so the full 300ml can spans ~54% of viewport height with generous air)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      32,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      40
    );
    camera.position.set(0, 0.04, 8.4);

    // Studio Environment Reflection (RoomEnvironment via PMREMGenerator)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm Key + Cool Hemisphere Fill + Rim Light
    const hemiLight = new THREE.HemisphereLight(0xeef7ff, 0xa8cbe4, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.55);
    keyLight.position.set(3.8, 5.2, 5.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb8ddff, 0.95);
    rimLight.position.set(-4.2, 2.5, -3.5);
    scene.add(rimLight);

    // Composite 7-Part Sleek 300ml Aluminium Can Group
    const canGroup = new THREE.Group();
    scene.add(canGroup);

    const brushedBump = buildBrushedMetalTexture();
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    // Sleek 300ml can proportions (height ~3.05, body radius ~0.58)
    const bodyRadius = 0.58;
    const bodyHeight = 2.48;
    const neckTopRadius = 0.49;

    // 1. Main Printed Cylindrical Body (Matte Satin Snow-White Label)
    const bodyGeo = new THREE.CylinderGeometry(bodyRadius, bodyRadius, bodyHeight, 64, 1, true);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.14,
      envMapIntensity: 0.85,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    // Align front panel (u = 0.375) to +Z camera axis
    bodyMesh.rotation.y = -Math.PI * 0.75;
    canGroup.add(bodyMesh);

    // Brushed satin aluminium material for neck, chime, base, and pull-tab
    const aluminiumMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9e1e8,
      metalness: 0.9,
      roughness: 0.22,
      bumpMap: brushedBump,
      bumpScale: 0.004,
      clearcoat: 0.25,
      clearcoatRoughness: 0.3,
    });

    // 2. Tapered Upper Shoulder (LatheGeometry)
    const topShoulderPoints = [
      new THREE.Vector2(bodyRadius, bodyHeight / 2),
      new THREE.Vector2(bodyRadius * 0.992, bodyHeight / 2 + 0.06),
      new THREE.Vector2(bodyRadius * 0.935, bodyHeight / 2 + 0.16),
      new THREE.Vector2(neckTopRadius + 0.015, bodyHeight / 2 + 0.23),
      new THREE.Vector2(neckTopRadius, bodyHeight / 2 + 0.27),
    ];
    const topShoulderGeo = new THREE.LatheGeometry(topShoulderPoints, 64);
    const topShoulderMesh = new THREE.Mesh(topShoulderGeo, aluminiumMat);
    canGroup.add(topShoulderMesh);

    // 3. Rolled Top Chime / Rim (TorusGeometry)
    const topRimGeo = new THREE.TorusGeometry(neckTopRadius, 0.022, 16, 64);
    const topRimMesh = new THREE.Mesh(topRimGeo, aluminiumMat);
    topRimMesh.rotation.x = Math.PI / 2;
    topRimMesh.position.y = bodyHeight / 2 + 0.272;
    canGroup.add(topRimMesh);

    // 4. Recessed Circular Top Lid (Mapped with user's actual can-top_c24739b2.webp)
    const lidGeo = new THREE.CircleGeometry(neckTopRadius - 0.014, 64);
    const lidMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.72,
      roughness: 0.28,
    });
    const lidMesh = new THREE.Mesh(lidGeo, lidMat);
    lidMesh.rotation.x = -Math.PI / 2;
    lidMesh.position.y = bodyHeight / 2 + 0.254;
    canGroup.add(lidMesh);

    // 5. Raised 3D Metallic Pull-Tab Accent Detail
    const tabShape = new THREE.Shape();
    tabShape.absellipse(0, 0, 0.11, 0.19, 0, Math.PI * 2, false, 0);
    const tabHole = new THREE.Path();
    tabHole.absellipse(0, 0.075, 0.062, 0.075, 0, Math.PI * 2, true, 0);
    tabShape.holes.push(tabHole);
    const tabGeo = new THREE.ExtrudeGeometry(tabShape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.005,
      bevelThickness: 0.005,
    });
    const tabMesh = new THREE.Mesh(tabGeo, aluminiumMat);
    tabMesh.rotation.x = -Math.PI / 2;
    tabMesh.position.set(0, bodyHeight / 2 + 0.258, 0.02);
    canGroup.add(tabMesh);

    // 6. Tapered Lower Base Skirt (LatheGeometry)
    const bottomPoints = [
      new THREE.Vector2(neckTopRadius - 0.02, -bodyHeight / 2 - 0.16),
      new THREE.Vector2(neckTopRadius + 0.03, -bodyHeight / 2 - 0.11),
      new THREE.Vector2(bodyRadius * 0.96, -bodyHeight / 2 - 0.04),
      new THREE.Vector2(bodyRadius, -bodyHeight / 2),
    ];
    const bottomSkirtGeo = new THREE.LatheGeometry(bottomPoints, 64);
    const bottomSkirtMesh = new THREE.Mesh(bottomSkirtGeo, aluminiumMat);
    canGroup.add(bottomSkirtMesh);

    // 7. Concave Metallic Bottom Base Cap
    const baseCapGeo = new THREE.CircleGeometry(neckTopRadius - 0.02, 48);
    const baseCapMesh = new THREE.Mesh(baseCapGeo, aluminiumMat);
    baseCapMesh.rotation.x = Math.PI / 2;
    baseCapMesh.position.y = -bodyHeight / 2 - 0.158;
    canGroup.add(baseCapMesh);

    // Subtle soft contact shadow disc beneath the can (visible when grounded in Trio)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d')!;
    const sgrad = sctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    sgrad.addColorStop(0, 'rgba(7, 54, 111, 0.34)');
    sgrad.addColorStop(0.6, 'rgba(7, 54, 111, 0.12)');
    sgrad.addColorStop(1, 'rgba(7, 54, 111, 0)');
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(1.75, 1.75);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.45,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -bodyHeight / 2 - 0.28;
    canGroup.add(shadowMesh);

    // State for smooth exponential damping (pre-allocated scalars, zero GC)
    const currentPose = { ...computeCanPose(progressRef.current, window.innerWidth) };
    let lastTime = performance.now();
    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;

    const loadedTextures: THREE.Texture[] = [brushedBump, shadowTex];

    function applyPoseToMesh() {
      canGroup.position.set(currentPose.x, currentPose.y, currentPose.z);
      canGroup.rotation.set(currentPose.rotX, currentPose.rotY, currentPose.rotZ);
      canGroup.scale.setScalar(currentPose.scale);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        const target = computeCanPose(progressRef.current, window.innerWidth);
        const lambda = isSoftwareGl ? 24 : 11;

        currentPose.x = THREE.MathUtils.damp(currentPose.x, target.x, lambda, dt);
        currentPose.y = THREE.MathUtils.damp(currentPose.y, target.y, lambda, dt);
        currentPose.z = THREE.MathUtils.damp(currentPose.z, target.z, lambda, dt);
        currentPose.rotX = THREE.MathUtils.damp(currentPose.rotX, target.rotX, lambda, dt);
        currentPose.rotY = THREE.MathUtils.damp(currentPose.rotY, target.rotY, lambda, dt);
        currentPose.rotZ = THREE.MathUtils.damp(currentPose.rotZ, target.rotZ, lambda, dt);
        currentPose.scale = THREE.MathUtils.damp(currentPose.scale, target.scale, lambda, dt);

        const diff =
          Math.abs(currentPose.x - target.x) +
          Math.abs(currentPose.y - target.y) +
          Math.abs(currentPose.rotY - target.rotY) +
          Math.abs(currentPose.rotX - target.rotX);

        if (diff < 0.003 || isSoftwareGl) {
          // Snap cleanly once settled (or immediately on software WebGL for responsive scroll frames)
          currentPose.x = target.x;
          currentPose.y = target.y;
          currentPose.z = target.z;
          currentPose.rotX = target.rotX;
          currentPose.rotY = target.rotY;
          currentPose.rotZ = target.rotZ;
          currentPose.scale = target.scale;
        } else {
          renderDirty = true;
        }

        applyPoseToMesh();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    // Handle Resize
    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    };

    handleResize();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    onRegisterRenderTrigger(requestRender);
    window.addEventListener('resize', handleResize);

    // Load all 5 attached Mizuha product textures asynchronously and apply
    Promise.all([
      loadImage(CAN_ASSETS.left),
      loadImage(CAN_ASSETS.front),
      loadImage(CAN_ASSETS.right),
      loadImage(CAN_ASSETS.back),
      loadImage(CAN_ASSETS.top),
    ])
      .then(([left, front, right, back, topImg]) => {
        if (disposed) return;

        const labelTexture = buildWraparoundLabelTexture(
          { left, front, right, back },
          maxAnisotropy
        );
        bodyMat.map = labelTexture;
        bodyMat.needsUpdate = true;
        loadedTextures.push(labelTexture);

        const topTexture = new THREE.Texture(topImg);
        topTexture.colorSpace = THREE.SRGBColorSpace;
        topTexture.anisotropy = maxAnisotropy;
        topTexture.needsUpdate = true;
        lidMat.map = topTexture;
        lidMat.needsUpdate = true;
        loadedTextures.push(topTexture);

        requestRender();
      })
      .catch(() => {
        // Fallback: keep clean matte white body & brushed aluminium lid
        requestRender();
      });

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      onRegisterRenderTrigger(() => {});

      bodyGeo.dispose();
      topShoulderGeo.dispose();
      topRimGeo.dispose();
      lidGeo.dispose();
      tabGeo.dispose();
      bottomSkirtGeo.dispose();
      baseCapGeo.dispose();
      shadowGeo.dispose();

      bodyMat.dispose();
      aluminiumMat.dispose();
      lidMat.dispose();
      shadowMat.dispose();

      loadedTextures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onRegisterRenderTrigger, progressRef]);

  if (webglFailed) {
    return (
      <div
        data-testid="mizuha-3d-can-fallback"
        className="w-full h-full flex items-center justify-center pointer-events-none"
      >
        <img
          src={CAN_ASSETS.front}
          alt="Mizuha 300ml Aluminium Drinking Water Can"
          referrerPolicy="no-referrer"
          className="h-[52vh] max-h-[440px] w-auto object-contain drop-shadow-[0_24px_34px_rgba(7,54,111,0.24)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="mizuha-3d-can-canvas"
      aria-label="Interactive 3D Mizuha 300ml Aluminium Water Can rotating on scroll"
      className="w-full h-full pointer-events-none"
    />
  );
};
