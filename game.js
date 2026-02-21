// ═══════════════════════════════════════════════
//  AREPA E' CENTRO — Motor de Juego
//  Estilo GTA San Andreas · Cabimas, Venezuela
// ═══════════════════════════════════════════════

// ── RENDERER ──
const renderer = new THREE.WebGLRenderer({ antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
document.body.insertBefore(renderer.domElement, document.getElementById('hud'));

// ── SCENE ──
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xC8A060, 30, 90);
scene.background = new THREE.Color(0x87CEEB);

// ── CAMERA ──
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 200);

// ── LIGHTING ──
const ambient = new THREE.AmbientLight(0xFFCC88, 0.55);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xFFEE99, 2.8);
sun.position.set(15, 25, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 120;
sun.shadow.camera.left = -50;
sun.shadow.camera.right = 50;
sun.shadow.camera.top = 50;
sun.shadow.camera.bottom = -50;
sun.shadow.bias = -0.001;
scene.add(sun);

const fill = new THREE.DirectionalLight(0xFF8844, 0.4);
fill.position.set(-10, 8, -5);
scene.add(fill);

// ══════════════════════════════
//  HELPERS DE CONSTRUCCIÓN
// ══════════════════════════════
const colliders = []; // cajas de colisión

function mat(color, rough = 0.85) {
  return new THREE.MeshLambertMaterial({ color, flatShading: true });
}

function box(w, h, d, color, x, y, z, ry = 0, collidable = false) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  if (collidable) {
    colliders.push({ mesh, w, h, d, x, z });
  }
  return mesh;
}

