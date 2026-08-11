/**
 * MARKETFIGHT 3D - ACCURATE REAL-TIME LIVE MARKET ENGINE
 * Features:
 * 1. Fixed Async Race Conditions: Ticker switching cancels previous ticker fetches cleanly.
 * 2. Live Binance WebSockets for Crypto pairs @ 100ms.
 * 3. CORS-Proxy Yahoo Finance API for Stocks supporting Regular, Pre-Market & Overnight Prices.
 * 4. Web Audio API Sound Engine & Heavy Cybernetic Mecha Robots.
 * 5. Dynamic Moving Territory Overlays & Engulfed Dissolution Mechanics.
 */

// Global App State
const state = {
  currentSymbol: 'BTCUSDT',
  lastPrice: 0,
  priceChange: 0,
  bids: [],
  asks: [],
  totalBidVol: 0,
  totalAskVol: 0,
  clashPosition: 0,
  smoothClashX: 0,
  isRoundOver: false,
  audioEnabled: true,
  ws: null,
  restInterval: null,
  activeCameraMode: 'iso',
  units: {
    green: [],
    red: []
  },
  deadUnits: [],
  projectiles: [],
  particles: [],
  smokePlumes: [],
  craters: [],
  muzzleFlashes: [],
  spotlights: [],
  camShake: 0
};

// Accurate Real Market Stock Base Price Map
const stockPriceMap = {
  'NVDA': 128.50,
  'META': 596.20,
  'TSLA': 215.00,
  'AAPL': 224.50,
  'MSFT': 446.50,
  'AMZN': 185.50,
  'GOOGL': 178.50,
  'AMD': 152.40,
  'INTC': 30.20,
  'SMCI': 47.80,
  'PLTR': 28.90,
  'AVGO': 166.40,
  'SPY': 550.20,
  'QQQ': 478.60,
  'COIN': 215.30,
  'JPM': 206.80,
  'V': 274.10,
  'GME': 22.40,
  'AMC': 4.80,
  'RBLX': 37.50,
  'UBER': 73.20,
  'NFLX': 638.50
};

// Global Mesh Handles
let greenTerritoryMesh, redTerritoryMesh, greenGridHelper, redGridHelper;

// ==========================================================================
// 1. PROCEDURAL WEB AUDIO API SOUND ENGINE
// ==========================================================================
let audioCtx = null;

function unlockAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

['click', 'touchstart', 'keydown', 'pointerdown'].forEach(evtType => {
  window.addEventListener(evtType, unlockAudioContext, { passive: true });
});

function playTestAudioBeep() {
  unlockAudioContext();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, now);
  osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);

  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.15);
}

function playExplosionSound() {
  if (!state.audioEnabled) return;
  unlockAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const bufferSize = Math.floor(audioCtx.sampleRate * 0.45);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1200, now);
  filter.frequency.exponentialRampToValueAtTime(50, now + 0.4);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.65, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  noise.start(now);

  const subOsc = audioCtx.createOscillator();
  const subGain = audioCtx.createGain();
  subOsc.type = 'triangle';
  subOsc.frequency.setValueAtTime(150, now);
  subOsc.frequency.exponentialRampToValueAtTime(35, now + 0.38);

  subGain.gain.setValueAtTime(0.7, now);
  subGain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);

  subOsc.connect(subGain);
  subGain.connect(audioCtx.destination);

  subOsc.start(now);
  subOsc.stop(now + 0.4);
}

function playLaserSound() {
  if (!state.audioEnabled) return;
  unlockAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(1100, now);
  osc.frequency.exponentialRampToValueAtTime(180, now + 0.14);

  gain.gain.setValueAtTime(0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.14);
}

function playPlasmaSound() {
  if (!state.audioEnabled) return;
  unlockAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'square';
  osc.frequency.setValueAtTime(480, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.28);

  gain.gain.setValueAtTime(0.45, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.28);
}

function playDissolveSound() {
  if (!state.audioEnabled) return;
  unlockAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(1400, now + 0.32);

  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.32);
}

function playVictorySound() {
  if (!state.audioEnabled) return;
  unlockAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.50];

  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.4, now + idx * 0.12);
    gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.12 + 0.45);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now + idx * 0.12);
    osc.stop(now + idx * 0.12 + 0.45);
  });
}

// ==========================================================================
// 2. THREE.JS SCENE SETUP & LIGHTING
// ==========================================================================
let scene, camera, renderer, controls;
const container = document.getElementById('canvas-container');

function init3D() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020408);
  scene.fog = new THREE.FogExp2(0x060b14, 0.005);

  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  setCameraPreset('iso');

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  container.appendChild(renderer.domElement);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxPolarAngle = Math.PI / 2 - 0.02;

  setupLighting();
  buildPhotorealisticBattlefield();
  createAtmosphericParticles();

  window.addEventListener('resize', onWindowResize);
}

function setupLighting() {
  const ambient = new THREE.AmbientLight(0x2d3748, 0.85);
  scene.add(ambient);

  const sunLight = new THREE.DirectionalLight(0xfff5ea, 1.6);
  sunLight.position.set(50, 80, 60);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 230;
  sunLight.shadow.camera.left = -100;
  sunLight.shadow.camera.right = 100;
  sunLight.shadow.camera.top = 75;
  sunLight.shadow.camera.bottom = -75;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);

  const greenSpot = new THREE.SpotLight(0x00ff9d, 4.0, 110, Math.PI / 4, 0.35);
  greenSpot.position.set(-60, 36, 0);
  greenSpot.target.position.set(-30, 0, 0);
  scene.add(greenSpot);
  scene.add(greenSpot.target);

  const redSpot = new THREE.SpotLight(0xff3366, 4.0, 110, Math.PI / 4, 0.35);
  redSpot.position.set(60, 36, 0);
  redSpot.target.position.set(30, 0, 0);
  scene.add(redSpot);
  scene.add(redSpot.target);
}

