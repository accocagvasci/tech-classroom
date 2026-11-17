// 3D look of the Grand Prix circuit. The track, lines and pads come straight from
// grandprix.js, so what you see is exactly what is checked.
import * as THREE from 'three';
import { textTexture, paint, makeCar, makeTree, signPost } from './town3d.js?v=4636962f';

const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
const place = (obj, x, y, h = 0) => { obj.position.set(x, h, -y); return obj; };

// Right-hand normal of a polyline at point i (x east, y north)
function normalAt(pts, i, closed) {
  const n = pts.length;
  const a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  return { x: dy / len, y: -dx / len };
}

// A flat strip between two offsets from a centre line (− = left, + = right)
function strip(pts, from, to, h, { closed = false, colorAt = null } = {}) {
  const pos = [], col = [];
  const n = pts.length;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const j = (i + 1) % n;
    const ni = normalAt(pts, i, closed), nj = normalAt(pts, j, closed);
    const v = (p, nn, off) => [p.x + nn.x * off, h, -(p.y + nn.y * off)];
    const a = v(pts[i], ni, from), b = v(pts[i], ni, to), c = v(pts[j], nj, to), d = v(pts[j], nj, from);
    pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    if (colorAt) { const cc = colorAt(i); for (let k = 0; k < 6; k++) col.push(cc.r, cc.g, cc.b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (colorAt) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function mesh(geo, mat, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = receive;
  return m;
}

export function buildGrandPrix(view) {
  const { scene, world } = view;
  const H = world.trackHalf, P = world.pitHalf;
  const C = world.centre.slice(0, -1);         // closed loop: the last point is the first again

  // Grass
  const grass = mesh(new THREE.PlaneGeometry(world.width + 900, world.height + 900), std('#7fb86a'));
  grass.rotation.x = -Math.PI / 2;
  scene.add(place(grass, world.center.x, world.center.y, 0));

  const asphalt = std('#474e52', { roughness: 0.95, side: THREE.DoubleSide });
  const white = new THREE.MeshBasicMaterial({ color: '#f4f4f0', side: THREE.DoubleSide });

  // Track, run-off, kerbs and edge lines
  scene.add(mesh(strip(C, -H - 14, H + 14, 0.2, { closed: true }), std('#b9b39f', { side: THREE.DoubleSide })));   // gravel run-off
  scene.add(mesh(strip(C, -H, H, 0.5, { closed: true }), asphalt));
  // Red and white kerbs on the corners (where the heading changes)
  const red = new THREE.Color('#d9443a'), wht = new THREE.Color('#f4f4f0'), none = new THREE.Color('#b9b39f');
  const bending = i => Math.abs(C[(i + 1) % C.length].h - C[i].h) > 1e-4;
  const kerbCol = i => (bending(i) ? (Math.floor(C[i].s / 10) % 2 ? red : wht) : none);
  const vc = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide });
  scene.add(mesh(strip(C, -H - 9, -H - 1, 0.55, { closed: true, colorAt: kerbCol }), vc));
  scene.add(mesh(strip(C, H + 1, H + 9, 0.55, { closed: true, colorAt: kerbCol }), vc));
  scene.add(mesh(strip(C, -H - 1, -H + 1, 0.7, { closed: true }), white));
  scene.add(mesh(strip(C, H - 1, H + 1, 0.7, { closed: true }), white));

  // Pit entry and pit lane
  const dense = (a, b) => {
    const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 5);
    return Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n }));
  };
  const entry = dense(...world.pitEntry), lane = dense(...world.pitLane);
  for (const pts of [entry, lane]) {
    scene.add(mesh(strip(pts, -P, P, 0.45), asphalt));
    scene.add(mesh(strip(pts, P - 1, P + 1, 0.65), white));
  }
  scene.add(mesh(strip(lane, -P - 1, -P + 1, 0.65), white));
  const pitTex = textTexture('', { w: 1024, h: 128, bg: '#e8c22a' });
  {
    const c = pitTex.image.getContext('2d');
    c.fillStyle = '#5a4500';
    c.font = 'bold 70px system-ui';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('PIT LANE 30%', 330, 66);       // left half: the blue box covers the right side
    pitTex.needsUpdate = true;
  }
  paint(scene, world.pads.pit, '#e8c22a', 0.8, pitTex);
  paint(scene, world.pads.box, '#3b63c9', 0.9,
    textTexture('BOX', { w: 256, h: 128, bg: '#3b63c9', fg: '#ffffff', font: 'bold 90px system-ui' }));
  // Pit wall and garages
  const w = world.walls[0];
  const pitWall = new THREE.Mesh(new THREE.BoxGeometry(w.maxX - w.minX, 22, w.maxY - w.minY), std('#c9ccc6'));
  pitWall.castShadow = true;
  scene.add(place(pitWall, (w.minX + w.maxX) / 2, (w.minY + w.maxY) / 2, 11));
  const garages = new THREE.Group();
  const garage = new THREE.Mesh(new THREE.BoxGeometry(360, 40, 50), std('#e9ecef'));
  garage.position.y = 20;
  garages.add(garage);
  for (let i = 0; i < 6; i++) {
    const door = new THREE.Mesh(new THREE.PlaneGeometry(46, 28), std(['#2f6fd1', '#d92d20', '#087c79', '#e5a14b', '#5b5f97', '#3c6e4f'][i]));
    door.position.set(-150 + i * 60, 14, 25.2);
    garages.add(door);
  }
  const roofSign = new THREE.Mesh(new THREE.PlaneGeometry(200, 22),
    new THREE.MeshBasicMaterial({ map: textTexture('ROBOT LAB GRAND PRIX', { w: 1024, h: 112, bg: '#1d2b31', fg: '#ffffff', font: 'bold 64px system-ui' }) }));
  roofSign.position.set(0, 52, 25.5);
  garages.add(roofSign);
  garages.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  scene.add(place(garages, 90, -470));

  // Start / finish: chequered line and the grid box
  const cheq = textTexture('', { w: 64, h: 512, bg: '#ffffff' });
  {
    const c = cheq.image.getContext('2d');
    for (let r = 0; r < 32; r++) for (let k = 0; k < 4; k++) if ((r + k) % 2) { c.fillStyle = '#111'; c.fillRect(k * 16, r * 16, 16, 16); }
    cheq.needsUpdate = true;
  }
  paint(scene, { minX: world.finishX - 3, maxX: world.finishX + 3, minY: -300 - H, maxY: -300 + H }, '#ffffff', 0.9, cheq);
  view.gridPad = paint(scene, world.pads.grid, '#d9443a', 0.9);
  const gridMark = new THREE.Mesh(new THREE.PlaneGeometry(36, 52), new THREE.MeshBasicMaterial({ color: '#f4f4f0', wireframe: true }));
  gridMark.rotation.x = -Math.PI / 2;
  scene.add(place(gridMark, world.start.x, world.start.y, 0.85));

  // Start gantry over the track, with five red lights
  const gantry = new THREE.Group();
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(4, 70, 4), std('#3a4146'));
    post.position.set(0, 35, side * (H + 14));
    gantry.add(post);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(6, 14, 2 * H + 34), std('#20272b'));
  beam.position.y = 66;
  gantry.add(beam);
  view.startLights = [];
  for (let i = 0; i < 5; i++) {
    const lamp = new THREE.Mesh(new THREE.CircleGeometry(4, 20), new THREE.MeshStandardMaterial({ color: '#2b2f31', emissive: '#000000' }));
    lamp.rotation.y = -Math.PI / 2;
    lamp.position.set(-3.2, 66, -28 + i * 14);
    gantry.add(lamp);
    view.startLights.push(lamp);
  }
  gantry.traverse(m => { if (m.isMesh) m.castShadow = true; });
  scene.add(place(gantry, world.finishX + 6, -300));

  // Grandstands with a crowd
  const stand = (x, y, len, rotY) => {
    const g = new THREE.Group();
    for (let row = 0; row < 4; row++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(len, 8 + row * 8, 12), std('#9aa3a8'));
      step.position.set(0, (8 + row * 8) / 2, -row * 12);
      g.add(step);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 6, 2, 56), std('#1f6fd1'));
    roof.position.set(0, 56, -18);
    g.add(roof);
    const crowd = new THREE.InstancedMesh(new THREE.BoxGeometry(5, 7, 4), new THREE.MeshStandardMaterial({ roughness: 0.8 }), Math.floor(len / 7) * 4);
    const m4 = new THREE.Matrix4(), colours = ['#e5a14b', '#d92d20', '#2f6fd1', '#f4f4f0', '#087c79', '#ffd21f', '#7c4dbb'];
    let k = 0;
    for (let row = 0; row < 4; row++) for (let i = 0; i < Math.floor(len / 7); i++) {
      m4.makeTranslation(-len / 2 + 4 + i * 7, 8 + row * 8 + 3.5, -row * 12);
      crowd.setMatrixAt(k, m4);
      crowd.setColorAt(k, new THREE.Color(colours[(i * 3 + row * 5 + (i * i) % 7) % colours.length]));
      k++;
    }
    g.add(crowd);
    g.traverse(m => { if (m.isMesh) m.castShadow = true; });
    g.rotation.y = rotY;
    scene.add(place(g, x, y));
  };
  stand(-80, -200, 260, Math.PI);                 // infield, facing the main straight
  stand(470, -120, 200, Math.PI / 2);             // outside Turn 1
  stand(-200, 200, 260, 0);                       // behind the chicane

  // Signs
  signPost(scene, -150 + 30, -300 - H - 18, 0,
    textTexture(['PIT', '↘'], { w: 256, h: 300, bg: '#ffd21f', fg: '#1d1d1d', font: 'bold 80px system-ui', border: '#1d1d1d' }), { w: 18, h: 22 });
  signPost(scene, world.finishX, -300 + H + 22, 0,
    textTexture(['FINISH'], { w: 256, h: 128, bg: '#111', fg: '#fff', font: 'bold 60px system-ui' }), { w: 26, h: 13, height: 30 });

  // Trees outside the circuit
  const trees = [[-640, -380], [-660, -150], [-640, 80], [-520, 230], [-350, 260], [-60, 260], [120, 240], [300, 220],
    [500, 140], [520, -40], [520, -260], [420, -470], [-300, -500], [-480, -480], [-620, -520], [-150, -520], [80, 120], [-40, -150]];
  for (const [x, y] of trees) scene.add(place(makeTree(0.9 + ((x * 7 + y) % 5 + 5) % 5 / 10), x, y));

  // Numbered step markers
  const markerAt = [[-405, -250], [395, -200], [130, 40], [-60, -40], [-560, -200], [-300, -360], [130, -350]];
  world.steps.forEach((s, i) => {
    const tex = textTexture(String(i + 1), { w: 128, h: 128, bg: null, fg: '#ffffff', font: 'bold 80px system-ui' });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(9, 28), new THREE.MeshBasicMaterial({ color: '#087c79' }));
    const label = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    label.position.z = 0.1;
    const marker = new THREE.Group();
    marker.add(disc, label);
    marker.rotation.x = -Math.PI / 2;
    scene.add(place(marker, ...markerAt[i], 1));
  });

  // The rival: a see-through red car that drives the gold-medal pace
  const rival = makeCar('#d92d20');
  rival.scale.set(0.75, 0.75, 0.75);
  rival.traverse(m => {
    if (!m.isMesh) return;
    m.material = m.material.clone();
    Object.assign(m.material, { transparent: true, opacity: 0.45, depthWrite: false });
    m.castShadow = false;
  });
  scene.add(rival);
  view.rival = rival;
}

export function updateGrandPrix(view, sim) {
  const day = sim.dyn;
  if (!day) return;
  const on = day.lightsOn();
  view.startLights.forEach((lamp, i) => {
    const lit = i < on;
    lamp.material.color.set(lit ? '#ff3b30' : '#2b2f31');
    lamp.material.emissive.set(lit ? '#ff1a0a' : '#000000');
  });
  view.gridPad.material.color.set(day.out() ? '#3fae49' : '#d9443a');

  const r = day.rival();
  const p = view.world.rivalAt(r.s);
  // Drives just left of the centre line so it doesn't sit on top of your robot
  const off = 24;
  view.rival.visible = day.out() && !(r.done && r.s > 260);
  view.rival.position.set(p.x - Math.cos(p.h) * off, 0, -(p.y + Math.sin(p.h) * off));
  view.rival.rotation.y = -p.h;
}