function cyl(rt, rb, h, seg, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

function plane(w, d, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(color));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

// ══════════════════════════════════════
//  MAPA: CENTRO DE CABIMAS
// ══════════════════════════════════════

function buildMap() {

  // ── SUELO BASE ──
  plane(200, 200, 0x7A6A50, 0, 0, 0);

  // ══ CALLES ══
  // Calle principal horizontal (Av. Intercomunal)
  plane(120, 14, 0x5A4A38, 0, 0.02, 0);
  // Calle vertical (Calle Falcón)
  plane(14, 120, 0x5A4A38, 30, 0.02, 0);
  // Calle vertical 2
  plane(14, 120, 0x5A4A38, -30, 0.02, 0);
  // Calle horizontal 2
  plane(120, 14, 0x5A4A38, 0, 0.02, 35);
  plane(120, 14, 0x5A4A38, 0, 0.02, -35);

  // Líneas de calle
  for (let i = -5; i <= 5; i++) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.3), mat(0xFFFFAA));
    line.rotation.x = -Math.PI / 2;
    line.position.set(i * 10, 0.03, 0);
    scene.add(line);
  }

  // Aceras (sidewalks)
  plane(120, 6, 0xC8BBAA, 0, 0.04, 10);   // norte de av principal
  plane(120, 6, 0xC8BBAA, 0, 0.04, -10);  // sur de av principal
  plane(6, 120, 0xC8BBAA, 23, 0.04, 0);   // acera calle falcón
  plane(6, 120, 0xC8BBAA, 37, 0.04, 0);
  plane(6, 120, 0xC8BBAA, -23, 0.04, 0);
  plane(6, 120, 0xC8BBAA, -37, 0.04, 0);

  // Huecos en el pavimento (detalle venezolano)
  [[3, 0.01, 4], [-8, 0.01, -2], [15, 0.01, 1]].forEach(([x, y, z]) => {
    box(0.9, 0.05, 0.6, 0x1A1008, x, y, z);
  });

  // ══ KIOSKO (centro de todo) ══
  // Base
  box(8, 0.3, 6, 0xC4A87A, 0, 0.15, 13);
  // Paredes
  box(8, 3.2, 0.25, 0x8B5A2B, 0, 1.75, 10.1, 0, true);
  box(0.25, 3.2, 6, 0x7A4A1A, -3.9, 1.75, 13, 0, true);
  box(0.25, 3.2, 6, 0x7A4A1A, 3.9, 1.75, 13, 0, true);
  // Tablones
  [0.6, 1.2, 1.8, 2.4, 3.0].forEach(y => box(8, 0.1, 0.08, 0x6B3A10, 0, y, 10.18));
  // Techo zinc
  const roof = new THREE.Mesh(new THREE.BoxGeometry(9, 0.2, 7), mat(0xA0A898));
  roof.position.set(0, 3.35, 13); roof.rotation.x = 0.06;
  roof.castShadow = true; scene.add(roof);
  // Letrero
  box(6, 0.9, 0.18, 0xE07010, 0, 2.7, 10.0);
  [-2, -0.8, 0.4, 1.6].forEach(x => box(0.7, 0.45, 0.1, 0xFFFEEE, x, 2.7, 9.9));
  // Mostrador
  box(7.5, 0.18, 0.65, 0x3A8040, 0, 1.18, 15.75);
  box(7.5, 1.18, 0.55, 0x8B5A2B, 0, 0.59, 16.0, 0, true);
  // Budare
  box(1.8, 0.2, 1.2, 0x222222, -1.6, 0.45, 11.6);
  const fireMat = new THREE.MeshLambertMaterial({ color: 0xFF4400, emissive: 0xFF2200, emissiveIntensity: 1.2 });
  const fire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 5), fireMat);
  fire.position.set(-1.6, 0.78, 11.6); scene.add(fire);
  const fireL = new THREE.PointLight(0xFF6600, 3, 4);
  fireL.position.set(-1.6, 1.1, 11.6); scene.add(fireL);
  cyl(0.34, 0.34, 0.1, 6, 0xF5DEB3, -1.6, 0.58, 11.6);
  // Nevera
  box(1.1, 1.8, 0.9, 0x2060A0, 2.5, 1.1, 11.4);
  // Mesa ingredientes
  box(2.4, 0.14, 1.1, 0xA08060, 0.5, 0.88, 11.3);
  box(0.6, 0.7, 0.5, 0xF0C020, 0, 1.27, 11.2);
  box(0.6, 0.1, 0.5, 0xE07010, 0, 1.62, 11.2);
  // Radio
  box(0.65, 0.42, 0.35, 0xBB2020, 2.2, 1.1, 12.3);
  // Bandera
  box(0.7, 0.2, 0.05, 0xCF0A2C, -2.8, 2.6, 10.17);
  box(0.7, 0.2, 0.05, 0xF4D03F, -2.8, 2.4, 10.17);
  box(0.7, 0.2, 0.05, 0x003893, -2.8, 2.2, 10.17);

  // ══ PLAZA ALÍ PRIMERA ══
  plane(20, 20, 0xC8C0A0, -20, 0.03, -20);
  // Estatua central
  cyl(0.4, 0.5, 2.5, 6, 0xB8A888, -20, 1.25, -20);
  box(0.6, 0.6, 0.6, 0xC8B898, -20, 2.8, -20);
  // Bancas
  [[-18, -18], [-22, -18], [-18, -22], [-22, -22]].forEach(([x, z]) => {
    box(2, 0.3, 0.5, 0x8B7050, x, 0.4, z);
    box(2, 0.5, 0.1, 0x8B7050, x, 0.6, z + 0.2);
  });
  // Árbol de la plaza
  [[-20, -17], [-20, -23], [-17, -20], [-23, -20]].forEach(([x, z]) => {
    cyl(0.2, 0.28, 4, 6, 0x8B6914, x, 2, z);
    cyl(1.8, 1.0, 2.5, 7, 0x3A7A30, x, 5, z);
  });
  // Piso especial plaza (mosaico)
  box(0.1, 0.04, 20, 0xD4C8A8, -20, 0.05, -20);
  box(20, 0.04, 0.1, 0xD4C8A8, -20, 0.05, -20);

  // ══ CABIMAS CENTER (centro comercial) ══
  box(20, 12, 18, 0xD4C4A0, 25, 6, -20, 0, true);
  box(20, 0.5, 18, 0xC0B090, 25, 12.25, -20);
  // Ventanas
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      box(2.5, 2, 0.15, 0x7AAABB, 15.5 + c * 5, 2.5 + r * 3.5, -11.1);
    }
  }
  // Entrada
  box(4, 5, 0.2, 0x88CCDD, 25, 2.5, -11.1);
  box(4.4, 5.4, 0.15, 0xC0A070, 25, 2.5, -11.15);
  // Letrero Cabimas Center
  box(12, 1.2, 0.2, 0xC05010, 25, 12.8, -11.1);

  // ══ CENTRO CÍVICO ══
  box(16, 10, 14, 0xE0D4B0, -25, 5, 25, 0, true);
  box(16, 0.4, 14, 0xC8BC98, -25, 10.2, 25);
  // Columnas
  [-30, -20].forEach(x => {
    [-18, -14, 18, 22].forEach(z => cyl(0.5, 0.5, 10, 8, 0xE8DCBC, x, 5, z));
  });
  // Escaleras
  [0.15, 0.45, 0.75].forEach((h, i) =>
    box(10, 0.3, 0.8, 0xD0C4A0, -25, h, 18.5 - i * 0.4)
  );

  // ══ EDIFICIOS DEL CENTRO ══
  // Bloque A
  box(12, 15, 10, 0xC8B490, -15, 7.5, -35, 0, true);
  box(12, 0.5, 10, 0xAA9470, -15, 15.25, -35);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++)
    box(2, 2.5, 0.15, 0x88AABB, -19 + c * 3, 2 + r * 3.5, -30.1);

  // Bloque B
  box(10, 10, 8, 0xD0C0A0, 12, 5, 30, 0, true);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
    box(1.8, 2, 0.15, 0x88AABB, 8 + c * 2.8, 1.5 + r * 3, 26.1);

  // Bloque C (fondo)
  box(18, 18, 8, 0xBBAA88, 0, 9, -48, 0, true);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++)
    box(2, 2.5, 0.15, 0x7A9AAA, -8 + c * 4, 1.5 + r * 3.2, -44.1);

  // Bloque D
  box(8, 12, 10, 0xC0B080, -40, 6, 0, 0, true);
  box(8, 8, 10, 0xD4C490, -40, 4, 15, 0, true);

  // ══ POSONES (afueras, esquina del mapa) ══
  plane(30, 25, 0x4A5A30, -42, 0.01, -30);
  // Basura quemándose
  box(2, 0.5, 1.5, 0x2A2018, -40, 0.25, -28);
  box(1.5, 0.3, 1, 0x1A1008, -38, 0.15, -32);
  const humoMat = new THREE.MeshLambertMaterial({ color: 0x888888, transparent: true, opacity: 0.3 });
  [[-40, 1, -28], [-38, 0.8, -32], [-42, 1.2, -30]].forEach(([x, y, z]) => {
    const h = new THREE.Mesh(new THREE.ConeGeometry(0.4, 2, 5), humoMat);
    h.position.set(x, y, z); scene.add(h);
  });
  // Vegetación pozones
  [[-44, -26], [-38, -34], [-46, -33]].forEach(([x, z]) => {
    cyl(0.15, 0.2, 3.5, 6, 0x5A7A30, x, 1.75, z);
    cyl(1.4, 0.8, 2, 7, 0x3A6020, x, 4.5, z);
  });

  // ══ PALMAS Y VEGETACIÓN ══
  [[8, 0, 9], [14, 0, -5], [-8, 0, 9], [-14, 0, -8],
   [5, 0, -15], [-5, 0, -25], [20, 0, 10]].forEach(([x, , z]) => {
    cyl(0.15, 0.22, 5, 6, 0x9B7830, x, 2.5, z);
    [-1, 0, 1, -0.5, 0.5].forEach((a, i) => {
      const lm = new THREE.MeshLambertMaterial({ color: 0x3A8830, side: THREE.DoubleSide });
      const lf = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), lm);
      const ang = a + i * 1.26;
      lf.position.set(x + Math.cos(ang), 5.2, z + Math.sin(ang));
      lf.rotation.set(0.35, ang, 0.15);
      lf.castShadow = true; scene.add(lf);
    });
  });

  // ══ SILVERADO MORADA ══
  // Cuerpo
  box(4.5, 1.1, 2.2, 0x6B2D8B, -8, 0.75, 14);
  box(2.6, 1.0, 2.15, 0x5A2278, -7.5, 1.8, 14, 0, true);
  // Cristales
  const glassM = new THREE.MeshLambertMaterial({ color: 0x88B8D8, transparent: true, opacity: 0.7 });
  [[-7.5, 1.85, 13.06], [-7.5, 1.8, 14.94]].forEach(([x, y, z]) => {
    const g = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.75, 0.06), glassM);
    g.position.set(x, y, z); scene.add(g);
  });
  // Ruedas
  [[-6.7, 0.5, 13.1], [-6.7, 0.5, 14.9], [-10.1, 0.5, 13.1], [-10.1, 0.5, 14.9]].forEach(([x, y, z]) => {
    cyl(0.5, 0.5, 0.3, 8, 0x1A1A1A, x, y, z);
    cyl(0.3, 0.3, 0.32, 6, 0x888888, x, y, z);
  });
  // Faroles
  box(0.18, 0.3, 0.25, 0xFFEE44, -6.4, 0.9, 13.3);
  box(0.18, 0.3, 0.25, 0xFFEE44, -6.4, 0.9, 14.7);
  const carL = new THREE.PointLight(0x9955CC, 1.0, 5);
  carL.position.set(-8, 2, 14); scene.add(carL);

  // ══ CARRITO POR PUESTO ══
  box(3.8, 0.9, 1.8, 0xAA8822, 12, 0.65, 8);
  box(2.4, 0.85, 1.75, 0x997711, 12.2, 1.52, 8);
  [[10.8, 0.5, 7.1], [10.8, 0.5, 8.9], [13.2, 0.5, 7.1], [13.2, 0.5, 8.9]].forEach(([x, y, z]) => {
    cyl(0.42, 0.42, 0.28, 8, 0x1A1A1A, x, y, z);
    cyl(0.26, 0.26, 0.3, 6, 0xAAAAAA, x, y, z);
  });
  box(3.6, 0.4, 0.08, 0xDD6600, 12, 2.0, 6.92);

  // ══ POSTES DE LUZ ══
  [[6, -5], [-6, -5], [6, 30], [-6, 30], [22, 5], [-22, 5]].forEach(([x, z]) => {
    cyl(0.08, 0.1, 5.5, 6, 0x888888, x, 2.75, z);
    box(1.2, 0.14, 0.12, 0x999999, x + 0.5, 5.55, z);
    const lampGeo = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35),
      new THREE.MeshLambertMaterial({ color: 0xFFFF88, emissive: 0xFFCC44, emissiveIntensity: 1.5 }));
    lampGeo.position.set(x + 0.5, 5.4, z); scene.add(lampGeo);
    const ll = new THREE.PointLight(0xFFEE88, 1.2, 12);
    ll.position.set(x + 0.5, 5.3, z); scene.add(ll);
  });

  // ══ CUNETAS Y DETALLES ══
  // Cuneta principal
  box(120, 0.3, 0.5, 0x888070, 0, 0.12, 13.5);
  box(120, 0.3, 0.5, 0x888070, 0, 0.12, -13.5);
}

