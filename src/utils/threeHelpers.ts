import * as THREE from 'three';

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createAtelierFabricBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, y, 256, 2);
  }
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    ctx.fillRect(x, 0, 2, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createTravertineTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#EAE2D6';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 180; i++) {
    const y = (i * 19) % 512;
    const h = 2 + (i % 5);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(184, 162, 134, 0.16)' : 'rgba(255, 250, 242, 0.24)';
    ctx.fillRect(0, y, 512, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createCoutureMandalaTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#093B32';
  ctx.fillRect(0, 0, 512, 512);

  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 248);
  grad.addColorStop(0, 'rgba(255, 202, 40, 0.45)');
  grad.addColorStop(0.55, 'rgba(229, 198, 160, 0.16)');
  grad.addColorStop(1, 'rgba(9, 59, 50, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = '#FFCA28';
  for (let r = 64; r <= 228; r += 36) {
    ctx.lineWidth = r === 136 ? 3 : 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(229, 198, 160, 0.6)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 68, cy + Math.sin(a) * 68);
    ctx.lineTo(cx + Math.cos(a) * 218, cy + Math.sin(a) * 218);
    ctx.stroke();
  }

  ctx.fillStyle = '#FAF8F4';
  ctx.font = '600 84px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('57', cx, cy + 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 224, 130, 1)');
  grad.addColorStop(0.35, 'rgba(255, 202, 40, 0.55)');
  grad.addColorStop(1, 'rgba(255, 202, 40, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 124);
  grad.addColorStop(0, 'rgba(4, 22, 18, 0.72)');
  grad.addColorStop(0.55, 'rgba(4, 22, 18, 0.28)');
  grad.addColorStop(1, 'rgba(4, 22, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Helper building a sculpted Haute Couture Dressmaker Mannequin & Flowing Abaya Silhouette.
 * Bottom-centered at y = 0 so it sits flush on any pedestal or runway floor.
 */
function createCoutureDressForm(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  matSilkGown: THREE.Material,
  matLinenBust: THREE.Material,
  matBrass: THREE.Material,
  matAccentHem: THREE.Material,
  allowShadows: boolean,
): THREE.Group {
  const group = new THREE.Group();

  // Brass tripod base & turned stand column
  const footRingGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 0.05, 24));
  const footRing = new THREE.Mesh(footRingGeo, matBrass);
  footRing.position.y = 0.025;
  group.add(footRing);

  const standPoleGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.036, 0.42, 14));
  const standPole = new THREE.Mesh(standPoleGeo, matBrass);
  standPole.position.y = 0.24;
  group.add(standPole);

  // Flowing Couture Abaya / Mukhawar Gown Skirt (LatheGeometry with graceful flared drape)
  const skirtPoints = [
    new THREE.Vector2(0.01, 0.14),
    new THREE.Vector2(0.46, 0.14),
    new THREE.Vector2(0.43, 0.34),
    new THREE.Vector2(0.35, 0.62),
    new THREE.Vector2(0.26, 0.88),
    new THREE.Vector2(0.175, 1.08),
    new THREE.Vector2(0.16, 1.14),
  ];
  const skirtGeo = trackGeo(new THREE.LatheGeometry(skirtPoints, 36));
  const skirtMesh = new THREE.Mesh(skirtGeo, matSilkGown);
  skirtMesh.castShadow = allowShadows;
  skirtMesh.receiveShadow = allowShadows;
  group.add(skirtMesh);

  // Talli gold embroidered hem band around skirt base
  const hemRingGeo = trackGeo(new THREE.TorusGeometry(0.445, 0.018, 10, 40));
  const hemRing = new THREE.Mesh(hemRingGeo, matAccentHem);
  hemRing.rotation.x = Math.PI / 2;
  hemRing.position.y = 0.2;
  group.add(hemRing);

  // Sculpted Dressmaker Bodice / Bust (LatheGeometry tailored silhouette)
  const bustPoints = [
    new THREE.Vector2(0.155, 1.12),
    new THREE.Vector2(0.185, 1.24),
    new THREE.Vector2(0.235, 1.38),
    new THREE.Vector2(0.245, 1.5),
    new THREE.Vector2(0.19, 1.61),
    new THREE.Vector2(0.085, 1.66),
    new THREE.Vector2(0.072, 1.76),
    new THREE.Vector2(0.0, 1.77),
  ];
  const bustGeo = trackGeo(new THREE.LatheGeometry(bustPoints, 32));
  const bustMesh = new THREE.Mesh(bustGeo, matLinenBust);
  bustMesh.castShadow = allowShadows;
  group.add(bustMesh);

  // Flowing couture silk cape / abaya shoulder sleeves flanking bodice
  const drapeGeo = trackGeo(new THREE.CylinderGeometry(0.17, 0.48, 1.36, 24, 1, true, -Math.PI * 0.68, Math.PI * 1.36));
  const drapeMesh = new THREE.Mesh(drapeGeo, matSilkGown);
  drapeMesh.position.set(0, 0.86, -0.02);
  drapeMesh.rotation.y = Math.PI;
  group.add(drapeMesh);

  // Cinched Brushed-Brass Waist Belt Sash
  const waistGeo = trackGeo(new THREE.TorusGeometry(0.172, 0.024, 12, 32));
  const waistBelt = new THREE.Mesh(waistGeo, matBrass);
  waistBelt.rotation.x = Math.PI / 2;
  waistBelt.position.y = 1.13;
  group.add(waistBelt);

  // Collar Gold Embroidery Trim & Turned Brass Atelier Finial Neck Cap
  const collarGeo = trackGeo(new THREE.TorusGeometry(0.082, 0.015, 10, 24));
  const collarTrim = new THREE.Mesh(collarGeo, matBrass);
  collarTrim.rotation.x = Math.PI / 2;
  collarTrim.position.y = 1.73;
  group.add(collarTrim);

  const finialStemGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.052, 0.1, 16));
  const finialStem = new THREE.Mesh(finialStemGeo, matBrass);
  finialStem.position.y = 1.8;
  group.add(finialStem);

  const finialOrbGeo = trackGeo(new THREE.SphereGeometry(0.058, 18, 14));
  const finialOrb = new THREE.Mesh(finialOrbGeo, matBrass);
  finialOrb.position.y = 1.88;
  group.add(finialOrb);

  return group;
}

