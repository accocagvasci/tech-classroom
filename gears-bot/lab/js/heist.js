// Museum Heist (a security test): the museum has hired you to find holes in its new
// security system. Get the diamond out without setting off a single alarm.
// Sizes in cm; x points east, y points north; 1 floor tile = 40 cm = 1 wheel rotation.
import { rect, inRect, mulberry32 } from './challenge.js?v=4636962f';
import { overlaps } from './sim.js?v=4636962f';

export const TILE = 40;
const WALL_T = 4;
export const NOISE_MAX = 50;                     // % — any faster and the guards hear you
export const LOCKDOWN = 20;                      // seconds to get out once the diamond is lifted

// ---- Rooms ----
export const ROOMS = {
  dock: rect(0, 0, 200, 80),
  corridor: rect(70, 80, 130, 200),
  plates: rect(0, 200, 240, 360),
  hall: rect(0, 360, 480, 440),
  vault: rect(80, 440, 320, 580),
  escape: rect(320, 456, 480, 564),
};

// Wall lines [x1, y1, x2, y2]; gaps are the doors
const WALL_LINES = [
  // loading dock (door north into the laser corridor)
  [0, 0, 200, 0], [0, 0, 0, 80], [200, 0, 200, 80], [0, 80, 70, 80], [130, 80, 200, 80],
  // laser corridor
  [70, 80, 70, 200], [130, 80, 130, 200],
  // pressure-plate gallery (door in from the corridor, door out to the hallway above tile column 4)
  [0, 200, 70, 200], [130, 200, 240, 200], [0, 200, 0, 360], [240, 200, 240, 360], [0, 360, 150, 360], [210, 360, 240, 360],
  // guard hallway
  [240, 360, 480, 360], [0, 360, 0, 440], [480, 360, 480, 440], [0, 440, 150, 440], [210, 440, 480, 440],
  // vault (door south from the hallway, side door east)
  [80, 440, 80, 580], [80, 580, 320, 580], [320, 440, 320, 456], [320, 564, 320, 580],
  // escape corridor
  [320, 456, 480, 456], [320, 564, 480, 564], [480, 456, 480, 564],
];
const t = WALL_T / 2;
export const WALLS = WALL_LINES.map(([x1, y1, x2, y2]) => ({ ...rect(Math.min(x1, x2) - t, Math.min(y1, y2) - t, Math.max(x1, x2) + t, Math.max(y1, y2) + t), kind: 'wall' }));

// ---- Laser gate ----
export const LASER_Y = 150;
export const LASER_BEAM = rect(70, LASER_Y - 1, 130, LASER_Y + 1);
export const LASER_PAD = rect(72, 112, 128, 148);     // shows red while the lasers are on

// ---- Pressure plates: 6 × 4 tiles. R = alarm, . = safe ----
const PLATE_ROWS = [      // top row first
  'RR.R.R',
  'RR.R.R',
  '.R...R',
  'RR.RRR',
];
export const PLATES = [];
PLATE_ROWS.forEach((row, i) => [...row].forEach((ch, c) => {
  const r = PLATE_ROWS.length - 1 - i;
  PLATES.push({ c, r, trap: ch == 'R', ...rect(c * TILE, 200 + r * TILE, (c + 1) * TILE, 200 + (r + 1) * TILE) });
}));
const plateAt = (x, y) => PLATES.find(p => x >= p.minX && x < p.maxX && y >= p.minY && y < p.maxY);

// ---- Guard ----
export const GUARD = { y: 400, minX: 30, maxX: 450, speed: 24, hw: 12, hl: 14, sees: 70 };

// ---- Diamond, exit ----
const CASE_HALF = 20;
export const EXIT_PAD = rect(422, 460, 476, 560);
export const START_PAD = rect(70, 4, 130, 60);

export const STEPS = [
  { id: 'laser', title: 'Laser gate', goal: 'Drive up to the laser gate. The floor pad is red while the lasers are on. Get through while they are off.' },
  { id: 'plates', title: 'Pressure plates', goal: 'Cross the gallery on the white tiles only. Red tiles set off the alarm. End up by the door on the far side.' },
  { id: 'guard', title: 'Guard patrol', goal: 'A guard robot patrols the hallway. Wait for it to pass, then slip across into the vault.' },
  { id: 'diamond', title: 'The diamond', goal: 'Drive up to the glass case gently. Stop the moment the touch sensor is pressed, and hold still for 1 second.' },
  { id: 'escape', title: 'Escape!', goal: `Lockdown in ${LOCKDOWN} seconds! Out the side door and stop on the green EXIT.` },
];