buildMap();

// ══════════════════════════════
//  PUNTOS DE INTERACCIÓN
// ══════════════════════════════
const interactables = [
  { pos: new THREE.Vector3(0, 1, 13), radius: 3.5, label: '[ E ] ENTRAR AL KIOSKO', action: 'kiosko' },
  { pos: new THREE.Vector3(-8, 1, 14), radius: 3, label: '[ E ] SILVERADO MORADA', action: 'silverado' },
  { pos: new THREE.Vector3(-20, 1, -20), radius: 4, label: '[ E ] PLAZA ALÍ PRIMERA', action: 'plaza' },
  { pos: new THREE.Vector3(25, 1, -20), radius: 4, label: '[ E ] CABIMAS CENTER', action: 'cabimas_center' },
  { pos: new THREE.Vector3(-25, 1, 25), radius: 4, label: '[ E ] CENTRO CÍVICO', action: 'centro_civico' },
  { pos: new THREE.Vector3(-40, 1, -30), radius: 5, label: '[ E ] LOS POZONES', action: 'pozones' },
  { pos: new THREE.Vector3(12, 1, 8), radius: 3, label: '[ E ] CARRITO POR PUESTO', action: 'carrito' },
];

// ══════════════════════════════
//  NPCs
// ══════════════════════════════
const npcs = [];

