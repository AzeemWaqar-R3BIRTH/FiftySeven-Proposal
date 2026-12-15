import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight, SkipForward } from 'lucide-react';
import { CLIENT_PROFILE } from '../data/proposalData';
import { audioEngine } from '../utils/audioEngine';
import { DIVE_DURATION_SEC, evaluateDivePose } from '../utils/divePose';
import {
  buildCoutureAtelierVessel,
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

    const getIdleFraming = (a: number): { fov: number; camPos: [number, number, number] } => {
      if (a < 0.72) {
        // Portrait mobile: pull back and aim slightly low so vessel sits cleanly above bottom dock
        return { fov: 48, camPos: [0, 2.25, 8.6] };
      }
      if (a < 1.15) {
        return { fov: 44, camPos: [0, 2.1, 7.1] };
      }
      return { fov: 40, camPos: [0, 1.98, 6.25] };
    };

    const initialFraming = getIdleFraming(aspect);
    let baseFov = initialFraming.fov;
    let idleCamPos: [number, number, number] = initialFraming.camPos;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x093b32);
    scene.fog = new THREE.FogExp2(0x093b32, 0.042);

    const camera = new THREE.PerspectiveCamera(baseFov, aspect, 0.1, 60);
    camera.position.set(...idleCamPos);
    camera.lookAt(0, -0.18, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio IBL reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // 3-Point Warm/Cool Studio Lighting
    const hemi = new THREE.HemisphereLight(0xd9e8e4, 0x2c1e16, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(4.5, 6.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffca28, 1.15);
    rimLight.position.set(-4.5, 3.8, -4.2);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const vessel = buildCoutureAtelierVessel(maxAniso, !isSoftwareGl);
    scene.add(vessel.root);

    // Rising golden silk & oud mist particles inside chamber
    const particleCount = 42;
    const pPositions = new Float32Array(particleCount * 3);
    const pSeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const ang = (i / particleCount) * Math.PI * 2 * 3;
      const r = 0.12 + ((i * 13) % 10) * 0.065;
      pPositions[i * 3] = Math.cos(ang) * r;
      pPositions[i * 3 + 1] = 0.18 + (i % 7) * 0.16;
      pPositions[i * 3 + 2] = Math.sin(ang) * r;
      pSeeds[i] = i * 0.37;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      color: 0xffdf85,
      size: 0.24,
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

    // Pointer parallax & simplified raycast click on vessel
    const pointerNdc = new THREE.Vector2(0, 0);
    const targetParallax = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const _lookVec = new THREE.Vector3();

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      pointerNdc.set(nx, ny);
      targetParallax.x = nx * 0.14;
      targetParallax.y = ny * 0.09;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (diveStartMsRef.current !== null) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(vessel.raycastProxy, false);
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
        const pose = evaluateDivePose(elapsed, idleCamPos);

        vessel.claspPivot.rotation.x = pose.claspAngleRad;
        vessel.lidPivot.rotation.x = -pose.lidAngleRad;
        vessel.interiorGlowLight.intensity = pose.interiorGlow * 6.5;
        vessel.mandalaDisc.rotation.z = idleTime * 0.85;

        vessel.portalRings.forEach((ring, idx) => {
          ring.scale.setScalar(pose.ringPulse + idx * 0.04);
          const mat = ring.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = 0.4 + pose.interiorGlow * 1.9;
        });

        particleMat.opacity = pose.particleActivity * 0.88;
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          const baseY = 0.18 + ((i * 0.21 + elapsed * 0.95) % 1.85);
          posAttr.setY(i, baseY);
          posAttr.setX(i, posAttr.getX(i) + Math.sin(idleTime * 2 + pSeeds[i]) * 0.002);
        }
        posAttr.needsUpdate = true;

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
        // Gentle idle couture box float & pointer parallax
        vessel.root.position.y = Math.sin(idleTime * 1.2) * 0.045;
        vessel.root.rotation.y += (targetParallax.x - vessel.root.rotation.y) * 0.08;
        vessel.root.rotation.x += (-targetParallax.y * 0.5 - vessel.root.rotation.x) * 0.08;
        vessel.mandalaDisc.rotation.z = idleTime * 0.25;
        camera.position.set(...idleCamPos);
        camera.lookAt(0, -0.18, 0);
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

      vessel.disposables.geometries.forEach((g) => g.dispose());
      vessel.disposables.materials.forEach((m) => m.dispose());
      vessel.disposables.textures.forEach((t) => t.dispose());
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
      className="fixed inset-0 z-40 overflow-hidden bg-[#093B32] text-[#FAF8F4]"
    >
      {/* Isolated WebGL canvas mount */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Top Editorial Identity & Sound / Skip Controls */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="pointer-events-auto flex items-center gap-3">
          <img
            src="./assets/brand/rex-media-logo-light.png"
            alt="Rex Media"
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span className="h-5 w-px bg-[#E5C6A0]/30" aria-hidden="true" />
          <span className="font-display text-sm tracking-wide text-[#E5C6A0] sm:text-base whitespace-nowrap">
            {CLIENT_PROFILE.displayWordmark}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#E5C6A0]/35 bg-[#093B32]/90 px-3.5 py-2 text-xs font-medium tracking-wider text-[#FAF8F4] uppercase transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] whitespace-nowrap shrink-0"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#FFCA28]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={skipImmediately}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E5C6A0]/35 bg-[#093B32]/90 px-3.5 py-2 text-xs font-medium tracking-wider text-[#E5C6A0] uppercase transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4] whitespace-nowrap shrink-0"
          >
            <span>Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Compact Non-Blocking Dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex flex-col items-center px-4 sm:bottom-7">
        <div className="pointer-events-auto flex w-full max-w-xl flex-col items-center gap-3 border border-[#E5C6A0]/25 bg-[#093B32]/92 px-5 py-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="min-w-0">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#E5C6A0]">
              Commercial Growth Proposal
            </p>
            <p className="font-display mt-0.5 text-base text-[#FAF8F4] sm:text-lg">
              {CLIENT_PROFILE.brandName} · Dubai Couture Atelier
            </p>
          </div>

          <button
            type="button"
            onClick={triggerDive}
            disabled={isDiving}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#FFCA28] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#093B32] transition-colors hover:bg-[#FAF8F4] disabled:opacity-75 whitespace-nowrap shrink-0"
          >
            <span>{isDiving ? 'Opening Atelier Box' : 'Open Atelier Box & Enter Proposal'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-[11px] tracking-wide text-[#E5C6A0]/75">
          Tap the couture box or press Enter to begin · Esc to skip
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
