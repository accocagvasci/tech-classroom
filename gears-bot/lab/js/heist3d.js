// 3D look of the museum. Walls, lasers, plates, guard and case come from heist.js,
// so what you see is exactly what is checked.
import * as THREE from 'three';
import { textTexture, paint, makeCar } from './town3d.js?v=4636962f';

const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra });
const place = (obj, x, y, h = 0) => { obj.position.set(x, h, -y); return obj; };

function floor(scene, r, color, h = 0.2) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r.maxX - r.minX, r.maxY - r.minY), std(color, { roughness: 0.35, metalness: 0.05 }));
  m.rotation.x = -Math.PI / 2;
  m.receiveShadow = true;
  scene.add(place(m, (r.minX + r.maxX) / 2, (r.minY + r.maxY) / 2, h));
  return m;
}

// Faint 40 cm tile grid so students can count tiles
function tileGrid(scene, r, h = 0.35) {
  const pts = [];
  for (let x = Math.ceil(r.minX / 40) * 40; x <= r.maxX; x += 40) pts.push(x, h, -r.minY, x, h, -r.maxY);
  for (let y = Math.ceil(r.minY / 40) * 40; y <= r.maxY; y += 40) pts.push(r.minX, h, -y, r.maxX, h, -y);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#c8c1b2' })));
}