function createNPC(x, z, shirtColor, skinColor, name, dialogue) {
  const group = new THREE.Group();
  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 0.4), mat(shirtColor));
  torso.position.y = 1.27; group.add(torso);
  // Cabeza
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.52), mat(skinColor));
  head.position.y = 2.0; group.add(head);
  // Gorra
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.13, 0.62), mat(0x111111));
  cap.position.y = 2.29; group.add(cap);
  // Piernas
  [-0.18, 0.18].forEach(dx => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.72, 0.3), mat(0x1A2A3A));
    leg.position.set(dx, 0.51, 0); group.add(leg);
  });
  // Brazos
  [-0.48, 0.48].forEach(dx => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.68, 0.28), mat(shirtColor));
    arm.position.set(dx, 1.22, 0); group.add(arm);
  });
  group.position.set(x, 0, z);
  group.castShadow = true;
  scene.add(group);

  npcs.push({
    group, name, dialogue,
    pos: new THREE.Vector3(x, 0, z),
    basePos: new THREE.Vector3(x, 0, z),
    wanderTimer: Math.random() * 3,
    wanderTarget: new THREE.Vector3(x, 0, z),
    speed: 0.025 + Math.random() * 0.01
  });
  return group;
}

// Poblar el centro de Cabimas
createNPC(-2, 16, 0xDD3030, 0xD08060, 'Doña Carmen', '¡Buenos días! ¿Va a querer su arepa de siempre?');
createNPC(2, 16, 0x2060CC, 0xC09060, 'El Chino', 'Papi, necesito que me ayudei rapidito. 300 bolos.');
createNPC(-18, -18, 0x208040, 0xD4956A, 'El Viejo', 'Esta plaza tiene historia, chamo. Siéntate.');
createNPC(10, 9, 0xAA8822, 0xD09060, 'Chofer', '¡Uno! ¿Hasta dónde va?');
createNPC(-1, 17.5, 0x884422, 0xE0A070, 'Señora', '¿Cuánto sale la de pabellón?');
createNPC(3, 17.5, 0x446688, 0xC89060, 'Trabajador', 'El calor está matando hoy, vale.');