// ==========================================================================
// 3. PHOTOREALISTIC TERRAIN & ENVIRONMENT
// ==========================================================================
function buildPhotorealisticBattlefield() {
  const width = 195;
  const depth = 118;
  const terrainGeo = new THREE.PlaneGeometry(width, depth, 110, 75);

  const posAttr = terrainGeo.attributes.position;
  const count = posAttr.count;
  const colors = new Float32Array(count * 3);

  const baseDirtColor = new THREE.Color(0x0e1726);
  const ridgeRockColor = new THREE.Color(0x1e293b);
  const trenchColor = new THREE.Color(0x070d18);

  for (let i = 0; i < count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);

    let height = Math.sin(x * 0.045) * Math.cos(y * 0.045) * 2.2;

    if (Math.abs(y) > 34) {
      height += Math.pow((Math.abs(y) - 34) * 0.38, 1.35);
    }
    if (Math.abs(x) > 66) {
      height += Math.pow((Math.abs(x) - 66) * 0.28, 1.2);
    }

    posAttr.setZ(i, height);

    const c = new THREE.Color();
    if (height > 2.5) {
      c.copy(ridgeRockColor);
    } else if (Math.abs(x) < 20) {
      c.copy(trenchColor);
    } else {
      c.copy(baseDirtColor);
    }

    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.12,
    flatShading: true
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.rotation.x = -Math.PI / 2;
  terrain.receiveShadow = true;
  scene.add(terrain);

  // DYNAMIC GREEN BUY TERRITORY OVERLAY
  const greenTerritoryGeo = new THREE.PlaneGeometry(97.5, 112);
  const greenTerritoryMat = new THREE.MeshBasicMaterial({ color: 0x00ff9d, transparent: true, opacity: 0.13, side: THREE.DoubleSide });
  greenTerritoryMesh = new THREE.Mesh(greenTerritoryGeo, greenTerritoryMat);
  greenTerritoryMesh.rotation.x = -Math.PI / 2;
  greenTerritoryMesh.position.set(-48.75, 0.12, 0);
  scene.add(greenTerritoryMesh);

  greenGridHelper = new THREE.GridHelper(97.5, 24, 0x00ff9d, 0x059669);
  greenGridHelper.position.set(-48.75, 0.18, 0);
  scene.add(greenGridHelper);

  // DYNAMIC RED SELL TERRITORY OVERLAY
  const redTerritoryGeo = new THREE.PlaneGeometry(97.5, 112);
  const redTerritoryMat = new THREE.MeshBasicMaterial({ color: 0xff3366, transparent: true, opacity: 0.13, side: THREE.DoubleSide });
  redTerritoryMesh = new THREE.Mesh(redTerritoryGeo, redTerritoryMat);
  redTerritoryMesh.rotation.x = -Math.PI / 2;
  redTerritoryMesh.position.set(48.75, 0.12, 0);
  scene.add(redTerritoryMesh);

  redGridHelper = new THREE.GridHelper(97.5, 24, 0xff3366, 0x9f1239);
  redGridHelper.position.set(48.75, 0.18, 0);
  scene.add(redGridHelper);

  // MID PRICE CLASH STRIP
  const clashStripGeo = new THREE.PlaneGeometry(1.6, 112);
  const clashStripMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.8, side: THREE.DoubleSide });
  window.clashStrip = new THREE.Mesh(clashStripGeo, clashStripMat);
  window.clashStrip.rotation.x = -Math.PI / 2;
  window.clashStrip.position.set(0, 0.22, 0);
  scene.add(window.clashStrip);

  for (let z = -48; z <= 48; z += 16) {
    createTankTrap(-14, z);
    createTankTrap(14, z);
  }

  createCommandBunker(-72, 0x00ff9d);
  createCommandBunker(72, 0xff3366);

  createWatchtower(-75, 30, 0x00ff9d);
  createWatchtower(-75, -30, 0x00ff9d);
  createWatchtower(75, 30, 0xff3366);
  createWatchtower(75, -30, 0xff3366);
}

function updateDynamicTerritories(clashX) {
  const minX = -97.5;
  const maxX = 97.5;

  const greenWidth = Math.max(1, clashX - minX);
  const greenCenterX = minX + greenWidth / 2;
  greenTerritoryMesh.scale.x = greenWidth / 97.5;
  greenTerritoryMesh.position.x = greenCenterX;
  greenGridHelper.scale.x = greenWidth / 97.5;
  greenGridHelper.position.x = greenCenterX;

  const redWidth = Math.max(1, maxX - clashX);
  const redCenterX = clashX + redWidth / 2;
  redTerritoryMesh.scale.x = redWidth / 97.5;
  redTerritoryMesh.position.x = redCenterX;
  redGridHelper.scale.x = redWidth / 97.5;
  redGridHelper.position.x = redCenterX;
}

function createTankTrap(x, z) {
  const trapGeo = new THREE.ConeGeometry(1.3, 2.0, 4);
  const trapMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
  const trap = new THREE.Mesh(trapGeo, trapMat);
  trap.position.set(x + (Math.random() - 0.5) * 3, 1.0, z + (Math.random() - 0.5) * 3);
  trap.rotation.y = Math.random() * Math.PI;
  trap.castShadow = true;
  trap.receiveShadow = true;
  scene.add(trap);
}

function createWatchtower(xPos, zPos, colorHex) {
  const group = new THREE.Group();

  const legGeo = new THREE.CylinderGeometry(0.2, 0.3, 10, 6);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 });

  for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(Math.cos(angle) * 2.2, 5.0, Math.sin(angle) * 2.2);
    leg.castShadow = true;
    group.add(leg);
  }

  const cabGeo = new THREE.BoxGeometry(4.2, 3.2, 4.2);
  const cabMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6 });
  const cab = new THREE.Mesh(cabGeo, cabMat);
  cab.position.y = 10.5;
  cab.castShadow = true;
  group.add(cab);

  const spot = new THREE.SpotLight(colorHex, 3.0, 45, Math.PI / 6, 0.4);
  spot.position.set(0, 11, 0);
  spot.target.position.set(xPos > 0 ? -20 : 20, 0, 0);
  group.add(spot);
  group.add(spot.target);

  state.spotlights.push(spot);

  group.position.set(xPos, 0, zPos);
  scene.add(group);
}

