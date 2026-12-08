import * as THREE from 'three';

const container = document.getElementById('scene-container');
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const narrationText = document.getElementById('narration-text');
const fadeOverlay = document.getElementById('fade-overlay');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x5d4c66);
scene.fog = new THREE.FogExp2(0x6b5668, 0.018);

const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Lighting: low evening sun on the left (-X) + ambient fill
const hemiLight = new THREE.HemisphereLight(0xffcfa0, 0x2c293d, 0.75);
scene.add(hemiLight);

const eveningSun = new THREE.DirectionalLight(0xff9b54, 2.4);
eveningSun.position.set(-28, 9, 6);
eveningSun.castShadow = true;
eveningSun.shadow.mapSize.set(1024, 1024);
scene.add(eveningSun);

// Optional audio hookup (place files in ./assets/audio/)
const bgMusic = new Audio('./assets/audio/dreamy-ambience.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.45;

// --- EXTERIOR GROUP ---
const exteriorGroup = new THREE.Group();
scene.add(exteriorGroup);

// Ground & street
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(140, 140),
  new THREE.MeshStandardMaterial({ color: 0x364733, roughness: 0.95 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
exteriorGroup.add(ground);

const road = new THREE.Mesh(
  new THREE.PlaneGeometry(140, 8),
  new THREE.MeshStandardMaterial({ color: 0x26282e, roughness: 0.9 })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.02, 14);
road.receiveShadow = true;
exteriorGroup.add(road);

// Driveway & walkway
const driveway = new THREE.Mesh(
  new THREE.BoxGeometry(5.2, 0.06, 12),
  new THREE.MeshStandardMaterial({ color: 0x6e6d6b, roughness: 0.9 })
);
driveway.position.set(0, 0.03, 4);
driveway.receiveShadow = true;
exteriorGroup.add(driveway);

const walkway = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 0.06, 8.5),
  new THREE.MeshStandardMaterial({ color: 0x85827c, roughness: 0.88 })
);
walkway.position.set(3.2, 0.03, 2.5);
walkway.receiveShadow = true;
exteriorGroup.add(walkway);

// House & garage facade
const house = new THREE.Mesh(
  new THREE.BoxGeometry(14, 5.5, 8),
  new THREE.MeshStandardMaterial({ color: 0xd8cfc2, roughness: 0.85 })
);
house.position.set(1.5, 2.75, -5.5);
house.castShadow = true;
house.receiveShadow = true;
exteriorGroup.add(house);

const garageDoor = new THREE.Mesh(
  new THREE.BoxGeometry(4.4, 2.7, 0.25),
  new THREE.MeshStandardMaterial({ color: 0xebe6de, roughness: 0.65 })
);
garageDoor.position.set(0, 1.35, -1.4);
exteriorGroup.add(garageDoor);

// Front door
const frontDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.2, 2.4, 0.2),
  new THREE.MeshStandardMaterial({ color: 0x4b382a, roughness: 0.7 })
);
frontDoor.position.set(3.2, 1.2, -1.4);
exteriorGroup.add(frontDoor);

// Neighboring house on the left partially blocking evening sun
const neighborHouse = new THREE.Mesh(
  new THREE.BoxGeometry(10, 6.5, 10),
  new THREE.MeshStandardMaterial({ color: 0x6c6570, roughness: 0.9 })
);
neighborHouse.position.set(-16, 3.25, -4);
exteriorGroup.add(neighborHouse);

// White picket fence around yard
const fenceMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ed, roughness: 0.7 });
for (let x = -6; x <= 9; x += 0.9) {
  const picketFront = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.08), fenceMat);
  picketFront.position.set(x, 0.55, 8.5);
  exteriorGroup.add(picketFront);

  const picketBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.08), fenceMat);
  picketBack.position.set(x, 0.55, -1.2);
  exteriorGroup.add(picketBack);
}

// Player car & hinged driver door
const carGroup = new THREE.Group();
carGroup.position.set(0, 0, 5.2);
exteriorGroup.add(carGroup);