// ══════════════════════════════
//  PERSONAJE JUGADOR
// ══════════════════════════════
const playerGroup = new THREE.Group();
// Torso
const pTorso = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.45), mat(0xE07010));
pTorso.position.y = 1.35; playerGroup.add(pTorso);
// Cabeza
const pHead = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), mat(0xD4956A));
pHead.position.y = 2.1; playerGroup.add(pHead);
// Gorra
const pCap = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.15, 0.65), mat(0x111111));
pCap.position.y = 2.4; playerGroup.add(pCap);
const pBrim = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.3), mat(0x111111));
pBrim.position.set(0, 2.33, 0.32); playerGroup.add(pBrim);
// Piernas
[-0.18, 0.18].forEach(dx => {
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.75, 0.32), mat(0x1A2A3A));
  leg.position.set(dx, 0.57, 0); playerGroup.add(leg);
});
// Brazos
[-0.48, 0.48].forEach(dx => {
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.7, 0.3), mat(0xE07010));
  arm.position.set(dx, 1.25, 0); playerGroup.add(arm);
});

playerGroup.position.set(0, 0, 17);
playerGroup.castShadow = true;
scene.add(playerGroup);

// ══════════════════════════════
//  ESTADO DEL JUEGO
// ══════════════════════════════
const gameState = {
  money: 1250,
  vida: 100,
  rep: 35,
  day: 1,
  timeOfDay: 'manana',
  isPlaying: false,
  nearInteractable: null,
  dialogueOpen: false,
  walkCycle: 0
};

// ══════════════════════════════
//  CONTROLES
// ══════════════════════════════
const keys = {};
document.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'KeyE') interact();
  if (e.code === 'Escape') togglePause();
});
document.addEventListener('keyup', e => keys[e.code] = false);

// Mouse look
const mouse = { locked: false, yaw: 0, pitch: 0.25 };

document.addEventListener('click', () => {
  if (!gameState.isPlaying) return;
  renderer.domElement.requestPointerLock();
});
document.addEventListener('pointerlockchange', () => {
  mouse.locked = document.pointerLockElement === renderer.domElement;
});
document.addEventListener('mousemove', e => {
  if (!mouse.locked) return;
  mouse.yaw -= e.movementX * 0.003;
  mouse.pitch = Math.max(0.1, Math.min(0.7, mouse.pitch + e.movementY * 0.002));
});

// ══════════════════════════════
//  FÍSICA Y MOVIMIENTO
// ══════════════════════════════
const PLAYER_SPEED = 0.12;
const CAM_DISTANCE = 8;
const CAM_HEIGHT = 3.5;

function checkCollision(newX, newZ) {
  const pr = 0.6; // player radius
  for (const c of colliders) {
    const dx = Math.abs(newX - c.x);
    const dz = Math.abs(newZ - c.z);
    const halfW = c.w / 2 + pr;
    const halfD = c.d / 2 + pr;
    if (dx < halfW && dz < halfD) return true;
  }
  return false;
}

function movePlayer(dt) {
  if (gameState.dialogueOpen) return;

  const forward = new THREE.Vector3(
    -Math.sin(mouse.yaw), 0, -Math.cos(mouse.yaw)
  );
  const right = new THREE.Vector3(
    Math.cos(mouse.yaw), 0, -Math.sin(mouse.yaw)
  );

  let moving = false;
  const vel = new THREE.Vector3();

  if (keys['KeyW'] || keys['ArrowUp'])    { vel.addScaledVector(forward, PLAYER_SPEED); moving = true; }
  if (keys['KeyS'] || keys['ArrowDown'])  { vel.addScaledVector(forward, -PLAYER_SPEED * 0.6); moving = true; }
  if (keys['KeyA'] || keys['ArrowLeft'])  { vel.addScaledVector(right, -PLAYER_SPEED * 0.8); moving = true; }
  if (keys['KeyD'] || keys['ArrowRight']) { vel.addScaledVector(right, PLAYER_SPEED * 0.8); moving = true; }

  if (moving) {
    const nx = playerGroup.position.x + vel.x;
    const nz = playerGroup.position.z + vel.z;

    if (!checkCollision(nx, playerGroup.position.z))
      playerGroup.position.x = nx;
    if (!checkCollision(playerGroup.position.x, nz))
      playerGroup.position.z = nz;

    // Girar personaje en dirección de movimiento
    if (vel.length() > 0.01) {
      playerGroup.rotation.y = Math.atan2(vel.x, vel.z);
    }

    // Walk cycle (mover brazos y piernas)
    gameState.walkCycle += 0.15;
    playerGroup.children.forEach((child, i) => {
      if (i >= 3 && i <= 6) { // piernas y brazos
        child.rotation.x = Math.sin(gameState.walkCycle + i) * 0.3;
      }
    });
  } else {
    // Reset walk cycle
    playerGroup.children.forEach((child, i) => {
      if (i >= 3 && i <= 6) {
        child.rotation.x *= 0.85;
      }
    });
  }
}