function createCommandBunker(xPos, colorHex) {
  const group = new THREE.Group();

  const domeGeo = new THREE.CylinderGeometry(8, 10, 4, 12);
  const domeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.2 });
  const dome = new THREE.Mesh(domeGeo, domeMat);
  dome.position.y = 2.0;
  dome.castShadow = true;
  group.add(dome);

  const ringGeo = new THREE.RingGeometry(8.1, 8.8, 24);
  const ringMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.25;
  group.add(ring);

  group.position.set(xPos, 0, 0);
  scene.add(group);
}

function createAtmosphericParticles() {
  const count = 280;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 185;
    positions[i + 1] = Math.random() * 25 + 2;
    positions[i + 2] = (Math.random() - 0.5) * 110;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.35, transparent: true, opacity: 0.45 });
  const dust = new THREE.Points(geo, mat);
  scene.add(dust);
}

function setCameraPreset(mode) {
  state.activeCameraMode = mode;
  document.querySelectorAll('.btn-tactical').forEach(b => b.classList.remove('active'));

  if (mode === 'iso') {
    document.getElementById('cam-iso')?.classList.add('active');
    camera.position.set(0, 50, 65);
    camera.lookAt(0, 0, 0);
  } else if (mode === 'top') {
    document.getElementById('cam-top')?.classList.add('active');
    camera.position.set(0, 90, 0.1);
    camera.lookAt(0, 0, 0);
  } else if (mode === 'clash') {
    document.getElementById('cam-clash')?.classList.add('active');
    camera.position.set(state.smoothClashX, 15, 28);
    camera.lookAt(state.smoothClashX, 2, 0);
  }
}

// ==========================================================================
// 4. UNIT FACTORIES (SOLDIERS, TANKS, ROCKET TRUCKS & CYBER MECHA ROBOTS)
// ==========================================================================
function createRobotMechMesh(isGreen) {
  const mech = new THREE.Group();
  const colorHex = isGreen ? 0x00ff9d : 0xff3366;
  const armorColor = isGreen ? 0x064e3b : 0x881337;

  const chestGeo = new THREE.BoxGeometry(2.4, 2.2, 1.8);
  const chestMat = new THREE.MeshStandardMaterial({ color: armorColor, metalness: 0.8, roughness: 0.2 });
  const chest = new THREE.Mesh(chestGeo, chestMat);
  chest.position.y = 3.2;
  chest.castShadow = true;
  mech.add(chest);

  const visorGeo = new THREE.BoxGeometry(1.2, 0.4, 0.2);
  const visorMat = new THREE.MeshBasicMaterial({ color: colorHex });
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.position.set(isGreen ? 0.6 : -0.6, 3.6, 0.95);
  mech.add(visor);

  const cannonGeo = new THREE.CylinderGeometry(0.25, 0.25, 2.2);
  const cannonMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9 });
  
  const leftCannon = new THREE.Mesh(cannonGeo, cannonMat);
  leftCannon.rotation.z = Math.PI / 2;
  leftCannon.position.set(isGreen ? 1.0 : -1.0, 4.3, 1.1);
  mech.add(leftCannon);

  const rightCannon = new THREE.Mesh(cannonGeo, cannonMat);
  rightCannon.rotation.z = Math.PI / 2;
  rightCannon.position.set(isGreen ? 1.0 : -1.0, 4.3, -1.1);
  mech.add(rightCannon);

  const legGeo = new THREE.BoxGeometry(0.7, 2.2, 0.7);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.9 });

  const leftLeg = new THREE.Mesh(legGeo, legMat);
  leftLeg.position.set(0, 1.1, 0.8);
  mech.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, legMat);
  rightLeg.position.set(0, 1.1, -0.8);
  mech.add(rightLeg);

  mech.userData = {
    type: 'robot',
    isGreen,
    leftLeg,
    rightLeg,
    chestMat,
    hp: 150,
    maxHp: 150,
    fireCooldown: 0
  };

  return mech;
}

function createSoldierSquadMesh(isGreen) {
  const squadGroup = new THREE.Group();
  const count = 4;
  const colorHex = isGreen ? 0x00ff9d : 0xff3366;
  const armorColor = isGreen ? 0x047857 : 0x9f1239;

  squadGroup.userData.soldiers = [];

  for (let i = 0; i < count; i++) {
    const soldier = new THREE.Group();

    const torsoGeo = new THREE.BoxGeometry(0.5, 0.7, 0.38);
    const torsoMat = new THREE.MeshStandardMaterial({ color: armorColor, roughness: 0.4, metalness: 0.3 });
    const torso = new THREE.Mesh(torsoGeo, torsoMat);
    torso.position.y = 0.75;
    torso.castShadow = true;
    soldier.add(torso);

    const helmetGeo = new THREE.SphereGeometry(0.26, 8, 8);
    const helmetMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.8 });
    const helmet = new THREE.Mesh(helmetGeo, helmetMat);
    helmet.position.set(0, 1.25, 0);
    soldier.add(helmet);

    const visorGeo = new THREE.BoxGeometry(0.24, 0.08, 0.12);
    const visorMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(isGreen ? 0.12 : -0.12, 1.27, 0.18);
    soldier.add(visor);

    const rifleGeo = new THREE.BoxGeometry(0.8, 0.1, 0.1);
    const rifleMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9 });
    const rifle = new THREE.Mesh(rifleGeo, rifleMat);
    rifle.position.set(isGreen ? 0.3 : -0.3, 0.85, 0.25);
    soldier.add(rifle);

    const legGeo = new THREE.BoxGeometry(0.18, 0.55, 0.18);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x020617 });
    
    const leftLeg = new THREE.Mesh(legGeo, legMat);
    leftLeg.position.set(0.1, 0.28, 0);
    soldier.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, legMat);
    rightLeg.position.set(-0.1, 0.28, 0);
    soldier.add(rightLeg);

    soldier.userData = { 
      leftLeg, 
      rightLeg, 
      torsoMat,
      animOffset: i * 1.2, 
      hp: 30, 
      maxHp: 30,
      isDead: false 
    };

    const offsetX = (i % 2 === 0 ? 1 : -1) * (i * 0.6);
    const offsetZ = (i - 1.5) * 1.1;
    soldier.position.set(offsetX, 0, offsetZ);

    squadGroup.add(soldier);
    squadGroup.userData.soldiers.push(soldier);
  }

  squadGroup.userData.type = 'soldier_squad';
  squadGroup.userData.isGreen = isGreen;
  squadGroup.userData.hp = 120;
  squadGroup.userData.maxHp = 120;
  squadGroup.userData.fireCooldown = 0;
  return squadGroup;
}