export interface CoutureBoutiquePortalRefs {
  root: THREE.Group;
  leftDoorPivot: THREE.Group;
  rightDoorPivot: THREE.Group;
  claspSealPivot: THREE.Group;
  mannequinGroup: THREE.Group;
  interiorGlowLight: THREE.PointLight;
  portalRings: THREE.Mesh[];
  floorMandala: THREE.Mesh;
  raycastProxy: THREE.Mesh;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

/**
 * STAGE 1 3D HERO: Luxury Fifty Seven Couture Boutique Archway & Double Brass Doors
 * framing a sculpted flowing couture dress form inside a backlit golden atelier salon.
 * Engineered with refined vertical proportions (radius <= 1.52) so it fits cleanly
 * on narrow mobile screens as well as wide desktop viewports.
 */
export function buildCoutureBoutiquePortal(
  maxAnisotropy: number,
  allowShadows: boolean,
): CoutureBoutiquePortalRefs {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  const fabricBump = trackTex(createAtelierFabricBumpTexture(maxAnisotropy));
  const travertineMap = trackTex(createTravertineTexture(maxAnisotropy));
  const mandalaMap = trackTex(createCoutureMandalaTexture(maxAnisotropy));
  const shadowMap = trackTex(createContactShadowTexture());

  const matForestLacquer = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0b463b,
      roughness: 0.36,
      metalness: 0.1,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
      bumpMap: fabricBump,
      bumpScale: 0.012,
    }),
  );

  const matDeepSilkGown = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x134e43,
      roughness: 0.68,
      metalness: 0.06,
      sheen: 0.85,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color(0xe5c6a0),
      bumpMap: fabricBump,
      bumpScale: 0.015,
      side: THREE.DoubleSide,
    }),
  );

  const matBrushedBrass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf4c44e,
      roughness: 0.2,
      metalness: 0.92,
      anisotropy: 0.75,
    }),
  );

  const matWarmSandLinen = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe8d0b3,
      roughness: 0.8,
      metalness: 0.04,
      bumpMap: fabricBump,
      bumpScale: 0.014,
    }),
  );

  const matTravertine = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: travertineMap,
      roughness: 0.7,
      metalness: 0.04,
    }),
  );

  const matSalonVelvet = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a1419,
      roughness: 0.9,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
  );

  const matAccentGold = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffca28,
      emissive: 0xffca28,
      emissiveIntensity: 0.35,
      roughness: 0.24,
      metalness: 0.8,
    }),
  );

  const root = new THREE.Group();

  // Contact shadow disc
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(4.4, 4.4));
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    }),
  );
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -0.24;
  root.add(shadowDisc);

  // 1. Stepped Travertine Boutique Runway Pedestal (compact radius 1.48 for mobile perfection)
  const lowerStepGeo = trackGeo(new THREE.CylinderGeometry(1.42, 1.5, 0.14, 48));
  const lowerStep = new THREE.Mesh(lowerStepGeo, matTravertine);
  lowerStep.position.y = -0.16;
  lowerStep.receiveShadow = allowShadows;
  root.add(lowerStep);

  const upperStepGeo = trackGeo(new THREE.CylinderGeometry(1.22, 1.28, 0.12, 48));
  const upperStep = new THREE.Mesh(upperStepGeo, matTravertine);
  upperStep.position.y = -0.04;
  upperStep.receiveShadow = allowShadows;
  root.add(upperStep);

  const baseBrassRimGeo = trackGeo(new THREE.TorusGeometry(1.42, 0.022, 10, 64));
  const baseBrassRim = new THREE.Mesh(baseBrassRimGeo, matBrushedBrass);
  baseBrassRim.rotation.x = Math.PI / 2;
  baseBrassRim.position.y = -0.09;
  root.add(baseBrassRim);

  const topBrassRimGeo = trackGeo(new THREE.TorusGeometry(1.22, 0.02, 10, 64));
  const topBrassRim = new THREE.Mesh(topBrassRimGeo, matBrushedBrass);
  topBrassRim.rotation.x = Math.PI / 2;
  topBrassRim.position.y = 0.02;
  root.add(topBrassRim);

  // Subtle 57 Runway Floor Emblem
  const floorMandalaGeo = trackGeo(new THREE.CircleGeometry(0.92, 48));
  const floorMandalaMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: mandalaMap,
      transparent: true,
      opacity: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const floorMandala = new THREE.Mesh(floorMandalaGeo, floorMandalaMat);
  floorMandala.rotation.x = -Math.PI / 2;
  floorMandala.position.y = 0.028;
  root.add(floorMandala);

  // 2. Sculpted Architectural Boutique Archway Facade (ExtrudeGeometry with arched doorway)
  const outerW = 1.06;
  const straightH = 1.62;
  const innerW = 0.68;
  const innerStraightH = 1.44;

  const archShape = new THREE.Shape();
  archShape.moveTo(-outerW, 0);
  archShape.lineTo(-outerW, straightH);
  archShape.absarc(0, straightH, outerW, Math.PI, 0, true);
  archShape.lineTo(outerW, 0);
  archShape.lineTo(innerW, 0);
  archShape.lineTo(innerW, innerStraightH);
  archShape.absarc(0, innerStraightH, innerW, 0, Math.PI, false);
  archShape.lineTo(-innerW, 0);
  archShape.closePath();

  const archGeo = trackGeo(
    new THREE.ExtrudeGeometry(archShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
      curveSegments: 32,
    }),
  );
  archGeo.translate(0, 0.02, -0.14);
  const archMesh = new THREE.Mesh(archGeo, matForestLacquer);
  archMesh.castShadow = allowShadows;
  archMesh.receiveShadow = allowShadows;
  root.add(archMesh);

  // Continuous Brushed-Brass Inner Arch Molding Tube
  const innerArchPts: THREE.Vector3[] = [new THREE.Vector3(-innerW, 0.02, 0.16)];
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI - (i / 24) * Math.PI;
    innerArchPts.push(
      new THREE.Vector3(
        Math.cos(a) * innerW,
        innerStraightH + 0.02 + Math.sin(a) * innerW,
        0.16,
      ),
    );
  }
  innerArchPts.push(new THREE.Vector3(innerW, 0.02, 0.16));
  const innerArchCurve = new THREE.CatmullRomCurve3(innerArchPts);
  const innerArchTubeGeo = trackGeo(new THREE.TubeGeometry(innerArchCurve, 48, 0.028, 10, false));
  const innerArchTube = new THREE.Mesh(innerArchTubeGeo, matBrushedBrass);
  root.add(innerArchTube);

  // Flanking Travertine Boutique Pilaster Columns & Brass Capitals
  const pilasterGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.125, straightH, 20));
  const capGeo = trackGeo(new THREE.CylinderGeometry(0.15, 0.12, 0.09, 20));
  for (const side of [-1, 1]) {
    const pil = new THREE.Mesh(pilasterGeo, matTravertine);
    pil.position.set(side * (outerW + 0.02), straightH / 2 + 0.02, 0.04);
    pil.castShadow = allowShadows;
    root.add(pil);

    const cap = new THREE.Mesh(capGeo, matBrushedBrass);
    cap.position.set(side * (outerW + 0.02), straightH + 0.05, 0.04);
    root.add(cap);
  }

  // Apex Couture Emblem Medallion ("57" Crest crowning the Boutique Portal)
  const apexRingGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.26, 0.06, 32));
  const apexRing = new THREE.Mesh(apexRingGeo, matBrushedBrass);
  apexRing.rotation.x = Math.PI / 2;
  apexRing.position.set(0, straightH + outerW - 0.18, 0.16);
  root.add(apexRing);

  const apexFaceGeo = trackGeo(new THREE.CircleGeometry(0.2, 32));
  const apexFaceMat = trackMat(new THREE.MeshBasicMaterial({ map: mandalaMap }));
  const apexFace = new THREE.Mesh(apexFaceGeo, apexFaceMat);
  apexFace.position.set(0, straightH + outerW - 0.18, 0.195);
  root.add(apexFace);

  // Curved Deep Velvet Salon Backdrop behind the mannequin (creates depth when doors swing open)
  const backdropGeo = trackGeo(
    new THREE.CylinderGeometry(0.95, 0.95, 2.35, 32, 1, true, Math.PI * 0.65, Math.PI * 0.7),
  );
  const backdropMesh = new THREE.Mesh(backdropGeo, matSalonVelvet);
  backdropMesh.position.set(0, 1.2, -0.05);
  root.add(backdropMesh);

  // 3. Double Hinged Couture Boutique Doors (pivot outward from left & right jambs)
  const buildDoorLeaf = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * innerW, 0.02, 0.12);

    const leafShape = new THREE.Shape();
    if (side === -1) {
      // Left leaf: extends from x = 0 to x = +innerW
      leafShape.moveTo(0, 0);
      leafShape.lineTo(innerW - 0.012, 0);
      leafShape.lineTo(innerW - 0.012, innerStraightH + innerW - 0.01);
      leafShape.absarc(innerW, innerStraightH, innerW, Math.PI / 2, Math.PI, false);
      leafShape.lineTo(0, 0);
    } else {
      // Right leaf: extends from x = 0 to x = -innerW
      leafShape.moveTo(0, 0);
      leafShape.lineTo(0, innerStraightH);
      leafShape.absarc(-innerW, innerStraightH, innerW, 0, Math.PI / 2, false);
      leafShape.lineTo(-(innerW - 0.012), 0);
      leafShape.closePath();
    }

    const leafGeo = trackGeo(
      new THREE.ExtrudeGeometry(leafShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 2,
        curveSegments: 24,
      }),
    );
    leafGeo.translate(0, 0, -0.03);
    const leafMesh = new THREE.Mesh(leafGeo, matForestLacquer);
    leafMesh.castShadow = allowShadows;
    pivot.add(leafMesh);

    // Recessed warm sand couture molding panel on each door leaf
    const panelW = innerW * 0.66;
    const panelH = 1.18;
    const panelGeo = trackGeo(new THREE.BoxGeometry(panelW, panelH, 0.022));
    const panelMesh = new THREE.Mesh(panelGeo, matWarmSandLinen);
    panelMesh.position.set(-side * (innerW * 0.5), 0.78, 0.038);
    pivot.add(panelMesh);

    // Brass vertical meeting-stile trim bar & vertical boutique handle
    const stileGeo = trackGeo(new THREE.BoxGeometry(0.03, innerStraightH + innerW - 0.05, 0.075));
    const stile = new THREE.Mesh(stileGeo, matBrushedBrass);
    stile.position.set(-side * (innerW - 0.02), (innerStraightH + innerW) * 0.5 - 0.02, 0.0);
    pivot.add(stile);

    const handleGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.42, 12));
    const handle = new THREE.Mesh(handleGeo, matBrushedBrass);
    handle.position.set(-side * (innerW - 0.1), 0.96, 0.065);
    pivot.add(handle);

    return pivot;
  };

  const leftDoorPivot = buildDoorLeaf(-1);
  const rightDoorPivot = buildDoorLeaf(1);
  root.add(leftDoorPivot, rightDoorPivot);

  // 4. Sculpted Brass Boutique Lock Seal at Door Center (unlatches first in Phase 1)
  const claspSealPivot = new THREE.Group();
  claspSealPivot.position.set(0, 0.96, 0.21);

  const sealRingGeo = trackGeo(new THREE.TorusGeometry(0.15, 0.024, 12, 32));
  const sealRing = new THREE.Mesh(sealRingGeo, matBrushedBrass);
  claspSealPivot.add(sealRing);

  const sealCoreGeo = trackGeo(new THREE.CylinderGeometry(0.125, 0.125, 0.036, 24));
  const sealCore = new THREE.Mesh(sealCoreGeo, matForestLacquer);
  sealCore.rotation.x = Math.PI / 2;
  claspSealPivot.add(sealCore);

  const sealFaceGeo = trackGeo(new THREE.CircleGeometry(0.115, 24));
  const sealFace = new THREE.Mesh(sealFaceGeo, apexFaceMat);
  sealFace.position.z = 0.022;
  claspSealPivot.add(sealFace);

  root.add(claspSealPivot);

  // 5. Interior Haute Couture Gown Mannequin + Glowing Golden Runway Halos
  const mannequinGroup = createCoutureDressForm(
    trackGeo,
    matDeepSilkGown,
    matWarmSandLinen,
    matBrushedBrass,
    matAccentGold,
    allowShadows,
  );
  mannequinGroup.position.set(0, 0.02, -0.34);
  mannequinGroup.scale.setScalar(0.86);
  root.add(mannequinGroup);

  const portalRings: THREE.Mesh[] = [];
  const ringRadii = [0.42, 0.62, 0.82];
  for (let i = 0; i < ringRadii.length; i++) {
    const rGeo = trackGeo(new THREE.TorusGeometry(ringRadii[i], 0.014, 10, 48));
    const rMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffca28,
        emissive: 0xffca28,
        emissiveIntensity: 0.45,
        roughness: 0.22,
        metalness: 0.78,
        transparent: true,
        opacity: 0.8,
      }),
    );
    const ring = new THREE.Mesh(rGeo, rMat);
    ring.position.set(0, 1.02, -0.62 - i * 0.14);
    root.add(ring);
    portalRings.push(ring);
  }

  const interiorGlowLight = new THREE.PointLight(0xffca28, 0.6, 6.8, 1.5);
  interiorGlowLight.position.set(0, 1.25, -0.18);
  root.add(interiorGlowLight);

  // Simplified invisible collider proxy for zero-cost tap/click raycasting
  const proxyGeo = trackGeo(new THREE.BoxGeometry(2.3, 2.75, 1.5));
  const proxyMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
  const raycastProxy = new THREE.Mesh(proxyGeo, proxyMat);
  raycastProxy.position.set(0, 1.25, 0);
  root.add(raycastProxy);

  return {
    root,
    leftDoorPivot,
    rightDoorPivot,
    claspSealPivot,
    mannequinGroup,
    interiorGlowLight,
    portalRings,
    floorMandala,
    raycastProxy,
    disposables: { geometries, materials, textures },
  };
}