function updateCamera() {
  const px = playerGroup.position.x;
  const pz = playerGroup.position.z;

  const camX = px + Math.sin(mouse.yaw) * CAM_DISTANCE * Math.cos(mouse.pitch);
  const camY = 1.0 + CAM_DISTANCE * Math.sin(mouse.pitch);
  const camZ = pz + Math.cos(mouse.yaw) * CAM_DISTANCE * Math.cos(mouse.pitch);

  camera.position.set(camX, camY, camZ);
  camera.lookAt(px, 1.8, pz);
}

// ══════════════════════════════
//  NPCs WANDER
// ══════════════════════════════
function updateNPCs(dt) {
  npcs.forEach(npc => {
    npc.wanderTimer -= dt;
    if (npc.wanderTimer <= 0) {
      npc.wanderTimer = 3 + Math.random() * 4;
      const r = 4;
      npc.wanderTarget.set(
        npc.basePos.x + (Math.random() - 0.5) * r * 2,
        0,
        npc.basePos.z + (Math.random() - 0.5) * r * 2
      );
    }
    const dir = npc.wanderTarget.clone().sub(npc.group.position);
    dir.y = 0;
    if (dir.length() > 0.1) {
      dir.normalize().multiplyScalar(npc.speed);
      npc.group.position.add(dir);
      npc.group.rotation.y = Math.atan2(dir.x, dir.z);
    }
  });
}

// ══════════════════════════════
//  INTERACCIÓN
// ══════════════════════════════
function checkInteractables() {
  const pp = playerGroup.position;
  let nearest = null;
  let nearestDist = Infinity;

  interactables.forEach(obj => {
    const dist = pp.distanceTo(obj.pos);
    if (dist < obj.radius && dist < nearestDist) {
      nearest = obj;
      nearestDist = dist;
    }
  });

  gameState.nearInteractable = nearest;
  const prompt = document.getElementById('interact');
  if (nearest) {
    prompt.textContent = nearest.label;
    prompt.style.display = 'block';
  } else {
    prompt.style.display = 'none';
  }
}

function checkNPCProximity() {
  const pp = playerGroup.position;
  npcs.forEach(npc => {
    const dist = pp.distanceTo(npc.pos.set(npc.group.position.x, 0, npc.group.position.z));
    if (dist < 2.5) {
      // NPC mira al jugador
      const dir = new THREE.Vector3(pp.x - npc.group.position.x, 0, pp.z - npc.group.position.z);
      if (dir.length() > 0.1) npc.group.rotation.y = Math.atan2(dir.x, dir.z);
    }
  });
}

const dialogues = {
  kiosko: { title: 'KIOSKO — AREPA E\' CENTRO', text: 'Tu kiosko te espera. El budare está prendido y los clientes van llegando. Doña Carmen ya pidió la suya.' },
  silverado: { title: 'SILVERADO MORADA (1980)', text: 'La camioneta del Guajiro. El escapulario cuelga del espejo. "¿Vamos a los pozones?", pregunta sin mirarte.' },
  plaza: { title: 'PLAZA ALÍ PRIMERA', text: 'El viejo del banco te mira llegar. Aquí hay una conversación que vale más que cualquier misión.' },
  cabimas_center: { title: 'CABIMAS CENTER', text: 'El centro comercial. Hay apagón parcial. Todos los pasillos se ven iguales. Tu ingrediente especial está en algún lugar aquí adentro.' },
  centro_civico: { title: 'CENTRO CÍVICO — 8AM', text: 'El permiso del kiosko vence hoy. La burocracia venezolana te espera en el piso 3.' },
  pozones: { title: 'LOS POZONES', text: 'Humo blanco, basura quemándose, el lago al fondo. El Guajiro tiene razón: hay que saber a dónde va la basura de lo que uno come.' },
  carrito: { title: 'CARRITO POR PUESTO', text: '"¡Uno!" El chofer ni para del todo. El Señor Mayor ya está adentro comentando el hueco de la calle.' }
};

let dialogueEl = null;