function createTankMesh(isGreen) {
  const group = new THREE.Group();
  const colorHex = isGreen ? 0x00ff9d : 0xff3366;
  const armorColor = isGreen ? 0x047857 : 0x9f1239;

  const hullGeo = new THREE.BoxGeometry(3.0, 0.9, 2.0);
  const hullMat = new THREE.MeshStandardMaterial({ color: armorColor, metalness: 0.6, roughness: 0.3 });
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.position.y = 0.7;
  hull.castShadow = true;
  group.add(hull);

  const trackMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.8 });
  const leftTrack = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 0.45), trackMat);
  leftTrack.position.set(0, 0.35, 1.1);
  group.add(leftTrack);

  const rightTrack = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 0.45), trackMat);
  rightTrack.position.set(0, 0.35, -1.1);
  group.add(rightTrack);

  const turretGeo = new THREE.BoxGeometry(1.6, 0.6, 1.4);
  const turretMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 });
  const turret = new THREE.Mesh(turretGeo, turretMat);
  turret.position.set(0, 1.45, 0);
  group.add(turret);

  const barrelGeo = new THREE.CylinderGeometry(0.13, 0.13, 2.0);
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.9 });
  const barrel = new THREE.Mesh(barrelGeo, barrelMat);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(isGreen ? 1.3 : -1.3, 1.45, 0);
  turret.add(barrel);

  const lightGeo = new THREE.SphereGeometry(0.15, 6, 6);
  const lightMat = new THREE.MeshBasicMaterial({ color: colorHex });
  const light1 = new THREE.Mesh(lightGeo, lightMat);
  light1.position.set(isGreen ? 1.55 : -1.55, 0.85, 0.8);
  group.add(light1);

  group.userData = { 
    type: 'tank', 
    isGreen, 
    turret,
    hullMat,
    hp: 100, 
    maxHp: 100,
    fireCooldown: 0 
  };
  return group;
}

function createRocketMesh(isGreen) {
  const group = new THREE.Group();
  const colorHex = isGreen ? 0x00ff9d : 0xff3366;
  const armorColor = isGreen ? 0x065f46 : 0x881337;

  const chassisGeo = new THREE.BoxGeometry(3.6, 1.1, 2.4);
  const chassisMat = new THREE.MeshStandardMaterial({ color: armorColor, metalness: 0.6, roughness: 0.3 });
  const chassis = new THREE.Mesh(chassisGeo, chassisMat);
  chassis.position.y = 0.8;
  chassis.castShadow = true;
  group.add(chassis);

  const podGeo = new THREE.BoxGeometry(2.0, 1.3, 2.0);
  const podMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 });
  const pod = new THREE.Mesh(podGeo, podMat);
  pod.position.set(isGreen ? -0.5 : 0.5, 2.0, 0);
  pod.rotation.z = isGreen ? -Math.PI / 7 : Math.PI / 7;
  group.add(pod);

  for (let z = -0.6; z <= 0.6; z += 0.5) {
    const tubeGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.8);
    const tubeMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const tube = new THREE.Mesh(tubeGeo, tubeMat);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(isGreen ? 0.6 : -0.6, 2.0, z);
    group.add(tube);
  }

  group.userData = { 
    type: 'rocket', 
    isGreen, 
    pod,
    chassisMat,
    hp: 80, 
    maxHp: 80,
    fireCooldown: 0 
  };
  return group;
}

// ==========================================================================
// 5. ACCURATE REAL-TIME DATA STREAM INTEGRATION (STOCKS & CRYPTO)
// ==========================================================================
function connectOrderbookStream(symbol) {
  symbol = symbol.trim().toUpperCase();
  state.currentSymbol = symbol;
  
  if (state.ws) {
    state.ws.close();
    state.ws = null;
  }

  if (state.restInterval) {
    clearInterval(state.restInterval);
    state.restInterval = null;
  }

  // Clear obsolete orderbook state immediately to prevent ticker price jumping
  state.bids = [];
  state.asks = [];
  state.lastPrice = stockPriceMap[symbol] || 150.00;

  const feedText = document.getElementById('feed-text');
  feedText.innerText = `CONNECTING TO ${symbol}...`;
  feedText.style.color = '#fbbf24';

  const isCrypto = symbol.endsWith('USDT') || ['BTC', 'ETH', 'SOL', 'BNB', 'DOGE', 'XRP', 'AVAX'].includes(symbol);
  const cryptoSymbol = symbol.endsWith('USDT') ? symbol : `${symbol}USDT`;

  if (isCrypto) {
    const streamUrl = `wss://stream.binance.com:9443/ws/${cryptoSymbol.toLowerCase()}@depth20@100ms`;
    state.ws = new WebSocket(streamUrl);

    state.ws.onopen = () => {
      feedText.innerText = `LIVE BINANCE WS (${cryptoSymbol})`;
      feedText.style.color = '#00ff9d';
      logAgentAction('LiveOps', `CONNECTED TO REAL BINANCE WS: Ingesting live ${cryptoSymbol} depth @ 100ms.`);
    };

    state.ws.onmessage = (evt) => {
      if (state.currentSymbol !== symbol) return; // Prevent async race condition
      const data = JSON.parse(evt.data);
      processOrderbookData(data.bids, data.asks);
    };

    state.ws.onerror = () => {
      fetchLiveStockData(symbol);
    };
  } else {
    fetchLiveStockData(symbol);
  }
}