export function buildHeist(view) {
  const { scene, world } = view;
  scene.background = new THREE.Color('#1d2731');
  const R = world.rooms;

  // Ground outside, then the floors of each room
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(world.width + 500, world.height + 500), std('#2c3843'));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(place(ground, world.center.x, world.center.y, -0.1));
  floor(scene, R.dock, '#c9cdc9');
  floor(scene, R.corridor, '#ece6da');
  floor(scene, R.hall, '#e9e2d3');
  floor(scene, R.vault, '#dde5ea');
  floor(scene, R.escape, '#ece6da');
  for (const r of [R.dock, R.corridor, R.hall, R.vault, R.escape]) tileGrid(scene, r);
  // Loading-dock markings and the getaway van outside
  paint(scene, world.startPad, '#c9cdc9', 0.3,
    textTexture(['START'], { w: 256, h: 256, bg: '#c9cdc9', fg: '#4d5a63', font: 'bold 64px system-ui', border: '#e5a14b' }));
  const van = makeCar('#f4f4f0');
  van.scale.set(1.3, 1.3, 1.6);
  van.rotation.y = Math.PI / 2;
  scene.add(place(van, 290, 40));

  // Pressure plates
  for (const p of world.plates) {
    const tile = new THREE.Mesh(new THREE.BoxGeometry(38, 1.2, 38),
      p.trap ? std('#d9443a', { emissive: '#4a0d08', roughness: 0.5 }) : std('#f7f4ee', { roughness: 0.3 }));
    tile.receiveShadow = true;
    scene.add(place(tile, (p.minX + p.maxX) / 2, (p.minY + p.maxY) / 2, 0.6));
  }
  floor(scene, R.plates, '#8b8578', 0.1);       // grout between the tiles

  // Walls, with a gold trim along the top
  const wallMat = std('#3d4f5c', { roughness: 0.7 });
  const trim = std('#c9a227', { roughness: 0.4, metalness: 0.6 });
  const H = world.wallHeight;
  for (const w of world.walls) {
    const sx = w.maxX - w.minX, sy = w.maxY - w.minY;
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, H, sy), wallMat);
    m.castShadow = m.receiveShadow = true;
    scene.add(place(m, (w.minX + w.maxX) / 2, (w.minY + w.maxY) / 2, H / 2));
    const t = new THREE.Mesh(new THREE.BoxGeometry(sx + 0.4, 1.4, sy + 0.4), trim);
    scene.add(place(t, (w.minX + w.maxX) / 2, (w.minY + w.maxY) / 2, H + 0.7));
  }

  // Paintings in the hallway (north wall, facing south) and in the gallery
  const art = [['#e5a14b', '#2f6fd1'], ['#087c79', '#ffd21f'], ['#7c4dbb', '#f4f4f0'], ['#d9443a', '#1d2b31'], ['#3c6e4f', '#e5a14b']];
  const painting = (x, y, rotY, [a, b], i) => {
    const tex = textTexture('', { w: 128, h: 96, bg: a });
    const c = tex.image.getContext('2d');
    c.fillStyle = b;
    if (i % 2) { c.beginPath(); c.arc(64, 48, 28, 0, Math.PI * 2); c.fill(); } else { c.fillRect(20, 30, 88, 36); }
    tex.needsUpdate = true;
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(26, 20, 1), trim);
    const canvas = new THREE.Mesh(new THREE.PlaneGeometry(22, 16), new THREE.MeshStandardMaterial({ map: tex }));
    canvas.position.z = 0.6;
    g.add(frame, canvas);
    g.rotation.y = rotY;
    scene.add(place(g, x, y, 17));
  };
  [40, 260, 320, 380, 440].forEach((x, i) => painting(x, 437, 0, art[i], i));
  [300, 360, 420].forEach((x, i) => painting(x, 363, Math.PI, art[(i + 2) % 5], i + 1));
  painting(3, 300, Math.PI / 2, art[3], 2);
  painting(237, 260, -Math.PI / 2, art[1], 1);

  // Laser gate: two posts, three beams, and the floor pad that shows their state
  const postMat = std('#20272b');
  for (const x of [68, 132]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(4, 22, 4), postMat);
    post.castShadow = true;
    scene.add(place(post, x, world.laserY, 11));
  }
  view.beams = [5, 11, 17].map(h => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(60, 0.8, 0.8), new THREE.MeshBasicMaterial({ color: '#ff2a1a', transparent: true, opacity: 0.9 }));
    scene.add(place(beam, 100, world.laserY, h));
    return beam;
  });
  view.laserPad = paint(scene, world.laserPad, '#d9443a', 0.4);

  // Guard robot and what it can see
  const guard = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(11, 12, 22, 24), std('#2f4f6f', { roughness: 0.5 }));
  body.position.y = 11;
  const head = new THREE.Mesh(new THREE.SphereGeometry(9, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), std('#dfe8ee', { roughness: 0.3 }));
  head.position.y = 22;
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 3), new THREE.MeshStandardMaterial({ color: '#ffe680', emissive: '#ffcc33' }));
  lamp.position.set(0, 25, -8);             // faces −z = the way it walks
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshBasicMaterial({ map: textTexture('SECURITY', { w: 256, h: 128, bg: '#ffd21f', fg: '#1d1d1d', font: 'bold 44px system-ui' }) }));
  badge.position.set(0, 14, -12.1);
  badge.rotation.y = Math.PI;
  guard.add(body, head, lamp, badge);
  guard.traverse(m => { if (m.isMesh) m.castShadow = true; });
  scene.add(guard);
  view.guard = guard;
  view.guardView = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0.35, depthWrite: false }));
  view.guardView.rotation.x = -Math.PI / 2;
  scene.add(view.guardView);

  // Vault: pedestal, glass case and the diamond
  view.pedestal = new THREE.Group();
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(40, 14, 40), std('#f1ede4'));
  plinth.position.y = 7;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(36, 18, 36), new THREE.MeshStandardMaterial({ color: '#cfefff', transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false }));
  glass.position.y = 23;
  view.pedestal.add(plinth, glass);
  view.pedestal.traverse(m => { if (m.isMesh) m.castShadow = true; });
  scene.add(view.pedestal);
  view.diamond = new THREE.Mesh(new THREE.OctahedronGeometry(6, 0), new THREE.MeshStandardMaterial({ color: '#7fe3ff', emissive: '#1b6f8a', roughness: 0.05, metalness: 0.3, flatShading: true }));
  view.diamond.scale.y = 1.3;
  view.diamond.castShadow = true;
  scene.add(view.diamond);
  const vaultSign = new THREE.Mesh(new THREE.PlaneGeometry(70, 12),
    new THREE.MeshBasicMaterial({ map: textTexture('THE GEARS DIAMOND', { w: 1024, h: 160, bg: '#1d2b31', fg: '#c9a227', font: 'bold 80px system-ui' }) }));
  scene.add(place(vaultSign, 200, 577.5, 20));
  // Lockdown lamp (flashes after the diamond is lifted)
  view.alarm = new THREE.Mesh(new THREE.SphereGeometry(4, 16, 10), new THREE.MeshStandardMaterial({ color: '#552222', emissive: '#000000' }));
  scene.add(place(view.alarm, 318, 560, 34));

  // Exit
  paint(scene, world.exitPad, '#3fae49', 0.4,
    textTexture('EXIT', { w: 256, h: 256, bg: '#3fae49', fg: '#ffffff', font: 'bold 80px system-ui' }));
  const exitSign = new THREE.Mesh(new THREE.PlaneGeometry(24, 10),
    new THREE.MeshBasicMaterial({ map: textTexture('EXIT →', { w: 256, h: 112, bg: '#1f9d55', fg: '#ffffff', font: 'bold 64px system-ui' }) }));
  exitSign.rotation.y = -Math.PI / 2;
  scene.add(place(exitSign, 322.5, 595 - 85, 26));

  // Numbered step markers
  const markerAt = [[150, 140], [215, 220], [230, 425], [110, 520], [400, 520]];
  world.steps.forEach((s, i) => {
    const tex = textTexture(String(i + 1), { w: 128, h: 128, bg: null, fg: '#ffffff', font: 'bold 80px system-ui' });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(7, 28), new THREE.MeshBasicMaterial({ color: '#087c79' }));
    const label = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    label.position.z = 0.1;
    const marker = new THREE.Group();
    marker.add(disc, label);
    marker.rotation.x = -Math.PI / 2;
    scene.add(place(marker, ...markerAt[i], 1));
  });
}

export function updateHeist(view, sim) {
  const night = sim.dyn;
  if (!night) return;
  const on = night.lasersOn();
  for (const b of view.beams) b.visible = on;
  view.laserPad.material.color.set(on ? '#d9443a' : '#3fae49');

  const g = night.guardShape();
  view.guard.position.set(g.x, 0, -g.y);
  view.guard.rotation.y = night.guard.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
  const v = night.guardView();
  view.guardView.position.set(v.x, 0.5, -v.y);
  view.guardView.scale.set(v.hl * 2, v.hw * 2, 1);

  const c = night.caseShape();
  view.pedestal.position.set(c.x, 0, -c.y);
  if (night.grabbed) {
    // Carried on top of the robot
    view.diamond.position.set(sim.pose.x, 22 + Math.sin(sim.time * 4) * 1, -sim.pose.y);
  } else {
    view.diamond.position.set(c.x, 22, -c.y);
  }
  view.diamond.rotation.y = sim.time * 1.5;

  const flashing = night.lockAt != null && Math.floor(sim.time * 3) % 2 == 0;
  view.alarm.material.emissive.set(flashing ? '#ff2a1a' : '#000000');
}