function interact() {
  if (!gameState.isPlaying) return;
  if (gameState.dialogueOpen) {
    closeDialogue();
    return;
  }
  if (!gameState.nearInteractable) return;

  const d = dialogues[gameState.nearInteractable.action];
  if (!d) return;

  if (document.pointerLockElement) document.exitPointerLock();

  gameState.dialogueOpen = true;

  if (!dialogueEl) {
    dialogueEl = document.createElement('div');
    dialogueEl.style.cssText = `
      position:fixed; bottom:0; left:0; right:0;
      background:rgba(0,0,0,0.88);
      border-top:4px solid #F5A623;
      padding:20px 30px 24px;
      font-family:'Arial Black',Arial,sans-serif;
      color:#fff; z-index:50; pointer-events:all;
    `;
    document.body.appendChild(dialogueEl);
  }

  dialogueEl.innerHTML = `
    <div style="font-size:10px;color:#F5A623;letter-spacing:3px;margin-bottom:8px;">
      ✦ ${d.title}
    </div>
    <div style="font-size:15px;line-height:1.6;color:#eee;max-width:700px;text-shadow:1px 1px 0 #000;">
      ${d.text}
    </div>
    <div style="margin-top:12px;font-size:9px;color:#888;letter-spacing:2px;">
      [ E ] CONTINUAR
    </div>
  `;
  dialogueEl.style.display = 'block';
}

function closeDialogue() {
  gameState.dialogueOpen = false;
  if (dialogueEl) dialogueEl.style.display = 'none';
  renderer.domElement.requestPointerLock();
}

// ══════════════════════════════
//  MINIMAP
// ══════════════════════════════
function updateMinimap() {
  const mc = document.getElementById('minimap');
  const mx = mc.getContext('2d');
  const S = 150;
  const scale = S / 100; // 100 unidades del mundo = 150px

  mx.fillStyle = '#1a1a0a'; mx.fillRect(0, 0, S, S);
  mx.save(); mx.beginPath(); mx.arc(S/2, S/2, S/2 - 2, 0, Math.PI * 2); mx.clip();

  // Calles
  mx.fillStyle = '#3a3020';
  mx.fillRect(0, S/2 - 10*scale, S, 20*scale); // av principal
  mx.fillRect(S/2 - 7*scale, 0, 14*scale, S);  // calle vertical

  // Bloques de edificios
  mx.fillStyle = '#5a5040';
  [[25,-20,20,18],[-25,25,16,14],[-20,-20,20,20]].forEach(([x,z,w,d]) => {
    mx.fillRect((x+50)*scale-w*scale/2, (z+50)*scale-d*scale/2, w*scale, d*scale);
  });

  // Acera kiosko
  mx.fillStyle = '#8a7a60';
  mx.fillRect((−4+50)*scale, (10+50)*scale, 8*scale, 8*scale);

  // Kiosko (naranja)
  mx.fillStyle = '#E07010';
  mx.fillRect((−3+50)*scale, (11+50)*scale, 6*scale, 5*scale);

  // Plaza (verde)
  mx.fillStyle = '#3a7a30';
  mx.fillRect((−30+50)*scale, (−30+50)*scale, 15*scale, 15*scale);

  // Pozones (oscuro)
  mx.fillStyle = '#2a3a20';
  mx.fillRect((−55+50)*scale, (−40+50)*scale, 20*scale, 15*scale);

  // Silverado (morada)
  mx.fillStyle = '#8B44BB';
  const sx = (−8+50)*scale, sz = (14+50)*scale;
  mx.fillRect(sx, sz, 5*scale, 2.5*scale);

  // Carrito (amarillo)
  mx.fillStyle = '#AA8822';
  mx.fillRect((12+50)*scale, (8+50)*scale, 4*scale, 2*scale);

  // NPCs (puntos blancos pequeños)
  mx.fillStyle = '#cccccc';
  npcs.forEach(npc => {
    const nx = (npc.group.position.x + 50) * scale;
    const nz = (npc.group.position.z + 50) * scale;
    mx.beginPath(); mx.arc(nx, nz, 2, 0, Math.PI*2); mx.fill();
  });

  // Jugador (punto blanco con dirección)
  const px2 = (playerGroup.position.x + 50) * scale;
  const pz2 = (playerGroup.position.z + 50) * scale;
  mx.fillStyle = '#ffffff';
  mx.beginPath(); mx.arc(px2, pz2, 4, 0, Math.PI*2); mx.fill();

  // Dirección jugador (triángulo)
  mx.save();
  mx.translate(px2, pz2);
  mx.rotate(-mouse.yaw);
  mx.fillStyle = '#F5A623';
  mx.beginPath(); mx.moveTo(0,-6); mx.lineTo(3,2); mx.lineTo(-3,2); mx.closePath(); mx.fill();
  mx.restore();

  // Norte
  mx.fillStyle = '#F5A623'; mx.font = 'bold 10px Arial';
  mx.textAlign = 'center'; mx.fillText('N', S/2, 14);

  mx.restore();
}