// ---- Things that move: the lasers and the guard (random for each run) ----
export class NightShift {
  constructor(seed) {
    const rnd = mulberry32(seed || 1);
    this.seed = seed;
    this.time = 0;
    this.laserOn = 4 + rnd() * 2;
    this.laserOff = 3.5;
    this.laserOffset = rnd() * (this.laserOn + this.laserOff);
    // Guard: random start along the hallway and random direction
    this.guard = { x: GUARD.minX + rnd() * (GUARD.maxX - GUARD.minX), dir: rnd() < 0.5 ? -1 : 1 };
    // The glass case sits a different distance into the vault each night
    this.caseY = 500 + Math.round(rnd() * 25);
    this.grabbed = false;
    this.lockAt = null;
  }
  lasersOn(t = this.time) {
    const p = (t + this.laserOffset) % (this.laserOn + this.laserOff);
    return p < this.laserOn;
  }
  step(dt) {
    this.time += dt;
    const g = this.guard;
    g.x += g.dir * GUARD.speed * dt;
    if (g.x >= GUARD.maxX) { g.x = GUARD.maxX; g.dir = -1; }
    if (g.x <= GUARD.minX) { g.x = GUARD.minX; g.dir = 1; }
  }
  guardShape() {
    return { x: this.guard.x, y: GUARD.y, heading: this.guard.dir > 0 ? Math.PI / 2 : -Math.PI / 2, hw: GUARD.hw, hl: GUARD.hl, kind: 'guard' };
  }
  // What the guard can see: a strip in front of it
  guardView() {
    const g = this.guard;
    return { x: g.x + g.dir * (GUARD.hl + GUARD.sees / 2), y: GUARD.y, heading: Math.PI / 2, hw: 22, hl: GUARD.sees / 2 };
  }
  caseShape() {
    return { x: 180, y: this.caseY + CASE_HALF, heading: 0, hw: CASE_HALF, hl: CASE_HALF, kind: 'case' };
  }
  obstacles() { return [this.guardShape(), this.caseShape()]; }
  snapshot() { return { time: this.time, guard: { ...this.guard }, grabbed: this.grabbed, lockAt: this.lockAt }; }
  restore(s) { Object.assign(this, { time: s.time, guard: { ...s.guard }, grabbed: s.grabbed, lockAt: s.lockAt }); }
}

// ---- Rules ----
const judge = {
  fresh: () => ({ laserIn: false, plateOn: false, seen: false, noisy: false, lastNoise: -9, touchStill: 0, grabbedAt: null, locked: false, lastWall: -9 }),
  check(ctx) {
    const { sim, mem, pose: p, dt, moving, speed } = ctx;
    const night = sim.dyn;
    const body = { x: p.x, y: p.y, heading: p.heading, hw: 14, hl: 10 };

    // Bumps: the glass case, the guard, or a wall
    if (ctx.bumped && sim.time - mem.lastWall > 1) {
      mem.lastWall = sim.time;
      const nearCase = overlaps({ ...body, hw: 15, hl: 11 }, night.caseShape());
      const nearGuard = overlaps({ ...body, hw: 16, hl: 12 }, night.guardShape());
      if (nearCase) ctx.fault('smash', true, 'Smashed the glass case! Use the touch sensor to stop gently');
      else if (nearGuard) ctx.fault('caught', true, 'Bumped into the guard!');
      else ctx.fault('crash', true, 'Hit a wall: the vibration alarm went off');
    }

    // Laser beams
    const inBeam = overlaps(body, { x: 100, y: LASER_Y, heading: 0, hw: 30, hl: 1 });
    if (inBeam && night.lasersOn() && !mem.laserIn) ctx.fault('laser', true, 'Tripped the laser beam!');
    mem.laserIn = inBeam && night.lasersOn();

    // Pressure plates (judged at the centre of the robot)
    const plate = plateAt(p.x, p.y);
    const onTrap = !!plate?.trap;
    if (onTrap && !mem.plateOn) ctx.fault('plate', true, 'Stepped on a pressure plate!');
    mem.plateOn = onTrap;

    // The guard sees you (or you drive into it)
    const seen = overlaps(body, night.guardView()) || overlaps(body, night.guardShape());
    if (seen && !mem.seen) ctx.fault('spotted', true, 'Spotted by the guard!');
    mem.seen = seen;

    // Noise: faster than 50% (minor)
    if (speed > NOISE_MAX + 0.5 && moving) {
      if (!mem.noisy && sim.time - mem.lastNoise > 3) {
        mem.lastNoise = sim.time;
        ctx.fault('noise', false, `Too noisy: keep to ${NOISE_MAX}% or less`);
      }
      mem.noisy = true;
    } else mem.noisy = false;

    // Grabbing the diamond: touch sensor pressed, robot still, for 1 s
    if (!night.grabbed) {
      const touching = sim.touchPressed() && overlaps({ ...body, hl: 11 }, night.caseShape());
      mem.touchStill = touching && !moving ? mem.touchStill + dt : 0;
      if (mem.touchStill >= 1) {
        night.grabbed = true;
        night.lockAt = sim.time + LOCKDOWN;
        mem.grabbedAt = sim.time;
      }
    }

    // Lockdown
    if (night.lockAt != null && sim.time > night.lockAt && !mem.locked && ctx.tracker.stepIndex < STEPS.length) {
      mem.locked = true;
      ctx.fault('locked', true, `Locked in! Get out within ${LOCKDOWN} s of lifting the diamond`);
    }
  },
  done(step, { sim, pose: p, moving }) {
    switch (step.id) {
      case 'laser': return p.y > LASER_Y + 25 && inRect(p.x, p.y, ROOMS.corridor) || p.y > 200;
      case 'plates': return p.y > 320 && p.x > 160 && p.x < 200;
      case 'guard': return p.y > 455 && inRect(p.x, p.y, ROOMS.vault);
      case 'diamond': return sim.dyn.grabbed;
      case 'escape': return !moving && p.x > 320 && sim.colorName() == 'Green';
    }
    return false;
  },
  status(tracker, mem, sim) {
    const night = sim.dyn;
    if (night.lockAt != null && !tracker.finished) {
      const left = Math.max(0, night.lockAt - sim.time);
      return `<span class="race-clock ${left < 6 ? 'urgent' : ''}">🚨 Lockdown in ${left.toFixed(1)} s</span>`;
    }
    if (tracker.finished) return '<span class="race-clock">💎 Diamond out!</span>';
    return `<span class="race-clock">⏱ ${sim.time.toFixed(1)} s · lasers ${night.lasersOn() ? '<b class="c-red">ON</b>' : '<b class="c-green">off</b>'}</span>`;
  },
  result(tracker) {
    const { minor } = tracker.counts();
    const stars = minor == 0 ? 3 : minor <= 2 ? 2 : 1;
    return { stars, time: tracker.finishedAt != null ? Math.round(tracker.finishedAt * 10) / 10 : null, summary: `Security rating: ${stars} star${stars == 1 ? '' : 's'} (${minor} noise warning${minor == 1 ? '' : 's'})` };
  },
};