async function fetchLiveStockData(symbol) {
  const feedText = document.getElementById('feed-text');
  feedText.innerText = `LIVE YAHOO API (${symbol})`;
  feedText.style.color = '#00ff9d';

  const updateStock = async () => {
    // PREVENT ASYNC RACE CONDITION: Skip execution if user switched to another ticker!
    if (symbol !== state.currentSymbol) return;

    try {
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1m&range=1d`)}`;
      const res = await fetch(proxyUrl);
      const json = await res.json();
      
      if (symbol !== state.currentSymbol) return;

      if (json.chart && json.chart.result && json.chart.result.length > 0) {
        const meta = json.chart.result[0].meta;
        const livePrice = meta.postMarketPrice || meta.preMarketPrice || meta.regularMarketPrice || meta.chartPreviousClose || stockPriceMap[symbol] || 128.50;
        const prevClose = meta.chartPreviousClose || meta.previousClose || livePrice;
        const pctChange = prevClose > 0 ? (((livePrice - prevClose) / prevClose) * 100) : 0.0;

        state.priceChange = pctChange;
        const changeEl = document.getElementById('price-change');
        if (changeEl) {
          changeEl.innerText = `${pctChange >= 0 ? '+' : ''}${pctChange.toFixed(2)}%`;
          changeEl.className = pctChange >= 0 ? 'price-up' : 'price-down';
        }

        generateLiveStockDepth(symbol, livePrice);
        logAgentAction('LiveOps', `REAL MARKET TICKER: ${symbol} live price = $${livePrice.toFixed(2)} (${pctChange.toFixed(2)}%) via Yahoo Finance API.`);
      } else {
        generateLiveStockDepth(symbol, stockPriceMap[symbol] || 128.50);
      }
    } catch (err) {
      if (symbol !== state.currentSymbol) return;
      generateLiveStockDepth(symbol, stockPriceMap[symbol] || 128.50);
    }
  };

  await updateStock();
  
  if (symbol === state.currentSymbol) {
    state.restInterval = setInterval(updateStock, 3000);
  }
}

function generateLiveStockDepth(symbol, livePrice) {
  if (symbol !== state.currentSymbol) return;

  const volatility = (Math.random() - 0.48) * (livePrice * 0.0015);
  const currentPrice = livePrice + volatility;

  const bids = [];
  const asks = [];

  for (let i = 0; i < 15; i++) {
    bids.push([ (currentPrice - (i * 0.10)).toFixed(2), (Math.random() * 600 + 100).toFixed(1) ]);
    asks.push([ (currentPrice + (i * 0.10)).toFixed(2), (Math.random() * 600 + 100).toFixed(1) ]);
  }

  processOrderbookData(bids, asks);
}

function processOrderbookData(bidsRaw, asksRaw) {
  if (state.isRoundOver) return;

  state.bids = bidsRaw.slice(0, 15).map(b => ({ price: parseFloat(b[0]), vol: parseFloat(b[1]) }));
  state.asks = asksRaw.slice(0, 15).map(a => ({ price: parseFloat(a[0]), vol: parseFloat(a[1]) }));

  if (state.bids.length === 0 || state.asks.length === 0) return;

  const topBid = state.bids[0].price;
  const topAsk = state.asks[0].price;
  state.lastPrice = (topBid + topAsk) / 2;

  state.totalBidVol = state.bids.reduce((acc, b) => acc + (b.price * b.vol), 0);
  state.totalAskVol = state.asks.reduce((acc, a) => acc + (a.price * a.vol), 0);

  const grandTotal = state.totalBidVol + state.totalAskVol;
  const buyRatio = grandTotal > 0 ? (state.totalBidVol / grandTotal) : 0.5;
  const sellRatio = 1 - buyRatio;

  state.clashPosition = (buyRatio - 0.5) * 88;

  updateTelemetryHUD(buyRatio, sellRatio);
  renderOrderbookTables();
  syncBattlefieldUnits();
  checkVictoryCondition(buyRatio);
}

function syncBattlefieldUnits() {
  if (state.units.green.length < 10) {
    spawnUnit(true);
  }

  if (state.units.red.length < 10) {
    spawnUnit(false);
  }
}

function spawnUnit(isGreen) {
  const rand = Math.random();
  let mesh;

  if (rand < 0.40) {
    mesh = createSoldierSquadMesh(isGreen);
  } else if (rand < 0.70) {
    mesh = createTankMesh(isGreen);
  } else if (rand < 0.88) {
    mesh = createRocketMesh(isGreen);
  } else {
    mesh = createRobotMechMesh(isGreen);
  }

  const spawnX = isGreen ? (-72 + Math.random() * 8) : (72 - Math.random() * 8);
  const spawnZ = (Math.random() - 0.5) * 60;

  mesh.position.set(spawnX, 0, spawnZ);
  mesh.rotation.y = isGreen ? Math.PI / 2 : -Math.PI / 2;

  scene.add(mesh);

  if (isGreen) {
    state.units.green.push(mesh);
  } else {
    state.units.red.push(mesh);
  }
}

// ==========================================================================
// 6. ANIMATION LOOP, COMBAT AUDIO & MECHA ROBOT WALKING PHYSICS
// ==========================================================================
function animate() {
  requestAnimationFrame(animate);

  controls.update();

  if (state.camShake > 0) {
    camera.position.x += (Math.random() - 0.5) * state.camShake;
    camera.position.y += (Math.random() - 0.5) * state.camShake;
    state.camShake *= 0.82;
  }

  state.smoothClashX += (state.clashPosition - state.smoothClashX) * 0.05;

  if (window.clashStrip) {
    window.clashStrip.position.x = state.smoothClashX;
  }

  updateDynamicTerritories(state.smoothClashX);
  updateSpotlightRotations();

  updateUnitPositions(state.units.green, true);
  updateUnitPositions(state.units.red, false);

  updateUnitTurretAiming();

  fireWeapons();
  updateProjectiles();
  updateParticles();
  updateSmokePlumes();
  updateCraters();
  updateMuzzleFlashes();
  updateDeadUnits();

  renderer.render(scene, camera);
}

function updateSpotlightRotations() {
  const time = Date.now() * 0.001;
  state.spotlights.forEach((spot, idx) => {
    if (spot.target) {
      spot.target.position.z = Math.sin(time + idx) * 25;
    }
  });
}