const carBody = new THREE.Mesh(
  new THREE.BoxGeometry(2.1, 1.0, 4.3),
  new THREE.MeshStandardMaterial({ color: 0x37475a, metalness: 0.4, roughness: 0.4 })
);
carBody.position.set(0, 0.85, 0);
carBody.castShadow = true;
carGroup.add(carBody);

// Simple dashboard inside view
const dash = new THREE.Mesh(
  new THREE.BoxGeometry(1.75, 0.38, 0.65),
  new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.8 })
);
dash.position.set(0, 1.05, -0.75);
carGroup.add(dash);

// Driver door pivot on left (-X)
const doorPivot = new THREE.Group();
doorPivot.position.set(-1.05, 0.85, 0.5);
carGroup.add(doorPivot);

const driverDoor = new THREE.Mesh(
  new THREE.BoxGeometry(0.12, 0.85, 1.5),
  new THREE.MeshStandardMaterial({ color: 0x37475a, metalness: 0.4, roughness: 0.4 })
);
driverDoor.position.set(0, 0, -0.75);
doorPivot.add(driverDoor);

// Passing car on street
const passingCar = new THREE.Mesh(
  new THREE.BoxGeometry(2.0, 1.1, 4.0),
  new THREE.MeshStandardMaterial({ color: 0x8f4b43, roughness: 0.5 })
);
passingCar.position.set(-35, 0.55, 14);
exteriorGroup.add(passingCar);

// Yard sprinkler droplets
const dropletCount = 120;
const dropletGeo = new THREE.BufferGeometry();
const dropletPositions = new Float32Array(dropletCount * 3);
for (let i = 0; i < dropletCount; i++) {
  dropletPositions[i * 3] = 5.5 + (Math.random() - 0.5) * 3;
  dropletPositions[i * 3 + 1] = Math.random() * 1.8;
  dropletPositions[i * 3 + 2] = 4.5 + (Math.random() - 0.5) * 3;
}
dropletGeo.setAttribute('position', new THREE.BufferAttribute(dropletPositions, 3));
const droplets = new THREE.Points(
  dropletGeo,
  new THREE.PointsMaterial({ color: 0xdbeeff, size: 0.08, transparent: true, opacity: 0.75 })
);
exteriorGroup.add(droplets);

// --- INTERIOR GROUP (neat, orderly modern home) ---
const interiorGroup = new THREE.Group();
interiorGroup.position.set(0, 0, -18);
interiorGroup.visible = false;
scene.add(interiorGroup);

const roomFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 12),
  new THREE.MeshStandardMaterial({ color: 0x9c7a54, roughness: 0.7 })
);
roomFloor.rotation.x = -Math.PI / 2;
interiorGroup.add(roomFloor);

const roomWalls = new THREE.Mesh(
  new THREE.BoxGeometry(12, 4.2, 12),
  new THREE.MeshStandardMaterial({ color: 0xeae5dc, roughness: 0.85, side: THREE.BackSide })
);
roomWalls.position.set(0, 2.1, 0);
interiorGroup.add(roomWalls);

const sofa = new THREE.Mesh(
  new THREE.BoxGeometry(3.2, 0.85, 1.1),
  new THREE.MeshStandardMaterial({ color: 0x4f5859, roughness: 0.85 })
);
sofa.position.set(0, 0.425, -2.5);
interiorGroup.add(sofa);

const coffeeTable = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 0.42, 0.9),
  new THREE.MeshStandardMaterial({ color: 0x6d5036, roughness: 0.65 })
);
coffeeTable.position.set(0, 0.21, -1.0);
interiorGroup.add(coffeeTable);

const warmLampLight = new THREE.PointLight(0xffb86c, 2.2, 14);
warmLampLight.position.set(2.2, 2.2, -1.8);
interiorGroup.add(warmLampLight);

// Narration beats (seconds)
const captions = [
  { start: 0.5, end: 4.0, text: 'Pulling into the driveway as the evening fades.' },
  { start: 4.5, end: 8.5, text: 'Stepping out into the quiet air of the neighborhood.' },
  { start: 9.0, end: 13.5, text: 'The last light slips behind the roof while the sprinkler hums.' },
  { start: 14.0, end: 18.0, text: 'Walking up the path toward the front door.' },
  { start: 18.5, end: 22.5, text: 'Inside, everything is calm, warm, and in its place.' }
];

