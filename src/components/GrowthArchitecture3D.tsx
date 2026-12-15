import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, Volume2, VolumeX, Layers } from 'lucide-react';
import { GROWTH_SERVICES, GrowthServiceNode } from '../data/proposalData';
import { audioEngine } from '../utils/audioEngine';
import {
  STAGE_FILTER_PRESETS,
  StageFilterPreset,
  computeNodeWorldPosition,
  getUniqueConduitEdges,
  isNodeActiveInPreset,
} from '../utils/orbitalGraph';
import { buildCoutureAtelierVessel, detectSoftwareWebGL } from '../utils/threeHelpers';

interface GrowthArchitecture3DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const GrowthArchitecture3D: React.FC<GrowthArchitecture3DProps> = ({
  soundEnabled,
  onToggleSound,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<StageFilterPreset>('all');
  const [selectedId, setSelectedId] = useState<string>(GROWTH_SERVICES[0].id);
  const [explodeLevel, setExplodeLevel] = useState<number>(0.25);

  const presetRef = useRef<StageFilterPreset>(preset);
  presetRef.current = preset;
  const selectedIdRef = useRef<string>(selectedId);
  selectedIdRef.current = selectedId;
  const explodeRef = useRef<number>(explodeLevel);
  explodeRef.current = explodeLevel;
  const soundRef = useRef<boolean>(soundEnabled);
  soundRef.current = soundEnabled;

  // Imperative bridge refs to trigger scene transitions from React UI
  const focusTriggerRef = useRef<((nodeId: string | null) => void) | null>(null);
  const dirtyTriggerRef = useRef<(() => void) | null>(null);

  const selectedService: GrowthServiceNode = useMemo(
    () => GROWTH_SERVICES.find((s) => s.id === selectedId) ?? GROWTH_SERVICES[0],
    [selectedId],
  );

  const selectService = (node: GrowthServiceNode) => {
    setSelectedId(node.id);
    selectedIdRef.current = node.id;
    const idx = GROWTH_SERVICES.findIndex((s) => s.id === node.id);
    if (soundRef.current && idx >= 0) {
      audioEngine.playServiceChord(idx);
    }
    focusTriggerRef.current?.(node.id);
  };

  const handlePresetChange = (nextPreset: StageFilterPreset) => {
    setPreset(nextPreset);
    presetRef.current = nextPreset;
    const matching = GROWTH_SERVICES.find((s) => isNodeActiveInPreset(s, nextPreset));
    if (matching && !isNodeActiveInPreset(selectedService, nextPreset)) {
      setSelectedId(matching.id);
      selectedIdRef.current = matching.id;
    }
    if (soundRef.current) {
      audioEngine.playUiSelectTick();
    }
    dirtyTriggerRef.current?.();
  };

  const handleResetView = () => {
    setPreset('all');
    presetRef.current = 'all';
    setExplodeLevel(0.25);
    explodeRef.current = 0.25;
    if (soundRef.current) {
      audioEngine.playUiSelectTick();
    }
    focusTriggerRef.current?.(null);
  };

  useEffect(() => {
    dirtyTriggerRef.current?.();
  }, [preset, selectedId, explodeLevel]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x093b32);
    scene.fog = new THREE.FogExp2(0x093b32, 0.032);

    const camera = new THREE.PerspectiveCamera(42, width / Math.max(1, height), 0.1, 80);
    const defaultCamPos = new THREE.Vector3(0, 4.6, 7.8);
    const defaultTarget = new THREE.Vector3(0, 0.35, 0);
    camera.position.copy(defaultCamPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xd9e8e4, 0x2a1f16, 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffca28, 1.1);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4.2;
    controls.maxDistance = 12.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.target.copy(defaultTarget);

    // Build central open Couture Atelier Vessel
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const vessel = buildCoutureAtelierVessel(maxAniso, !isSoftwareGl);
    vessel.root.scale.setScalar(0.68);
    vessel.claspPivot.rotation.x = 1.35;
    vessel.lidPivot.rotation.x = -1.95;
    vessel.interiorGlowLight.intensity = 3.2;
    scene.add(vessel.root);

    // Subtle orbital baseline ring
    const orbitRingGeo = new THREE.TorusGeometry(3.25, 0.014, 8, 96);
    const orbitRingMat = new THREE.MeshStandardMaterial({
      color: 0xe5c6a0,
      roughness: 0.45,
      metalness: 0.65,
      transparent: true,
      opacity: 0.4,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2;
    orbitRing.position.y = 0.25;
    scene.add(orbitRing);

    // Build 8 Orbital Service Stations
    interface NodeVisual {
      service: GrowthServiceNode;
      group: THREE.Group;
      beacon: THREE.Mesh;
      ring: THREE.Mesh;
      hitProxy: THREE.Mesh;
      currentPos: THREE.Vector3;
    }

    const extraGeos: THREE.BufferGeometry[] = [orbitRingGeo];
    const extraMats: THREE.Material[] = [orbitRingMat];
    const extraTexs: THREE.Texture[] = [];

    const podGeo = new THREE.CylinderGeometry(0.24, 0.3, 0.14, 24);
    const beaconGeo = new THREE.OctahedronGeometry(0.2, 0);
    const haloGeo = new THREE.TorusGeometry(0.32, 0.018, 8, 32);
    const proxyGeo = new THREE.SphereGeometry(0.45, 10, 10);
    const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
    extraGeos.push(podGeo, beaconGeo, haloGeo, proxyGeo);
    extraMats.push(proxyMat);

    const createBadgeSprite = (indexStr: string): THREE.Sprite => {
      const c = document.createElement('canvas');
      c.width = 96;
      c.height = 96;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#093B32';
      ctx.beginPath();
      ctx.arc(48, 48, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFCA28';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#FAF8F4';
      ctx.font = 'bold 34px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(indexStr, 48, 50);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      extraTexs.push(tex);
      const sm = new THREE.SpriteMaterial({ map: tex, transparent: true });
      extraMats.push(sm);
      const sp = new THREE.Sprite(sm);
      sp.scale.set(0.42, 0.42, 1);
      sp.position.y = 0.56;
      return sp;
    };

    const nodeVisuals: NodeVisual[] = GROWTH_SERVICES.map((svc) => {
      const group = new THREE.Group();
      const [px, py, pz] = computeNodeWorldPosition(svc, explodeRef.current);
      group.position.set(px, py, pz);

      const podMat = new THREE.MeshStandardMaterial({
        color: 0xe5c6a0,
        roughness: 0.35,
        metalness: 0.72,
      });
      const beaconMat = new THREE.MeshPhysicalMaterial({
        color: 0xffca28,
        emissive: 0xffca28,
        emissiveIntensity: 0.25,
        roughness: 0.18,
        metalness: 0.5,
        clearcoat: 0.8,
      });
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffca28,
        transparent: true,
        opacity: 0.45,
      });
      extraMats.push(podMat, beaconMat, haloMat);

      const pod = new THREE.Mesh(podGeo, podMat);
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.y = 0.24;
      const ring = new THREE.Mesh(haloGeo, haloMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.08;

      const hitProxy = new THREE.Mesh(proxyGeo, proxyMat);
      hitProxy.position.y = 0.22;
      hitProxy.userData.serviceId = svc.id;

      const badge = createBadgeSprite(svc.index);
      group.add(pod, beacon, ring, hitProxy, badge);
      scene.add(group);

      return {
        service: svc,
        group,
        beacon,
        ring,
        hitProxy,
        currentPos: new THREE.Vector3(px, py, pz),
      };
    });

    // Conduit Arcs between connected services
    const edges = getUniqueConduitEdges(GROWTH_SERVICES);
    const conduitGroup = new THREE.Group();
    scene.add(conduitGroup);

    const conduitMeshes: { fromId: string; toId: string; mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
    const buildConduits = () => {
      conduitMeshes.forEach((c) => {
        conduitGroup.remove(c.mesh);
        c.mesh.geometry.dispose();
        c.mat.dispose();
      });
      conduitMeshes.length = 0;

      for (const edge of edges) {
        const a = nodeVisuals.find((n) => n.service.id === edge.fromId);
        const b = nodeVisuals.find((n) => n.service.id === edge.toId);
        if (!a || !b) continue;
        const mid = new THREE.Vector3()
          .addVectors(a.currentPos, b.currentPos)
          .multiplyScalar(0.5);
        mid.y += 0.45;
        const curve = new THREE.QuadraticBezierCurve3(a.currentPos.clone(), mid, b.currentPos.clone());
        const tubeGeo = new THREE.TubeGeometry(curve, 18, 0.012, 6, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color: 0xffca28,
          transparent: true,
          opacity: 0.22,
        });
        const mesh = new THREE.Mesh(tubeGeo, tubeMat);
        conduitGroup.add(mesh);
        conduitMeshes.push({ fromId: edge.fromId, toId: edge.toId, mesh, mat: tubeMat });
      }
    };
    buildConduits();

    // Camera transition state (smooth exponential damping, cancelled on manual OrbitControls start)
    let transitionActive = false;
    const desiredCamPos = defaultCamPos.clone();
    const desiredTarget = defaultTarget.clone();

    focusTriggerRef.current = (nodeId: string | null) => {
      if (!nodeId) {
        desiredCamPos.copy(defaultCamPos);
        desiredTarget.copy(defaultTarget);
        transitionActive = true;
        requestRender();
        return;
      }
      const nv = nodeVisuals.find((n) => n.service.id === nodeId);
      if (!nv) return;
      const pos = nv.currentPos;
      const radialDir = new THREE.Vector3(pos.x, 0, pos.z).normalize();
      desiredTarget.set(pos.x * 0.45, pos.y + 0.1, pos.z * 0.45);
      desiredCamPos
        .copy(pos)
        .addScaledVector(radialDir, 3.6)
        .add(new THREE.Vector3(0, 2.2, 0));
      transitionActive = true;
      requestRender();
    };

    controls.addEventListener('start', () => {
      transitionActive = false;
    });

    // Raycasting on click
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const clickables = nodeVisuals.map((nv) => nv.hitProxy);
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 7) return; // Ignore orbit drags
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickables, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.serviceId as string | undefined;
        const found = GROWTH_SERVICES.find((s) => s.id === hitId);
        if (found) {
          selectService(found);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Coalesced on-demand rendering + software WebGL pacing
    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();
    let currentExplode = explodeRef.current;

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

    const requestRender = () => {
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
        const delta = Math.min(0.1, (now - lastTime) / 1000);
        lastTime = now;

        let needsMoreFrames = false;

        // Smooth explode layer damping on central vessel & orbital ring
        const targetExplode = explodeRef.current;
        if (Math.abs(currentExplode - targetExplode) > 0.002) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 7, delta);
          needsMoreFrames = true;
        } else {
          currentExplode = targetExplode;
        }

        vessel.lidPivot.position.y = 0.77 + currentExplode * 0.48;
        vessel.chestGroup.position.y = currentExplode * 0.14;
        vessel.mandalaDisc.position.y = 0.11 + currentExplode * 0.22;

        nodeVisuals.forEach((nv) => {
          const [tx, ty, tz] = computeNodeWorldPosition(nv.service, currentExplode);
          nv.currentPos.set(tx, ty, tz);
          nv.group.position.copy(nv.currentPos);

          const isSelected = nv.service.id === selectedIdRef.current;
          const isActive = isNodeActiveInPreset(nv.service, presetRef.current);

          const beaconMat = nv.beacon.material as THREE.MeshPhysicalMaterial;
          const ringMat = nv.ring.material as THREE.MeshBasicMaterial;
          beaconMat.color.setHex(isSelected ? 0xffca28 : isActive ? 0xe5c6a0 : 0x355c54);
          beaconMat.emissive.setHex(isSelected ? 0xffca28 : 0x000000);
          beaconMat.emissiveIntensity = isSelected ? 0.95 : 0.15;
          nv.beacon.scale.setScalar(isSelected ? 1.35 : isActive ? 1.0 : 0.78);
          ringMat.opacity = isSelected ? 0.95 : isActive ? 0.45 : 0.12;
        });

        // Update conduit highlights
        conduitMeshes.forEach((c) => {
          const connectedToSelected =
            c.fromId === selectedIdRef.current || c.toId === selectedIdRef.current;
          c.mat.opacity = connectedToSelected ? 0.78 : 0.18;
          c.mat.color.setHex(connectedToSelected ? 0xffca28 : 0xe5c6a0);
        });

        if (needsMoreFrames) {
          buildConduits();
        }

        // Camera focus smooth damping
        if (transitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamPos.x, 5.5, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamPos.y, 5.5, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamPos.z, 5.5, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.x, 5.5, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.y, 5.5, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.z, 5.5, delta);

          if (
            camera.position.distanceTo(desiredCamPos) < 0.04 &&
            controls.target.distanceTo(desiredTarget) < 0.04
          ) {
            transitionActive = false;
          } else {
            needsMoreFrames = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    dirtyTriggerRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();

      vessel.disposables.geometries.forEach((g) => g.dispose());
      vessel.disposables.materials.forEach((m) => m.dispose());
      vessel.disposables.textures.forEach((t) => t.dispose());
      extraGeos.forEach((g) => g.dispose());
      extraMats.forEach((m) => m.dispose());
      extraTexs.forEach((t) => t.dispose());
      conduitMeshes.forEach((c) => {
        c.mesh.geometry.dispose();
        c.mat.dispose();
      });
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Stage Filter Presets */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5C6A0]/20 pb-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Growth system filter presets">
          {STAGE_FILTER_PRESETS.map((item) => {
            const active = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handlePresetChange(item.id)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FFCA28] text-[#093B32]'
                    : 'border border-[#E5C6A0]/30 text-[#E5C6A0] hover:border-[#FAF8F4] hover:text-[#FAF8F4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs text-[#E5C6A0]">
            Click any orbital station to inspect
          </span>
        </div>
      </div>

      {/* Main 3D Stage + Inspector Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* 3D Canvas Container + Bottom Control Bar */}
        <div className="flex flex-col border border-[#E5C6A0]/25 bg-[#072E27] lg:col-span-7">
          <div className="relative h-[380px] w-full sm:h-[460px]" data-testid="chapter04-canvas-stage">
            <div ref={mountRef} className="h-full w-full" />
          </div>

          {/* Solid Bottom Control Dock (Zero backdrop-blur over WebGL) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5C6A0]/20 bg-[#062620] px-4 py-3">
            <label className="flex min-w-[200px] flex-1 items-center gap-3 text-xs text-[#E5C6A0]">
              <Layers className="h-4 w-4 shrink-0 text-[#FFCA28]" />
              <span className="whitespace-nowrap">Layer Explode</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodeLevel}
                onChange={(e) => setExplodeLevel(Number(e.target.value))}
                aria-label="Layer explode separation"
                className="h-1.5 w-full accent-[#FFCA28]"
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#E5C6A0]/30 px-3 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset View</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Mute interactive audio' : 'Enable interactive audio'}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#E5C6A0]/30 px-3 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] whitespace-nowrap shrink-0"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#FFCA28]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Structured Service Inspector Panel (Zero Prices in Chapter 04) */}
        <div className="flex flex-col justify-between border border-[#E5C6A0]/25 bg-[#072E27] p-6 lg:col-span-5">
          <div>
            {/* Quick Station Selector Strip */}
            <div className="mb-5 grid grid-cols-4 gap-1.5 sm:grid-cols-8 lg:grid-cols-4">
              {GROWTH_SERVICES.map((svc) => {
                const isSelected = svc.id === selectedService.id;
                const isInPreset = isNodeActiveInPreset(svc, preset);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => selectService(svc)}
                    className={`min-h-[38px] px-2 py-1.5 font-mono-tabular text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#FFCA28] text-[#093B32]'
                        : isInPreset
                        ? 'border border-[#E5C6A0]/35 text-[#FAF8F4] hover:border-[#FFCA28]'
                        : 'border border-[#E5C6A0]/15 text-[#E5C6A0]/45 hover:text-[#E5C6A0]'
                    }`}
                  >
                    {svc.index}
                  </button>
                );
              })}
            </div>

            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#FFCA28]">
              Station {selectedService.index} · {selectedService.classification}
            </p>
            <h3 className="font-display mt-2 text-2xl leading-snug text-[#FAF8F4]">
              {selectedService.title}
            </h3>

            <dl className="mt-6 space-y-5 border-t border-[#E5C6A0]/20 pt-5 text-sm">
              <div>
                <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E5C6A0]">
                  Problem Solved
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#FAF8F4]/90">
                  {selectedService.problemSolved}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E5C6A0]">
                  Execution Architecture
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#FAF8F4]/90">
                  {selectedService.execution}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E5C6A0]">
                  Commercial Outcome
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#FFCA28]">
                  {selectedService.commercialOutcome}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 border-t border-[#E5C6A0]/20 pt-4 text-xs text-[#E5C6A0]">
            <span>Connected Stations: </span>
            <span className="font-mono-tabular text-[#FAF8F4]">
              {selectedService.connectedTo
                .map((id) => GROWTH_SERVICES.find((s) => s.id === id)?.shortLabel)
                .filter(Boolean)
                .join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