// ══════════════════════════════
//  CICLO DÍA/NOCHE
// ══════════════════════════════
let gameTime = 0; // 0-1 = un día completo

function updateDayNight(dt) {
  gameTime = (gameTime + dt * 0.002) % 1;
  const t = gameTime;

  let skyColor, fogColor, sunIntensity, sunColor, ambColor;

  if (t < 0.25) { // amanecer → mediodía
    skyColor = new THREE.Color(0x87CEEB);
    fogColor = new THREE.Color(0xC8A060);
    sunIntensity = 2.0 + t * 4;
    sunColor = new THREE.Color(0xFFEE99);
    ambColor = new THREE.Color(0xFFCC88);
    document.getElementById('day-label').textContent = `DÍA ${gameState.day} — MAÑANA`;
  } else if (t < 0.5) { // mediodía → tarde
    skyColor = new THREE.Color(0x6AADE0);
    fogColor = new THREE.Color(0xC0A060);
    sunIntensity = 3.0;
    sunColor = new THREE.Color(0xFFFFAA);
    ambColor = new THREE.Color(0xFFDDAA);
    document.getElementById('day-label').textContent = `DÍA ${gameState.day} — MEDIODÍA`;
  } else if (t < 0.7) { // atardecer
    const p = (t - 0.5) / 0.2;
    skyColor = new THREE.Color(0xFF6020).lerp(new THREE.Color(0xFF3010), p);
    fogColor = new THREE.Color(0xFF7030);
    sunIntensity = 2.5 - p * 1.5;
    sunColor = new THREE.Color(0xFF5500);
    ambColor = new THREE.Color(0xFF8844);
    sun.position.set(22 - p * 30, 5 + p * 2, 8);
    document.getElementById('day-label').textContent = `DÍA ${gameState.day} — ATARDECER`;
  } else { // noche
    skyColor = new THREE.Color(0x08101E);
    fogColor = new THREE.Color(0x080F1A);
    sunIntensity = 0.2;
    sunColor = new THREE.Color(0x334466);
    ambColor = new THREE.Color(0x1A2233);
    document.getElementById('day-label').textContent = `DÍA ${gameState.day} — NOCHE`;
    // Nuevo día
    if (t > 0.98) {
      gameState.day = Math.min(10, gameState.day + 1);
      gameTime = 0;
    }
  }

  scene.background.lerp(skyColor, 0.02);
  scene.fog.color.lerp(fogColor, 0.02);
  sun.intensity += (sunIntensity - sun.intensity) * 0.02;
  sun.color.lerp(sunColor, 0.02);
  ambient.color.lerp(ambColor, 0.02);
}

// ══════════════════════════════
//  FUEGO ANIMADO
// ══════════════════════════════
let fireObj = null;
scene.traverse(obj => {
  if (obj.material && obj.material.emissive && obj.material.emissiveIntensity > 0.5 && obj.geometry.type === 'ConeGeometry') {
    if (!fireObj) fireObj = obj;
  }
});

// ══════════════════════════════
//  START / PAUSE
// ══════════════════════════════
function startGame() {
  document.getElementById('splash').style.display = 'none';
  gameState.isPlaying = true;
  renderer.domElement.requestPointerLock();

  // Notificación inicial
  const n = document.getElementById('notif');
  setTimeout(() => {
    n.style.display = 'block';
    setTimeout(() => n.style.display = 'none', 4000);
  }, 2000);
}

function togglePause() {
  if (!gameState.isPlaying) return;
  if (document.pointerLockElement) {
    document.exitPointerLock();
  } else {
    renderer.domElement.requestPointerLock();
  }
}

// ══════════════════════════════
//  RESIZE
// ══════════════════════════════
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ══════════════════════════════
//  LOOP PRINCIPAL
// ══════════════════════════════
let lastTime = performance.now();

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (!gameState.isPlaying) {
    renderer.render(scene, camera);
    return;
  }

  movePlayer(dt);
  updateCamera();
  updateNPCs(dt);
  checkInteractables();
  checkNPCProximity();
  updateDayNight(dt);
  updateMinimap();

  // Fuego
  if (fireObj) {
    const t = performance.now() * 0.001;
    fireObj.scale.y = 0.7 + Math.sin(t * 10) * 0.3;
    fireObj.scale.x = 0.8 + Math.sin(t * 7) * 0.2;
  }

  renderer.render(scene, camera);
}

animate();