export interface CoutureRunwayCenterpieceRefs {
  root: THREE.Group;
  mannequinGroup: THREE.Group;
  canopyGroup: THREE.Group;
  outerRunwayRing: THREE.Mesh;
  floorMandala: THREE.Mesh;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

/**
 * CHAPTER 04 3D HERO: Interactive Luxury Fashion Store Runway Carousel & Haute Couture Dress Form
 * Completely distinct from the entrance portal: stepped travertine & emerald couture runway stage,
 * central sculpted abaya/mukhawar dressmaker form, and suspended brushed-brass atelier chandelier.
 */
export function buildCoutureRunwayCenterpiece(
  maxAnisotropy: number,
  allowShadows: boolean,
): CoutureRunwayCenterpieceRefs {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  const fabricBump = trackTex(createAtelierFabricBumpTexture(maxAnisotropy));
  const travertineMap = trackTex(createTravertineTexture(maxAnisotropy));
  const mandalaMap = trackTex(createCoutureMandalaTexture(maxAnisotropy));
  const shadowMap = trackTex(createContactShadowTexture());

  const matTravertine = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: travertineMap,
      roughness: 0.72,
      metalness: 0.04,
    }),
  );

  const matBrushedBrass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf4c44e,
      roughness: 0.2,
      metalness: 0.92,
      anisotropy: 0.75,
    }),
  );

  const matCoutureSilk = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0e473c,
      roughness: 0.62,
      metalness: 0.06,
      sheen: 0.9,
      sheenRoughness: 0.42,
      sheenColor: new THREE.Color(0xffca28),
      bumpMap: fabricBump,
      bumpScale: 0.015,
      side: THREE.DoubleSide,
    }),
  );

  const matIvoryLinen = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf0e4d2,
      roughness: 0.78,
      metalness: 0.04,
      bumpMap: fabricBump,
      bumpScale: 0.012,
    }),
  );

  const matGoldGlow = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffca28,
      emissive: 0xffca28,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.78,
    }),
  );

  const root = new THREE.Group();

  // Contact shadow disc under central podium
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(5.2, 5.2));
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -0.18;
  root.add(shadowDisc);

  // Stepped Central Haute Couture Runway Podium
  const basePodiumGeo = trackGeo(new THREE.CylinderGeometry(1.52, 1.66, 0.16, 48));
  const basePodium = new THREE.Mesh(basePodiumGeo, matTravertine);
  basePodium.position.y = -0.09;
  basePodium.receiveShadow = allowShadows;
  root.add(basePodium);

  const topPodiumGeo = trackGeo(new THREE.CylinderGeometry(1.06, 1.14, 0.14, 48));
  const topPodium = new THREE.Mesh(topPodiumGeo, matTravertine);
  topPodium.position.y = 0.06;
  topPodium.receiveShadow = allowShadows;
  root.add(topPodium);

  const rim1Geo = trackGeo(new THREE.TorusGeometry(1.52, 0.022, 10, 64));
  const rim1 = new THREE.Mesh(rim1Geo, matBrushedBrass);
  rim1.rotation.x = Math.PI / 2;
  rim1.position.y = -0.01;
  root.add(rim1);

  const rim2Geo = trackGeo(new THREE.TorusGeometry(1.06, 0.02, 10, 64));
  const rim2 = new THREE.Mesh(rim2Geo, matBrushedBrass);
  rim2.rotation.x = Math.PI / 2;
  rim2.position.y = 0.13;
  root.add(rim2);

  // Inlaid 57 Atelier Crest Floor Disc
  const floorMandalaGeo = trackGeo(new THREE.CircleGeometry(0.95, 48));
  const floorMandalaMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: mandalaMap,
      transparent: true,
      opacity: 0.94,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const floorMandala = new THREE.Mesh(floorMandalaGeo, floorMandalaMat);
  floorMandala.rotation.x = -Math.PI / 2;
  floorMandala.position.y = 0.138;
  root.add(floorMandala);

  // Central Haute Couture Dressmaker Mannequin Silhouette
  const mannequinGroup = createCoutureDressForm(
    trackGeo,
    matCoutureSilk,
    matIvoryLinen,
    matBrushedBrass,
    matGoldGlow,
    allowShadows,
  );
  mannequinGroup.position.y = 0.14;
  mannequinGroup.scale.setScalar(1.08);
  root.add(mannequinGroup);

  // Suspended Brushed-Brass Atelier Halo Chandelier (elevates cleanly on Layer Explode)
  const canopyGroup = new THREE.Group();
  canopyGroup.position.y = 2.48;

  const haloOuterGeo = trackGeo(new THREE.TorusGeometry(1.18, 0.026, 12, 64));
  const haloOuter = new THREE.Mesh(haloOuterGeo, matBrushedBrass);
  haloOuter.rotation.x = Math.PI / 2;
  canopyGroup.add(haloOuter);

  const haloInnerGeo = trackGeo(new THREE.TorusGeometry(0.76, 0.018, 10, 48));
  const haloInner = new THREE.Mesh(haloInnerGeo, matGoldGlow);
  haloInner.rotation.x = Math.PI / 2;
  haloInner.position.y = -0.06;
  canopyGroup.add(haloInner);

  // 24 Instanced Brass Drop Pendants around the Atelier Chandelier
  const pendantGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.028, 0.16, 10));
  const pendants = new THREE.InstancedMesh(pendantGeo, matGoldGlow, 24);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const rad = i % 2 === 0 ? 1.18 : 0.76;
    const dropY = i % 2 === 0 ? -0.1 : -0.14;
    dummy.position.set(Math.cos(a) * rad, dropY, Math.sin(a) * rad);
    dummy.rotation.set(0, a, 0);
    dummy.scale.setScalar(i % 2 === 0 ? 1.0 : 0.82);
    dummy.updateMatrix();
    pendants.setMatrixAt(i, dummy.matrix);
  }
  pendants.instanceMatrix.needsUpdate = true;
  pendants.computeBoundingSphere();
  canopyGroup.add(pendants);

  root.add(canopyGroup);

  // Outer Brass Runway Track Ring guiding the 8 boutique service pedestals
  const outerRingGeo = trackGeo(new THREE.TorusGeometry(3.22, 0.02, 10, 96));
  const outerRingMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe5c6a0,
      roughness: 0.35,
      metalness: 0.75,
      transparent: true,
      opacity: 0.55,
    }),
  );
  const outerRunwayRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRunwayRing.rotation.x = Math.PI / 2;
  outerRunwayRing.position.y = 0.02;
  root.add(outerRunwayRing);

  return {
    root,
    mannequinGroup,
    canopyGroup,
    outerRunwayRing,
    floorMandala,
    disposables: { geometries, materials, textures },
  };
}