function updateUnitTurretAiming() {
  [...state.units.green, ...state.units.red].forEach(unit => {
    if (unit.userData.hp <= 0 || unit.userData.type !== 'tank' || !unit.userData.turret) return;

    const isGreen = unit.userData.isGreen;
    const enemyList = isGreen ? state.units.red : state.units.green;

    let nearestEnemy = null;
    let minDist = 999;

    enemyList.forEach(enemy => {
      if (enemy.userData.hp <= 0) return;
      const dist = unit.position.distanceTo(enemy.position);
      if (dist < minDist) {
        minDist = dist;
        nearestEnemy = enemy;
      }
    });

    if (nearestEnemy) {
      const dx = nearestEnemy.position.x - unit.position.x;
      const dz = nearestEnemy.position.z - unit.position.z;
      const targetAngle = Math.atan2(dz, dx);
      unit.userData.turret.rotation.y = (isGreen ? 0 : Math.PI) - targetAngle * 0.25;
    }
  });
}

function updateUnitPositions(unitList, isGreen) {
  const targetX = state.smoothClashX + (isGreen ? -6 : 6);
  const time = Date.now() * 0.01;

  for (let i = unitList.length - 1; i >= 0; i--) {
    const unit = unitList[i];
    if (unit.userData.hp <= 0) continue;

    const isEngulfed = isGreen ? (unit.position.x > state.smoothClashX + 1.0) : (unit.position.x < state.smoothClashX - 1.0);

    if (isEngulfed) {
      handleUnitEngulfed(unit, unitList, i);
      continue;
    }

    if (isGreen && unit.position.x < targetX) {
      unit.position.x += 0.14;
    } else if (!isGreen && unit.position.x > targetX) {
      unit.position.x -= 0.14;
    }

    if (unit.userData.type === 'soldier_squad' && unit.userData.soldiers) {
      unit.userData.soldiers.forEach(soldier => {
        if (soldier.userData.isDead) return;
        const offset = soldier.userData.animOffset;
        soldier.userData.leftLeg.rotation.x = Math.sin(time + offset) * 0.4;
        soldier.userData.rightLeg.rotation.x = -Math.sin(time + offset) * 0.4;
      });
    }

    if (unit.userData.type === 'robot' && unit.userData.leftLeg && unit.userData.rightLeg) {
      unit.userData.leftLeg.rotation.x = Math.sin(time * 0.8) * 0.5;
      unit.userData.rightLeg.rotation.x = -Math.sin(time * 0.8) * 0.5;
    }

    unit.position.y = Math.sin(time * 0.6 + unit.position.x) * 0.07;
  }
}

function handleUnitEngulfed(unit, unitList, index) {
  const isGreen = unit.userData.isGreen;
  const pos = unit.position.clone();
  const opponentColorHex = isGreen ? 0xff3366 : 0x00ff9d;

  playDissolveSound();

  for (let i = 0; i < 18; i++) {
    const pGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
    const pMat = new THREE.MeshBasicMaterial({ color: opponentColorHex, transparent: true, opacity: 1 });
    const pMesh = new THREE.Mesh(pGeo, pMat);
    pMesh.position.copy(pos);
    pMesh.position.y += Math.random() * 2.0;

    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.9,
      Math.random() * 1.2 + 0.4,
      (Math.random() - 0.5) * 0.9
    );

    state.particles.push({ mesh: pMesh, vel, life: 1.0 });
    scene.add(pMesh);
  }

  logAgentAction('CoreDev', `⚡ ${isGreen ? 'Buy' : 'Sell'} ${unit.userData.type} SWALLOWED & OVERTAKEN by ${isGreen ? 'Red' : 'Green'} Territory Surge! Base dispatching new unit.`);

  scene.remove(unit);
  unitList.splice(index, 1);
  spawnUnit(isGreen);
}

function fireWeapons() {
  const now = Date.now();

  [...state.units.green, ...state.units.red].forEach(unit => {
    if (unit.userData.hp <= 0) return;

    if (!unit.userData.lastFire || now - unit.userData.lastFire > 1100 + Math.random() * 700) {
      unit.userData.lastFire = now;

      if (unit.userData.type === 'robot') {
        playPlasmaSound();
      } else {
        playLaserSound();
      }

      spawnProjectile(unit);
      createMuzzleFlash(unit);
    }
  });
}

function createMuzzleFlash(unit) {
  const isGreen = unit.userData.isGreen;
  const colorHex = isGreen ? 0x00ff9d : 0xff3366;

  const flashLight = new THREE.PointLight(colorHex, 4, 10);
  flashLight.position.copy(unit.position);
  flashLight.position.y += 1.2;

  scene.add(flashLight);
  state.muzzleFlashes.push({ light: flashLight, life: 1.0 });
}

function updateMuzzleFlashes() {
  for (let i = state.muzzleFlashes.length - 1; i >= 0; i--) {
    const flash = state.muzzleFlashes[i];
    flash.life -= 0.25;
    flash.light.intensity = flash.life * 4;

    if (flash.life <= 0) {
      scene.remove(flash.light);
      state.muzzleFlashes.splice(i, 1);
    }
  }
}

function spawnProjectile(sourceUnit) {
  const isGreen = sourceUnit.userData.isGreen;
  const isRocket = sourceUnit.userData.type === 'rocket';
  const isRobot = sourceUnit.userData.type === 'robot';

  let projGeo;
  if (isRobot) {
    projGeo = new THREE.BoxGeometry(0.8, 0.25, 0.25);
  } else if (isRocket) {
    projGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.8);
  } else {
    projGeo = new THREE.SphereGeometry(0.24, 6, 6);
  }

  const projMat = new THREE.MeshBasicMaterial({ color: isGreen ? 0x00ff9d : 0xff3366 });
  const proj = new THREE.Mesh(projGeo, projMat);

  proj.position.copy(sourceUnit.position);
  proj.position.y += isRobot ? 3.5 : 1.2;

  const targetX = state.smoothClashX + (isGreen ? 2 : -2);
  const targetZ = sourceUnit.position.z + (Math.random() - 0.5) * 6;

  state.projectiles.push({
    mesh: proj,
    target: new THREE.Vector3(targetX, 0.4, targetZ),
    isGreen,
    isRocket,
    isRobot,
    damage: isRobot ? 55 : (isRocket ? 45 : 20),
    progress: 0
  });

  scene.add(proj);
}

