import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight, SkipForward } from 'lucide-react';
import { CLIENT_PROFILE } from '../data/proposalData';
import { audioEngine } from '../utils/audioEngine';
import { RexMediaLogo } from './RexMediaLogo';
import {
  DIVE_DURATION_SEC,
  computeResponsiveCameraFraming,
  evaluateDivePose,
} from '../utils/divePose';
import {
  buildCoutureBoutiquePortal,
  createSoftParticleTexture,
  detectSoftwareWebGL,
} from '../utils/threeHelpers';

interface EntrancePortal3DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onEnterProposal: () => void;
}

export const EntrancePortal3D: React.FC<EntrancePortal3DProps> = ({
  soundEnabled,
  onToggleSound,
  onEnterProposal,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onEnterRef = useRef(onEnterProposal);
  onEnterRef.current = onEnterProposal;

  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const [isDiving, setIsDiving] = useState(false);
  const [veilOpacity, setVeilOpacity] = useState(0);
  const diveStartMsRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const triggerDive = () => {
    if (diveStartMsRef.current !== null || completedRef.current) return;
    diveStartMsRef.current = performance.now();
    setIsDiving(true);
    if (soundRef.current) {
      audioEngine.playDivePortalCue();
    }
  };

  const skipImmediately = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onEnterRef.current();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        skipImmediately();
      } else if (e.key === 'Enter' || e.key === ' ') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'BUTTON' && activeTag !== 'A') {
          e.preventDefault();
          triggerDive();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);

    const getIdleFraming = (a: number) =>
      computeResponsiveCameraFraming(a, 1.56, a < 0.85 ? 1.0 : 0.82, {
        elevationRatio: a < 0.85 ? 0.14 : 0.16,
        marginFactor: a < 0.85 ? 1.26 : 1.54,
        portraitCenterShiftY: -0.14,
      });

    const initialFraming = getIdleFraming(aspect);
    let baseFov = initialFraming.fov;
    let idleCamPos: [number, number, number] = initialFraming.camPos;
    let idleLookAt: [number, number, number] = initialFraming.lookAt;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x093b32);
    scene.fog = new THREE.FogExp2(0x093b32, 0.032);

    const camera = new THREE.PerspectiveCamera(baseFov, aspect, 0.1, 70);
    camera.position.set(...idleCamPos);
    camera.lookAt(...idleLookAt);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio IBL reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // 3-Point Warm/Cool Boutique Studio Lighting
    const hemi = new THREE.HemisphereLight(0xe4f0ec, 0x2c1e16, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.25);
    keyLight.position.set(4.5, 6.8, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffca28, 1.25);
    rimLight.position.set(-4.5, 4.2, -4.0);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const portal = buildCoutureBoutiquePortal(maxAniso, !isSoftwareGl);
    scene.add(portal.root);

    // Rising golden silk dust particles inside the couture archway salon
    const particleCount = 42;
    const pPositions = new Float32Array(particleCount * 3);
    const pSeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const ang = (i / particleCount) * Math.PI * 2 * 3;
      const r = 0.14 + ((i * 13) % 10) * 0.055;
      pPositions[i * 3] = Math.cos(ang) * r;
      pPositions[i * 3 + 1] = 0.24 + (i % 8) * 0.22;
      pPositions[i * 3 + 2] = -0.25 + Math.sin(ang) * r;
      pSeeds[i] = i * 0.37;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      color: 0xffdf85,
      size: 0.22,
      map: particleTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & simplified raycast click on boutique doorway
    const pointerNdc = new THREE.Vector2(0, 0);
    const targetParallax = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const _lookVec = new THREE.Vector3();

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      pointerNdc.set(nx, ny);
      targetParallax.x = nx * 0.13;
      targetParallax.y = ny * 0.06;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (diveStartMsRef.current !== null) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(portal.raycastProxy, false);
      if (hits.length > 0) {
        triggerDive();
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const a = w / Math.max(1, h);
      const framing = getIdleFraming(a);
      baseFov = framing.fov;
      idleCamPos = framing.camPos;
      idleLookAt = framing.lookAt;
      camera.aspect = a;
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const mountTime = performance.now();
    let lastVeil = -1;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed || completedRef.current) return;
      const now = performance.now();
      const idleTime = (now - mountTime) / 1000;

      if (diveStartMsRef.current !== null) {
        const elapsed = (now - diveStartMsRef.current) / 1000;
        const pose = evaluateDivePose(elapsed, idleCamPos, idleLookAt);

        // Phase 1: Unlock central 57 brass boutique seal
        const sealProgress = Math.min(1, pose.claspAngleRad / 1.38);
        portal.claspSealPivot.rotation.z = pose.claspAngleRad * 1.6;
        portal.claspSealPivot.position.y = 0.96 + sealProgress * 0.24;
        portal.claspSealPivot.position.z = 0.21 + sealProgress * 0.28;
        portal.claspSealPivot.scale.setScalar(Math.max(0.001, 1 - sealProgress));
        portal.claspSealPivot.visible = sealProgress < 0.98;

        // Phase 2: Swing double couture doors wide outward past 90 degrees
        portal.leftDoorPivot.rotation.y = -pose.lidAngleRad;
        portal.rightDoorPivot.rotation.y = pose.lidAngleRad;

        // Illuminate the couture gown silhouette inside the velvet salon
        portal.mannequinGroup.rotation.y = idleTime * 0.55;
        portal.interiorGlowLight.intensity = 0.7 + pose.interiorGlow * 6.4;
        portal.floorMandala.rotation.z = idleTime * 0.75;

        portal.portalRings.forEach((ring, idx) => {
          ring.scale.setScalar(pose.ringPulse + idx * 0.06);
          const mat = ring.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = 0.45 + pose.interiorGlow * 1.95;
        });

        particleMat.opacity = pose.particleActivity * 0.88;
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          const baseY = 0.22 + ((i * 0.23 + elapsed * 0.92) % 1.95);
          posAttr.setY(i, baseY);
          posAttr.setX(i, posAttr.getX(i) + Math.sin(idleTime * 2 + pSeeds[i]) * 0.002);
        }
        posAttr.needsUpdate = true;

        // Gently level root rotation before camera enters archway
        portal.root.rotation.y *= 0.88;
        portal.root.rotation.x *= 0.88;

        camera.position.set(...pose.cameraPos);
        _lookVec.set(...pose.lookAt);
        camera.lookAt(_lookVec);
        const nextFov = baseFov + pose.fovBoostDeg;
        if (Math.abs(camera.fov - nextFov) > 0.05) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }

        if (Math.abs(pose.veilOpacity - lastVeil) > 0.02) {
          lastVeil = pose.veilOpacity;
          setVeilOpacity(pose.veilOpacity);
        }

        if (pose.done || elapsed >= DIVE_DURATION_SEC + 0.05) {
          completedRef.current = true;
          onEnterRef.current();
          return;
        }
      } else {
        // Gentle idle boutique archway breath & pointer parallax
        portal.root.position.y = Math.sin(idleTime * 1.15) * 0.032;
        portal.root.rotation.y += (targetParallax.x - portal.root.rotation.y) * 0.08;
        portal.root.rotation.x += (-targetParallax.y * 0.35 - portal.root.rotation.x) * 0.08;
        portal.floorMandala.rotation.z = idleTime * 0.2;
        portal.mannequinGroup.rotation.y = Math.sin(idleTime * 0.55) * 0.25;
        camera.position.set(...idleCamPos);
        camera.lookAt(...idleLookAt);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);

      portal.disposables.geometries.forEach((g) => g.dispose());
      portal.disposables.materials.forEach((m) => m.dispose());
      portal.disposables.textures.forEach((t) => t.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      data-testid="entrance-portal-stage"
      data-cursor-theme="dark"
      className="fixed inset-0 z-40 h-[100dvh] w-full overflow-hidden bg-[#093B32] text-[#FAF8F4]"
    >
      {/* Isolated WebGL canvas mount */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Top Editorial Identity & Sound / Skip Controls (Safe across 360px phones to wide desktops) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 px-3 pt-[max(0.85rem,env(safe-area-inset-top))] sm:px-8 sm:pt-7">
        <div className="pointer-events-auto flex min-w-0 items-center gap-2 sm:gap-3">
          <RexMediaLogo
            initialSurface="dark"
            className="h-5 w-auto shrink-0 sm:h-8"
          />
          <span className="h-4 w-px shrink-0 bg-[#E5C6A0]/30 sm:h-5" aria-hidden="true" />
          <span className="font-display truncate text-[11px] tracking-wide text-[#E5C6A0] sm:text-base">
            {CLIENT_PROFILE.displayWordmark}
          </span>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-2 border border-[#E5C6A0]/35 bg-[#093B32]/90 px-2.5 py-2 text-xs font-medium tracking-wider text-[#FAF8F4] uppercase transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:min-h-[40px] sm:px-3.5 whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#FFCA28]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={skipImmediately}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#E5C6A0]/35 bg-[#093B32]/90 px-2.5 py-2 text-[11px] font-medium tracking-wider text-[#E5C6A0] uppercase transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4] sm:min-h-[40px] sm:px-3.5 sm:text-xs whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Skip</span>
            <span className="hidden sm:inline">Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Compact Non-Blocking Dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-6">
        <div className="pointer-events-auto flex w-full max-w-3xl flex-col items-center gap-2.5 border border-[#E5C6A0]/25 bg-[#093B32]/92 px-4 py-3.5 text-center sm:flex-row sm:justify-between sm:gap-6 sm:px-6 sm:py-3.5 sm:text-left">
          <div className="min-w-0">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#E5C6A0] sm:text-[11px] sm:tracking-[0.18em]">
              Commercial Growth Proposal
            </p>
            <p className="font-display mt-0.5 text-sm text-[#FAF8F4] sm:text-lg">
              {CLIENT_PROFILE.brandName} · Dubai Couture Atelier
            </p>
          </div>

          <button
            type="button"
            onClick={triggerDive}
            disabled={isDiving}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#FFCA28] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#093B32] transition-colors hover:bg-[#FAF8F4] disabled:opacity-75 sm:min-h-[44px] sm:w-auto sm:px-5 sm:text-xs sm:tracking-[0.12em] whitespace-nowrap shrink-0"
          >
            <span>
              {isDiving ? 'Opening Boutique Doors' : 'Open Boutique Doors & Enter'}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[10px] tracking-wide text-[#E5C6A0]/75 sm:mt-2 sm:text-[11px]">
          Tap the boutique doors or press Enter · Esc to skip
        </p>
      </div>

      {/* Warm Editorial Paper Crossfade Veil */}
      <div
        aria-hidden="true"
        style={{ opacity: veilOpacity }}
        className="pointer-events-none fixed inset-0 z-20 bg-[#FAF8F4] transition-opacity duration-100"
      />
    </div>
  );
};
