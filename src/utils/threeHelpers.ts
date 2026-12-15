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
  ctx.fillStyle = '#E8DFD1';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 180; i++) {
    const y = (i * 19) % 512;
    const h = 2 + (i % 5);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(188, 168, 140, 0.16)' : 'rgba(255, 250, 242, 0.22)';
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

  // Subtle radial glow
  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 248);
  grad.addColorStop(0, 'rgba(255, 202, 40, 0.45)');
  grad.addColorStop(0.55, 'rgba(229, 198, 160, 0.16)');
  grad.addColorStop(1, 'rgba(9, 59, 50, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Concentric talli-inspired embroidery rings
  ctx.strokeStyle = '#FFCA28';
  for (let r = 54; r <= 228; r += 34) {
    ctx.lineWidth = r === 122 ? 3 : 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Geometric 16-petal talli stitch spokes
  ctx.strokeStyle = 'rgba(229, 198, 160, 0.65)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
    ctx.lineTo(cx + Math.cos(a) * 218, cy + Math.sin(a) * 218);
    ctx.stroke();
  }

  // Center 57 monogram
  ctx.fillStyle = '#FAF8F4';
  ctx.font = '600 72px Georgia, serif';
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
  grad.addColorStop(0, 'rgba(6, 28, 24, 0.72)');
  grad.addColorStop(0.55, 'rgba(6, 28, 24, 0.28)');
  grad.addColorStop(1, 'rgba(6, 28, 24, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

export interface CoutureVesselRefs {
  root: THREE.Group;
  plinthGroup: THREE.Group;
  chestGroup: THREE.Group;
  lidPivot: THREE.Group;
  claspPivot: THREE.Group;
  interiorGlowLight: THREE.PointLight;
  portalRings: THREE.Mesh[];
  mandalaDisc: THREE.Mesh;
  raycastProxy: THREE.Mesh;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

export function buildCoutureAtelierVessel(
  maxAnisotropy: number,
  allowShadows: boolean,
): CoutureVesselRefs {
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
      color: 0x093b32,
      roughness: 0.42,
      metalness: 0.08,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
      bumpMap: fabricBump,
      bumpScale: 0.015,
    }),
  );

  const matBrushedBrass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf4c44e,
      roughness: 0.22,
      metalness: 0.92,
      anisotropy: 0.75,
    }),
  );

  const matWarmSandSilk = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe5c6a0,
      roughness: 0.78,
      metalness: 0.04,
      bumpMap: fabricBump,
      bumpScale: 0.012,
    }),
  );

  const matPlinthStone = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: travertineMap,
      roughness: 0.72,
      metalness: 0.05,
    }),
  );

  const matVelvetInterior = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b151e,
      roughness: 0.9,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
  );

  const root = new THREE.Group();

  // Soft contact shadow disc
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(6.8, 6.8));
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    }),
  );
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -0.34;
  root.add(shadowDisc);

  // 1. Travertine Plinth Group
  const plinthGroup = new THREE.Group();
  const plinthGeo = trackGeo(new THREE.CylinderGeometry(2.35, 2.52, 0.28, 48));
  const plinthMesh = new THREE.Mesh(plinthGeo, matPlinthStone);
  plinthMesh.position.y = -0.2;
  plinthMesh.receiveShadow = allowShadows;
  plinthGroup.add(plinthMesh);

  const plinthRimGeo = trackGeo(new THREE.TorusGeometry(2.36, 0.032, 12, 64));
  const plinthRim = new THREE.Mesh(plinthRimGeo, matBrushedBrass);
  plinthRim.rotation.x = Math.PI / 2;
  plinthRim.position.y = -0.06;
  plinthGroup.add(plinthRim);

  // Instanced sculpted couture spools & faceted pearl/garnet buttons around plinth
  const spoolGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.14, 16));
  const spoolMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.38,
      metalness: 0.42,
    }),
  );
  const instanceCount = 24;
  const spools = new THREE.InstancedMesh(spoolGeo, spoolMat, instanceCount);
  const dummy = new THREE.Object3D();
  const palette = [
    new THREE.Color(0xffca28),
    new THREE.Color(0xe5c6a0),
    new THREE.Color(0x9a3412),
    new THREE.Color(0xfaf8f4),
  ];
  for (let i = 0; i < instanceCount; i++) {
    const angle = (i / instanceCount) * Math.PI * 2 + 0.14;
    const rad = 1.98 + (i % 2) * 0.18;
    const scale = 0.86 + ((i * 7) % 5) * 0.07;
    dummy.position.set(Math.cos(angle) * rad, -0.05 + 0.07 * scale, Math.sin(angle) * rad);
    dummy.rotation.set(0, angle, (i % 3 === 0 ? 0.1 : 0));
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();
    spools.setMatrixAt(i, dummy.matrix);
    spools.setColorAt(i, palette[i % palette.length]);
  }
  spools.instanceMatrix.needsUpdate = true;
  if (spools.instanceColor) spools.instanceColor.needsUpdate = true;
  spools.computeBoundingSphere();
  plinthGroup.add(spools);

  root.add(plinthGroup);

  // 2. Lower Couture Chest Group (hollow 4 walls + floor + brass corner guards)
  const chestGroup = new THREE.Group();
  const boxW = 2.4;
  const boxD = 1.95;
  const wallH = 0.72;
  const wallT = 0.12;

  const baseFloorGeo = trackGeo(new THREE.BoxGeometry(boxW, 0.12, boxD));
  const baseFloor = new THREE.Mesh(baseFloorGeo, matForestLacquer);
  baseFloor.position.y = 0.0;
  baseFloor.castShadow = allowShadows;
  baseFloor.receiveShadow = allowShadows;
  chestGroup.add(baseFloor);

  const frontBackGeo = trackGeo(new THREE.BoxGeometry(boxW, wallH, wallT));
  const frontWall = new THREE.Mesh(frontBackGeo, matForestLacquer);
  frontWall.position.set(0, wallH / 2 + 0.04, boxD / 2 - wallT / 2);
  frontWall.castShadow = allowShadows;
  chestGroup.add(frontWall);

  const backWall = new THREE.Mesh(frontBackGeo, matForestLacquer);
  backWall.position.set(0, wallH / 2 + 0.04, -(boxD / 2 - wallT / 2));
  backWall.castShadow = allowShadows;
  chestGroup.add(backWall);

  const sideWallGeo = trackGeo(new THREE.BoxGeometry(wallT, wallH, boxD - wallT * 2));
  const leftWall = new THREE.Mesh(sideWallGeo, matForestLacquer);
  leftWall.position.set(-(boxW / 2 - wallT / 2), wallH / 2 + 0.04, 0);
  leftWall.castShadow = allowShadows;
  chestGroup.add(leftWall);

  const rightWall = new THREE.Mesh(sideWallGeo, matForestLacquer);
  rightWall.position.set(boxW / 2 - wallT / 2, wallH / 2 + 0.04, 0);
  rightWall.castShadow = allowShadows;
  chestGroup.add(rightWall);

  // Interior velvet liner floor
  const linerGeo = trackGeo(new THREE.PlaneGeometry(boxW - wallT * 2.1, boxD - wallT * 2.1));
  const linerMesh = new THREE.Mesh(linerGeo, matVelvetInterior);
  linerMesh.rotation.x = -Math.PI / 2;
  linerMesh.position.y = 0.085;
  chestGroup.add(linerMesh);

  // Brass rim collar along top lip of chest
  const collarPoints = [
    new THREE.Vector3(-boxW / 2, wallH + 0.04, -boxD / 2),
    new THREE.Vector3(boxW / 2, wallH + 0.04, -boxD / 2),
    new THREE.Vector3(boxW / 2, wallH + 0.04, boxD / 2),
    new THREE.Vector3(-boxW / 2, wallH + 0.04, boxD / 2),
    new THREE.Vector3(-boxW / 2, wallH + 0.04, -boxD / 2),
  ];
  const collarCurve = new THREE.CatmullRomCurve3(collarPoints, false, 'catmullrom', 0.05);
  const collarGeo = trackGeo(new THREE.TubeGeometry(collarCurve, 48, 0.028, 8, false));
  const collarMesh = new THREE.Mesh(collarGeo, matBrushedBrass);
  chestGroup.add(collarMesh);

  // Brass corner pillar accents
  const cornerGeo = trackGeo(new THREE.BoxGeometry(0.11, wallH + 0.08, 0.11));
  const corners: [number, number][] = [
    [-boxW / 2 + 0.02, -boxD / 2 + 0.02],
    [boxW / 2 - 0.02, -boxD / 2 + 0.02],
    [-boxW / 2 + 0.02, boxD / 2 - 0.02],
    [boxW / 2 - 0.02, boxD / 2 - 0.02],
  ];
  for (const [cx, cz] of corners) {
    const corner = new THREE.Mesh(cornerGeo, matBrushedBrass);
    corner.position.set(cx, wallH / 2 + 0.04, cz);
    chestGroup.add(corner);
  }

  // Spinning Couture Mandala Disc & 4 glowing concentric portal rings inside chamber
  const mandalaGeo = trackGeo(new THREE.CircleGeometry(0.76, 48));
  const mandalaMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: mandalaMap,
      transparent: true,
      opacity: 0.96,
    }),
  );
  const mandalaDisc = new THREE.Mesh(mandalaGeo, mandalaMat);
  mandalaDisc.rotation.x = -Math.PI / 2;
  mandalaDisc.position.y = 0.11;
  chestGroup.add(mandalaDisc);

  const portalRings: THREE.Mesh[] = [];
  const ringRadii = [0.34, 0.52, 0.72, 0.9];
  for (let i = 0; i < ringRadii.length; i++) {
    const rGeo = trackGeo(new THREE.TorusGeometry(ringRadii[i], 0.015, 10, 48));
    const rMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffca28,
        emissive: 0xffca28,
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.75,
        transparent: true,
        opacity: 0.85,
      }),
    );
    const ring = new THREE.Mesh(rGeo, rMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.15 + i * 0.09;
    chestGroup.add(ring);
    portalRings.push(ring);
  }

  const interiorGlowLight = new THREE.PointLight(0xffca28, 0.0, 6.5, 1.6);
  interiorGlowLight.position.set(0, 0.52, 0);
  chestGroup.add(interiorGlowLight);

  root.add(chestGroup);

  // 3. Rear-Hinged Couture Lid Group (pivots at back wall top edge)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, wallH + 0.05, -boxD / 2 + 0.04);

  const lidBodyGeo = trackGeo(new THREE.BoxGeometry(boxW + 0.06, 0.22, boxD + 0.06));
  const lidBody = new THREE.Mesh(lidBodyGeo, matForestLacquer);
  lidBody.position.set(0, 0.11, boxD / 2 - 0.04);
  lidBody.castShadow = allowShadows;
  lidPivot.add(lidBody);

  // Raised padded silk cushion crown on lid
  const crownGeo = trackGeo(new THREE.BoxGeometry(boxW - 0.34, 0.1, boxD - 0.34));
  const crownMesh = new THREE.Mesh(crownGeo, matWarmSandSilk);
  crownMesh.position.set(0, 0.25, boxD / 2 - 0.04);
  lidPivot.add(crownMesh);

  // Embossed brushed brass medallion crest centered on lid
  const crestRingGeo = trackGeo(new THREE.CylinderGeometry(0.42, 0.46, 0.05, 32));
  const crestRing = new THREE.Mesh(crestRingGeo, matBrushedBrass);
  crestRing.position.set(0, 0.32, boxD / 2 - 0.04);
  lidPivot.add(crestRing);

  const crestInnerGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 32));
  const crestInner = new THREE.Mesh(crestInnerGeo, matForestLacquer);
  crestInner.position.set(0, 0.325, boxD / 2 - 0.04);
  lidPivot.add(crestInner);

  const crestEmblemGeo = trackGeo(new THREE.CircleGeometry(0.29, 32));
  const crestEmblemMat = trackMat(
    new THREE.MeshBasicMaterial({ map: mandalaMap }),
  );
  const crestEmblem = new THREE.Mesh(crestEmblemGeo, crestEmblemMat);
  crestEmblem.rotation.x = -Math.PI / 2;
  crestEmblem.position.set(0, 0.358, boxD / 2 - 0.04);
  lidPivot.add(crestEmblem);

  // Rear brass hinge barrels
  const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.28, 12));
  for (const hx of [-0.68, 0.68]) {
    const hinge = new THREE.Mesh(hingeGeo, matBrushedBrass);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(hx, 0, -0.02);
    lidPivot.add(hinge);
  }

  root.add(lidPivot);

  // 4. Front Sculpted Brass Clasp Group (pivots at front seam)
  const claspPivot = new THREE.Group();
  claspPivot.position.set(0, wallH - 0.04, boxD / 2 + 0.03);

  const claspPlateGeo = trackGeo(new THREE.BoxGeometry(0.46, 0.24, 0.055));
  const claspPlate = new THREE.Mesh(claspPlateGeo, matBrushedBrass);
  claspPlate.position.set(0, 0.06, 0.01);
  claspPivot.add(claspPlate);

  const claspStudGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 16));
  const claspStud = new THREE.Mesh(claspStudGeo, matWarmSandSilk);
  claspStud.rotation.x = Math.PI / 2;
  claspStud.position.set(0, 0.05, 0.04);
  claspPivot.add(claspStud);

  root.add(claspPivot);

  // Simplified invisible collider proxy for zero-cost raycasting
  const proxyGeo = trackGeo(new THREE.BoxGeometry(2.8, 1.5, 2.4));
  const proxyMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
  const raycastProxy = new THREE.Mesh(proxyGeo, proxyMat);
  raycastProxy.position.y = 0.45;
  root.add(raycastProxy);

  return {
    root,
    plinthGroup,
    chestGroup,
    lidPivot,
    claspPivot,
    interiorGlowLight,
    portalRings,
    mandalaDisc,
    raycastProxy,
    disposables: { geometries, materials, textures },
  };
}