export function buildHeistWorld() {
  return {
    type: 'heist',
    width: 480, height: 580, center: { x: 165, y: 320 }, viewFit: 1.3,
    start: { x: 100, y: 30, heading: 0 },
    walls: WALLS, wallHeight: 30,
    zones: [],
    steps: STEPS, judge, maxMinor: 3,
    rooms: ROOMS, plates: PLATES, laserPad: LASER_PAD, laserY: LASER_Y, exitPad: EXIT_PAD, startPad: START_PAD, guard: GUARD,
    reference: REFERENCE, demoSeed: 4,
    colorAt(x, y, dyn) {
      if (inRect(x, y, LASER_PAD)) return dyn && !dyn.lasersOn() ? 'Green' : 'Red';
      if (inRect(x, y, EXIT_PAD)) return 'Green';
      const plate = plateAt(x, y);
      if (plate) return plate.trap ? 'Red' : 'White';
      return 'White';
    },
    zoneAt: () => null,
    createDynamic: seed => new NightShift(seed),
    oops: {
      laser: () => ['Laser alarm!', 'Stop as soon as the colour sensor reaches the pad. Wait until it’s red, then until it’s green, then go. (An old green can run out while you’re in the beam.)'],
      plate: () => ['Pressure plate!', 'Count the tiles: each one is 40 cm. Keep the middle of the robot on white tiles, and turn on the spot.'],
      spotted: () => ['Spotted!', 'Use the distance sensor to watch the doorway. Wait until the guard is in front of you, then until it has gone past.'],
      caught: () => ['Caught!', 'Wait for the guard to pass before you cross the hallway.'],
      smash: f => ['Smash!', f.step == 'escape' ? 'Back away from the case before you turn: the corners of the robot swing out when it spins.' : 'Drive slowly and use “Wait until touch sensor is pressed”, then stop.'],
      crash: () => ['Bump!', 'Count the tiles (40 cm each) and check which way it turns.'],
      locked: () => ['Locked in!', 'Once the diamond is lifted you have 20 seconds. Turn towards the side door and head for the green EXIT.'],
    },
  };
}

// The model answer: used for "Show me" and for testing
export const REFERENCE = `
// 1 Laser gate: drive up to the pad
R.tank(50, 50);
while (R.colorIs('White')) { await R.tick(); }
R.stop();
// wait for a fresh "off": red first, then green
while (!R.colorIs('Red')) { await R.tick(); }
while (!R.colorIs('Green')) { await R.tick(); }
// 2 Pressure plates: up to the 2nd row, right 2 tiles, then up to the far door
await R.tankFor(50, 50, 154, 'CM');
await R.spin('RIGHT', 90);
await R.moveCm('FWD', 80);
await R.spin('LEFT', 90);
await R.moveCm('FWD', 80);
// 3 Guard: wait until it is in front of the door, then until it has gone past
while (R.distance() > 100) { await R.tick(); }
while (R.distance() < 100) { await R.tick(); }
// 4 Diamond: creep forward until the touch sensor is pressed
R.tank(40, 40);
while (!R.touch()) { await R.tick(); }
R.stop();
await R.sleep(1.2);
// 5 Escape: back away from the case, turn right, out the side door, stop on green
await R.moveCm('BACK', 10);
await R.spin('RIGHT', 90);
R.tank(50, 50);
while (!R.colorIs('Green')) { await R.tick(); }
R.stop();
await R.sleep(1.5);
`;