/**
 * Creates a bespoke miniature fashion-atelier 3D sculpture for each of the 8 Growth Services
 * (replacing generic primitives with domain-authentic couture boutique icons).
 */
export function buildFashionStationSculpture(
  stationIndex: number,
  primaryMat: THREE.Material,
  trimMat: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
): THREE.Group {
  const g = new THREE.Group();

  switch (stationIndex % 8) {
    case 0: {
      // 01 Social Media Production & Reels: Editorial Cinema Frame + Lens
      const frame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.22, 0.14)), primaryMat);
      frame.position.y = 0.28;
      const lens = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.07, 0.085, 0.12, 16)), trimMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, 0.28, 0.1);
      const reel1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 16)), trimMat);
      reel1.rotation.z = Math.PI / 2;
      reel1.position.set(-0.08, 0.43, 0);
      const reel2 = reel1.clone();
      reel2.position.set(0.08, 0.43, 0);
      g.add(frame, lens, reel1, reel2);
      break;
    }
    case 1: {
      // 02 Website & Landing Pages: Mini Flagship Storefront Archway
      const leftCol = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.34, 0.08)), primaryMat);
      leftCol.position.set(-0.14, 0.24, 0);
      const rightCol = leftCol.clone();
      rightCol.position.x = 0.14;
      const archTop = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.14, 0.036, 10, 24, Math.PI)), trimMat);
      archTop.position.set(0, 0.41, 0);
      const showcase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.22, 0.03)), trimMat);
      showcase.position.set(0, 0.22, 0);
      g.add(leftCol, rightCol, archTop, showcase);
      break;
    }
    case 2: {
      // 03 Search & GEO: Couture Compass Spire
      const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.17, 0.025, 10, 28)), trimMat);
      ring.position.y = 0.32;
      const spire = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.13, 0)), primaryMat);
      spire.scale.set(0.8, 1.45, 0.8);
      spire.position.y = 0.32;
      g.add(ring, spire);
      break;
    }
    case 3: {
      // 04 Full Funnel Paid Ads: Tiered Architectural Funnel Prism
      const topCone = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.1, 0.2, 20)), primaryMat);
      topCone.position.y = 0.38;
      const midNeck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.1, 0.055, 0.16, 16)), trimMat);
      midNeck.position.y = 0.21;
      const rim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.22, 0.018, 8, 28)), trimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.48;
      g.add(topCone, midNeck, rim);
      break;
    }
    case 4: {
      // 05 DM to Order & WhatsApp Concierge: Couture Silk Swatch Fan
      const bladeGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.34, 0.025));
      for (let i = -1; i <= 1; i++) {
        const blade = new THREE.Mesh(bladeGeo, i === 0 ? primaryMat : trimMat);
        blade.position.set(i * 0.06, 0.3, i * 0.02);
        blade.rotation.z = -i * 0.32;
        g.add(blade);
      }
      break;
    }
    case 5: {
      // 06 57ers VIP Loyalty: Interlocking Collector Crown Rings
      const r1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.15, 0.026, 12, 28)), primaryMat);
      r1.position.set(-0.06, 0.31, 0);
      r1.rotation.y = 0.45;
      const r2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.15, 0.026, 12, 28)), trimMat);
      r2.position.set(0.06, 0.31, 0);
      r2.rotation.y = -0.45;
      r2.rotation.x = 0.35;
      g.add(r1, r2);
      break;
    }
    case 6: {
      // 07 Creator PR & Seeding: Boutique Garment Rail with Draped Silhouette
      const legGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 10));
      const legL = new THREE.Mesh(legGeo, trimMat);
      legL.position.set(-0.18, 0.28, 0);
      const legR = legL.clone();
      legR.position.x = 0.18;
      const bar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 10)), trimMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.y = 0.48;
      const garment = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.07, 0.14, 0.28, 14)), primaryMat);
      garment.position.set(0, 0.31, 0);
      g.add(legL, legR, bar, garment);
      break;
    }
    default: {
      // 08 Commercial Attribution & Order Reporting: 3 Ascending Revenue Columns
      const heights = [0.16, 0.28, 0.4];
      heights.forEach((h, idx) => {
        const col = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.085, h, 0.085)),
          idx === 2 ? primaryMat : trimMat,
        );
        col.position.set((idx - 1) * 0.115, 0.08 + h / 2, 0);
        g.add(col);
      });
      break;
    }
  }

  return g;
}