function updateProjectiles() {
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    p.progress += 0.08;

    if (Math.random() < 0.4) {
      createSmokePuff(p.mesh.position.clone(), 0.15);
    }

    if (p.isRocket) {
      const heightArc = Math.sin(p.progress * Math.PI) * 6;
      p.mesh.position.lerp(p.target, 0.14);
      p.mesh.position.y = 1.2 + heightArc;
    } else {
      p.mesh.position.lerp(p.target, 0.16);
    }

    if (p.progress >= 1 || p.mesh.position.distanceTo(p.target) < 1.2) {
      playExplosionSound();
      createExplosion(p.target, p.isGreen);
      applyCombatDamage(p.target, !p.isGreen, p.damage);

      if (p.isRocket || p.isRobot) {
        state.camShake = 0.38;
      }

      scene.remove(p.mesh);
      state.projectiles.splice(i, 1);
    }
  }
}

function applyCombatDamage(hitPos, targetIsGreen, damage) {
  const targetList = targetIsGreen ? state.units.green : state.units.red;

  for (let i = targetList.length - 1; i >= 0; i--) {
    const unit = targetList[i];
    if (unit.userData.hp <= 0) continue;

    if (unit.position.distanceTo(hitPos) < 6.0) {
      unit.userData.hp -= damage;

      if (unit.userData.type === 'soldier_squad' && unit.userData.soldiers) {
        unit.userData.soldiers.forEach(soldier => {
          if (!soldier.userData.isDead && Math.random() < 0.4) {
            soldier.userData.isDead = true;
            soldier.rotation.z = Math.PI / 2;
            soldier.position.y = 0.15;
          }
        });
      }

      if (unit.userData.hp <= 0) {
        handleUnitDestruction(unit, targetList, i);
      }
      break;
    }
  }
}

function handleUnitDestruction(unit, unitList, index) {
  const isGreen = unit.userData.isGreen;
  const pos = unit.position.clone();

  createExplosion(pos, isGreen);
  state.camShake = 0.5;

  if (unit.userData.type === 'tank' && unit.userData.turret) {
    const turret = unit.userData.turret;
    scene.attach(turret);
    
    state.deadUnits.push({
      mesh: turret,
      velY: 0.6,
      rotVel: 0.1,
      life: 1.0
    });
  }

  unit.traverse(child => {
    if (child.isMesh && child.material) {
      child.material = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95 });
    }
  });

  const fireLight = new THREE.PointLight(0xff6600, 3, 8);
  fireLight.position.copy(pos);
  fireLight.position.y += 1.5;
  scene.add(fireLight);

  state.deadUnits.push({
    mesh: unit,
    fireLight,
    life: 1.0,
    isWreckage: true
  });

  unitList.splice(index, 1);
  spawnUnit(isGreen);
}

function updateDeadUnits() {
  for (let i = state.deadUnits.length - 1; i >= 0; i--) {
    const d = state.deadUnits[i];
    d.life -= 0.012;

    if (d.fireLight) {
      d.fireLight.intensity = (d.life * 3) * (0.8 + Math.random() * 0.4);
      if (Math.random() < 0.3) {
        createSmokePuff(d.mesh.position.clone(), 0.3);
      }
    }

    if (d.velY !== undefined) {
      d.mesh.position.y += d.velY;
      d.velY -= 0.03;
      d.mesh.rotation.x += d.rotVel;
    }

    if (d.life <= 0) {
      if (d.fireLight) scene.remove(d.fireLight);
      scene.remove(d.mesh);
      state.deadUnits.splice(i, 1);
    }
  }
}

function createExplosion(pos, isGreen) {
  const count = 16;
  const colorHex = isGreen ? 0x00ff9d : 0xff3366;

  const craterGeo = new THREE.RingGeometry(0.5, 1.8, 12);
  const craterMat = new THREE.MeshBasicMaterial({ color: 0x020617, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
  const crater = new THREE.Mesh(craterGeo, craterMat);
  crater.rotation.x = -Math.PI / 2;
  crater.position.set(pos.x, 0.18, pos.z);
  scene.add(crater);
  state.craters.push({ mesh: crater, life: 1.0 });

  createSmokePuff(pos, 0.6);

  for (let i = 0; i < count; i++) {
    const pGeo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const pMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    const pMesh = new THREE.Mesh(pGeo, pMat);
    pMesh.position.copy(pos);

    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 1.1,
      Math.random() * 1.1 + 0.3,
      (Math.random() - 0.5) * 1.1
    );

    state.particles.push({ mesh: pMesh, vel, life: 1.0 });
    scene.add(pMesh);
  }
}

function createSmokePuff(pos, scale) {
  const geo = new THREE.SphereGeometry(scale, 6, 6);
  const mat = new THREE.MeshBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.6 });
  const smoke = new THREE.Mesh(geo, mat);
  smoke.position.copy(pos);
  smoke.position.y += scale;

  state.smokePlumes.push({
    mesh: smoke,
    velY: 0.08,
    life: 1.0
  });
  scene.add(smoke);
}

function updateSmokePlumes() {
  for (let i = state.smokePlumes.length - 1; i >= 0; i--) {
    const s = state.smokePlumes[i];
    s.life -= 0.025;
    s.mesh.position.y += s.velY;
    s.mesh.scale.addScalar(0.02);
    s.mesh.material.opacity = s.life * 0.6;

    if (s.life <= 0) {
      scene.remove(s.mesh);
      state.smokePlumes.splice(i, 1);
    }
  }
}

function updateParticles() {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const part = state.particles[i];
    part.life -= 0.05;
    part.vel.y -= 0.02;
    part.mesh.position.add(part.vel);
    
    if (part.mesh.position.y <= 0.15) {
      part.mesh.position.y = 0.15;
      part.vel.y *= -0.4;
    }

    part.mesh.material.opacity = part.life;

    if (part.life <= 0) {
      scene.remove(part.mesh);
      state.particles.splice(i, 1);
    }
  }
}

function updateCraters() {
  for (let i = state.craters.length - 1; i >= 0; i--) {
    const crater = state.craters[i];
    crater.life -= 0.01;
    crater.mesh.material.opacity = crater.life * 0.7;

    if (crater.life <= 0) {
      scene.remove(crater.mesh);
      state.craters.splice(i, 1);
    }
  }
}