function updateNarration(elapsed) {
  const active = captions.find((c) => elapsed >= c.start && elapsed <= c.end);
  if (active) {
    if (narrationText.textContent !== active.text) {
      narrationText.textContent = active.text;
    }
    narrationText.classList.add('visible');
  } else {
    narrationText.classList.remove('visible');
  }
}

let started = false;
let elapsed = 0;
let lastTime = performance.now();
let enteredInterior = false;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (!started) {
    camera.position.set(0, 1.32, 5.2);
    camera.lookAt(0, 1.25, 0);
    renderer.render(scene, camera);
    return;
  }

  elapsed += dt;
  updateNarration(elapsed);

  // Passing car moves left-to-right down the street
  passingCar.position.x = -35 + ((elapsed * 9) % 75);

  // Sprinkler gentle arc motion
  const posAttr = dropletGeo.attributes.position;
  for (let i = 0; i < dropletCount; i++) {
    let y = posAttr.getY(i) - dt * 1.4;
    let x = posAttr.getX(i) + Math.sin(elapsed * 2 + i) * dt * 0.4;
    if (y < 0.05) {
      y = 1.5;
      x = 5.5 + ((i % 15) - 7) * 0.12;
    }
    posAttr.setXY(i, x, y);
  }
  posAttr.needsUpdate = true;

  // Camera sequence beats
  if (elapsed < 2.5) {
    // Sitting in car facing garage
    camera.position.set(0, 1.32, 5.2);
    camera.lookAt(0, 1.25, -1.4);
  } else if (elapsed < 4.5) {
    // Look left toward driver door
    const t = (elapsed - 2.5) / 2.0;
    camera.position.set(0, 1.32, 5.2);
    camera.lookAt(-t * 3.5, 1.25, 5.2 - t * 2.0);
  } else if (elapsed < 8.5) {
    // Step outside car and swing door closed
    const t = Math.min((elapsed - 4.5) / 2.5, 1);
    camera.position.set(-1.6, 1.65, 5.5);
    camera.lookAt(-2.5, 1.45, 3.0);
    doorPivot.rotation.y = t < 0.5 ? -t * 1.4 : -(1.4 - (t - 0.5) * 2.8);
  } else if (elapsed < 13.5) {
    // Look around yard, left evening sun, street, and sprinkler
    const pan = Math.sin((elapsed - 8.5) * 0.65) * 3.5;
    camera.position.set(0.8, 1.68, 6.2);
    camera.lookAt(pan, 1.55, 8.0);
  } else if (elapsed < 18.2) {
    // Walk along walkway to front door with subtle bob
    const t = (elapsed - 13.5) / 4.7;
    const bob = Math.sin(elapsed * 9) * 0.04;
    camera.position.set(3.2, 1.68 + bob, 6.5 - t * 6.8);
    camera.lookAt(3.2, 1.55, -2.5);
    if (t > 0.78) {
      frontDoor.rotation.y = -((t - 0.78) / 0.22) * 1.1;
    }
  } else if (!enteredInterior) {
    // Fade and transition into modern home interior
    enteredInterior = true;
    fadeOverlay.style.opacity = '1';
    setTimeout(() => {
      exteriorGroup.visible = false;
      interiorGroup.visible = true;
      camera.position.set(0, 1.68, 3.2);
      camera.lookAt(0, 1.45, -2.0);
      fadeOverlay.style.opacity = '0';
    }, 900);
  } else {
    // Gentle look around the neat modern interior
    const sway = Math.sin((elapsed - 18.5) * 0.4) * 1.2;
    camera.position.set(sway, 1.68, 3.2 - Math.min((elapsed - 18.5) * 0.12, 1.4));
    camera.lookAt(0, 1.4, -2.2);
  }

  renderer.render(scene, camera);
}

startBtn.addEventListener('click', () => {
  started = true;
  lastTime = performance.now();
  startScreen.style.display = 'none';
  bgMusic.play().catch(() => {
    // Audio file not yet added or blocked until file exists
  });
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

requestAnimationFrame(animate);