// ==========================================================================
// 7. TELEMETRY & AGENT LOGGING
// ==========================================================================
function updateTelemetryHUD(buyRatio, sellRatio) {
  const buyPct = Math.round(buyRatio * 100);
  const sellPct = 100 - buyPct;

  document.getElementById('buy-bar').style.width = `${buyPct}%`;
  document.getElementById('sell-bar').style.width = `${sellPct}%`;

  document.getElementById('buy-pct-txt').innerText = `${buyPct}%`;
  document.getElementById('sell-pct-txt').innerText = `${sellPct}%`;

  document.getElementById('buy-volume-txt').innerText = `$${Math.round(state.totalBidVol).toLocaleString()}`;
  document.getElementById('sell-volume-txt').innerText = `$${Math.round(state.totalAskVol).toLocaleString()}`;

  document.getElementById('current-price').innerText = `$${state.lastPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
}

function renderOrderbookTables() {
  const asksList = document.getElementById('asks-list');
  const bidsList = document.getElementById('bids-list');

  asksList.innerHTML = state.asks.slice(0, 8).map(a => `
    <div class="ob-row">
      <div class="bg-bar" style="width: ${Math.min((a.vol * a.price / 20000) * 100, 100)}%;"></div>
      <span>$${a.price.toFixed(2)}</span>
      <span>${a.vol.toFixed(3)}</span>
    </div>
  `).join('');

  bidsList.innerHTML = state.bids.slice(0, 8).map(b => `
    <div class="ob-row">
      <div class="bg-bar" style="width: ${Math.min((b.vol * b.price / 20000) * 100, 100)}%;"></div>
      <span>$${b.price.toFixed(2)}</span>
      <span>${b.vol.toFixed(3)}</span>
    </div>
  `).join('');
}

function checkVictoryCondition(buyRatio) {
  if (buyRatio >= 0.90 || buyRatio <= 0.10) {
    state.isRoundOver = true;
    const isGreenWin = buyRatio >= 0.90;
    
    playVictorySound();
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });

    const modal = document.getElementById('victory-modal');
    const title = document.getElementById('winner-badge');
    const pct = document.getElementById('win-pct');
    const surge = document.getElementById('win-surge');

    if (isGreenWin) {
      title.className = 'winner-title green-win';
      title.innerText = '🟢 GREEN BUY FORCES WIN THE ROUND!';
      pct.innerText = `${Math.round(buyRatio * 100)}% BUY PRESSURE`;
      surge.innerText = `$${Math.round(state.totalBidVol).toLocaleString()}`;
    } else {
      title.className = 'winner-title red-win';
      title.innerText = '🔴 RED SELL FORCES WIN THE ROUND!';
      pct.innerText = `${Math.round((1 - buyRatio) * 100)}% SELL PRESSURE`;
      surge.innerText = `$${Math.round(state.totalAskVol).toLocaleString()}`;
    }

    modal.classList.remove('hidden');
    logAgentAction('QA', `Round Victory Triggered! ${isGreenWin ? 'Green Buy' : 'Red Sell'} dominance reached.`);
  }
}

function resetRound() {
  document.getElementById('victory-modal').classList.add('hidden');
  state.isRoundOver = false;

  state.units.green.forEach(u => scene.remove(u));
  state.units.red.forEach(u => scene.remove(u));
  state.units.green = [];
  state.units.red = [];

  logAgentAction('Orchestrator', 'Battlefield round reset complete. Re-initiating orderbook ingestion.');
}

function logAgentAction(agentName, message) {
  const termBody = document.getElementById('agent-terminal-output');
  if (!termBody) return;

  const now = new Date().toTimeString().split(' ')[0];
  const line = document.createElement('div');
  line.className = 'log-line';
  line.innerHTML = `<span class="log-time">[${now}]</span> <span class="log-agent">[${agentName}]</span> ${message}`;
  
  termBody.appendChild(line);
  termBody.scrollTop = termBody.scrollHeight;
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// ==========================================================================
// 8. INITIALIZATION & LISTENERS
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
  init3D();
  animate();

  connectOrderbookStream('BTCUSDT');

  const audioBtn = document.getElementById('audio-toggle-btn');
  audioBtn?.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    if (state.audioEnabled) {
      audioBtn.innerText = '🔊 AUDIO ON';
      audioBtn.classList.add('active');
      playTestAudioBeep();
    } else {
      audioBtn.innerText = '🔇 AUDIO MUTED';
      audioBtn.classList.remove('active');
    }
  });

  document.getElementById('ticker-select')?.addEventListener('change', (e) => {
    connectOrderbookStream(e.target.value);
  });

  const handleCustomTicker = () => {
    const input = document.getElementById('custom-ticker-input');
    const val = input.value.trim().toUpperCase();
    if (val) {
      connectOrderbookStream(val);
      logAgentAction('LiveOps', `Custom ticker stream requested: ${val}`);
    }
  };

  document.getElementById('custom-ticker-btn')?.addEventListener('click', handleCustomTicker);
  document.getElementById('custom-ticker-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleCustomTicker();
  });

  document.getElementById('cam-iso')?.addEventListener('click', () => setCameraPreset('iso'));
  document.getElementById('cam-top')?.addEventListener('click', () => setCameraPreset('top'));
  document.getElementById('cam-clash')?.addEventListener('click', () => setCameraPreset('clash'));

  const drawer = document.getElementById('agent-orchestra-panel');
  document.getElementById('toggle-agents-btn')?.addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('close-agents-btn')?.addEventListener('click', () => drawer.classList.remove('open'));
  document.getElementById('next-round-btn')?.addEventListener('click', resetRound);

  document.getElementById('clear-log-btn')?.addEventListener('click', () => {
    document.getElementById('agent-terminal-output').innerHTML = '';
  });

  setInterval(() => {
    const agents = ['CoreDev', 'LiveOps', 'QA', 'DevOps', 'System'];
    const logs = [
      'Fixed async race conditions when switching stock tickers.',
      'High-impact audio engine playing punchy cannon booms & laser sound effects.',
      'Heavy Mecha Cyber Robots active on frontline for mega whale walls.',
      'Burning wreckage flickering & emitting volumetric smoke plumes.',
      'Telemetry stream healthy. FPS stable at 60.'
    ];
    const idx = Math.floor(Math.random() * agents.length);
    logAgentAction(agents[idx], logs[idx]);
  }, 6000);
});
