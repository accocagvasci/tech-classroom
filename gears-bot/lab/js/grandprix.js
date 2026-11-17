// Grand Prix: a race circuit, F1-style start lights, three laps, then the pit lane.
// Sizes in cm; x points east, y points north. The circuit runs anticlockwise.
//
// Every corner is a perfect arc picked so whole-number wheel settings drive it exactly
// (outer wheel at 100 %, "cm" = how far the faster wheel rolls):
//   Turn 1  sweeper   left 90°   left 75 %, right 100 %, 160 cm   (radius 89 cm)
//   Turn 2  hairpin   left 180°  left 60 %, right 100 %, 200 cm   (radius 51 cm)
//   Turn 3            right 90°  left 100 %, right 60 %, 100 cm
//   Chicane           four 45° bends of 50 cm each (60 / 100 and 100 / 60)
//   Turn 4  big bend  left 90°   left 80 %, right 100 %, 200 cm   (radius 115 cm)
//   Turn 5            left 90°   left 60 %, right 100 %, 100 cm
import { rect, inRect, mulberry32 } from './challenge.js?v=4636962f';

const HT = 40 / Math.PI;                       // half the robot's track width
export const TRACK_HALF = 40;                  // track is 80 cm wide (white edge lines on ±40)
const PIT_HALF = 30;
const START = { x: -450, y: -300, heading: 90 };
export const FINISH_X = -250;                  // start / finish line across the main straight
export const LAPS = 3;
export const PIT_MAX = 30;                     // % speed limit in the pit lane
const PIT_STOP_SECONDS = 3;

// The lap, as a turtle drive. turn: + right, − left (degrees). r: radius.
const R4 = 4 * HT, R7 = 7 * HT, R9 = 9 * HT;
const S45 = Math.SQRT1_2;
const chicaneForward = 4 * R4 * S45 + 2 * 40 * S45 + 60;
const LA = 700, LC = 250, LE = 80, LG = 100;
const LI = LA + R7 - 2 * R4 - LG - chicaneForward - R9;   // closes the loop east–west
const LK = R7 + LC - LE - 2 * R4 - R9;                   // closes the loop north–south

export const LAP = [
  { id: 'straight', s: LA },
  { id: 't1', turn: -90, r: R7 },
  { s: LC },
  { id: 'hairpin', turn: -180, r: R4 },
  { s: LE },
  { id: 't3', turn: 90, r: R4 },
  { s: LG },
  { id: 'chicane', turn: 45, r: R4 }, { s: 40 }, { turn: -45, r: R4 }, { s: 60 }, { turn: -45, r: R4 }, { s: 40 }, { turn: 45, r: R4 },
  { id: 'west', s: LI },
  { id: 't4', turn: -90, r: R9 },
  { s: LK },
  { id: 't5', turn: -90, r: R4 },
];

// Points every ~4 cm along a turtle drive, each with its heading (radians, clockwise from north)
export function turtle(start, segs, step = 4) {
  let x = start.x, y = start.y, h = start.heading * Math.PI / 180;
  const pts = [{ x, y, h, s: 0 }];
  let dist = 0;
  for (const seg of segs) {
    if (seg.s != null) {
      const n = Math.max(1, Math.ceil(seg.s / step));
      const x0 = x, y0 = y;
      for (let i = 1; i <= n; i++) {
        const t = seg.s * i / n;
        pts.push({ x: x0 + Math.sin(h) * t, y: y0 + Math.cos(h) * t, h, s: dist + t });
      }
      x = x0 + Math.sin(h) * seg.s; y = y0 + Math.cos(h) * seg.s; dist += seg.s;
    } else {
      const sg = Math.sign(seg.turn), len = Math.abs(seg.turn) * Math.PI / 180 * seg.r;
      const n = Math.max(2, Math.ceil(len / step));
      const x0 = x, y0 = y, h0 = h;
      for (let i = 1; i <= n; i++) {
        const t = len * i / n, hh = h0 + sg * t / seg.r;
        pts.push({ x: x0 - sg * seg.r * (Math.cos(hh) - Math.cos(h0)), y: y0 + sg * seg.r * (Math.sin(hh) - Math.sin(h0)), h: hh, s: dist + t });
      }
      h = h0 + sg * len / seg.r;
      x = pts[pts.length - 1].x; y = pts[pts.length - 1].y; dist += len;
    }
  }
  return pts;
}

export const CENTRE = turtle(START, LAP);
export const LAP_LENGTH = CENTRE[CENTRE.length - 1].s;

// Pit lane: leaves the main straight after the finish line, runs parallel to the south
const PIT_Y = -400;
const PIT_ENTRY = [{ x: -150, y: START.y }, { x: -50, y: PIT_Y }];
const PIT_LANE = [{ x: -50, y: PIT_Y }, { x: 250, y: PIT_Y }];
export const PIT_WALL = rect(262, PIT_Y - 40, 274, PIT_Y + 40);
export const PADS = {
  grid: rect(-462, START.y - 16, -428, START.y + 16),      // grid box: red until the lights go out
  pit: rect(-40, PIT_Y - PIT_HALF + 1, 250, PIT_Y + PIT_HALF - 1),   // yellow pit lane (speed limit)
  box: rect(140, PIT_Y - PIT_HALF + 2, 200, PIT_Y + PIT_HALF - 2),   // blue pit box
};

// Sector gates: the robot's centre must pass near each of these, in order, to count a lap
const segEnd = id => {
  let d = 0;
  for (const seg of LAP) {
    d += seg.s ?? Math.abs(seg.turn) * Math.PI / 180 * seg.r;
    if (seg.id == id) return d;
  }
  return d;
};
const pointAt = s => CENTRE.find(p => p.s >= s) || CENTRE[CENTRE.length - 1];
export const GATES = [
  pointAt(segEnd('t1') + 60),
  pointAt(segEnd('hairpin') + 40),
  pointAt(segEnd('west') - LI + 100),        // just after the chicane
  pointAt(segEnd('t4') + 20),
].map(p => ({ x: p.x, y: p.y }));
const GATE_R = 50;
const atGate = (x, y, g) => Math.hypot(x - g.x, y - g.y) <= GATE_R;

// ---- Fast distance-to-polyline lookups (spatial hash) ----
function polyIndex(pts, reach, closed = false) {
  const cell = 50, map = new Map();
  const segs = [];
  for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1], pts[i]]);
  if (closed) segs.push([pts[pts.length - 1], pts[0]]);
  segs.forEach(([a, b], k) => {
    const x0 = Math.floor((Math.min(a.x, b.x) - reach) / cell), x1 = Math.floor((Math.max(a.x, b.x) + reach) / cell);
    const y0 = Math.floor((Math.min(a.y, b.y) - reach) / cell), y1 = Math.floor((Math.max(a.y, b.y) + reach) / cell);
    for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) {
      const key = i * 10007 + j;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(k);
    }
  });
  return (x, y) => {
    const list = map.get(Math.floor(x / cell) * 10007 + Math.floor(y / cell));
    if (!list) return Infinity;
    let best = Infinity;
    for (const k of list) {
      const [a, b] = segs[k];
      const dx = b.x - a.x, dy = b.y - a.y;
      const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      const d = Math.hypot(x - (a.x + t * dx), y - (a.y + t * dy));
      if (d < best) best = d;
    }
    return best;
  };
}

const distMain = polyIndex(CENTRE, TRACK_HALF + 30, true);
const distPitEntry = polyIndex(PIT_ENTRY, PIT_HALF + 30);
const distPit = polyIndex(PIT_LANE, PIT_HALF + 30);

// On the race surface (main track, or pit entry / pit lane)
const onTrackAt = (x, y, slack = 0) => distMain(x, y) <= TRACK_HALF + slack || distPitEntry(x, y) <= PIT_HALF + slack || (distPit(x, y) <= PIT_HALF + slack && x <= PIT_WALL.minX);
const onLineAt = (x, y) => {
  const d = distMain(x, y);
  return (Math.abs(d - TRACK_HALF) <= 1 && distPitEntry(x, y) > PIT_HALF) || (x > FINISH_X - 2 && x < FINISH_X + 2 && Math.abs(y - START.y) < TRACK_HALF);
};

// ---- The steps ----
export const STEPS = [
  { id: 'lights', title: 'Lights out', goal: 'Wait on the red grid box. When the lights go out (the box turns green), go! Cross the start line.' },
  { id: 'turn1', title: 'Turn 1', goal: 'Down the main straight, then sweep left through Turn 1. Smooth curves are faster than spins.' },
  { id: 'hairpin', title: 'Hairpin', goal: 'Up the back straight and round the 180° hairpin.' },
  { id: 'chicane', title: 'Chicane', goal: 'Turn 3, then flick right-left-left-right through the chicane. Don’t cut it!' },
  { id: 'lap1', title: 'Lap 1', goal: 'The big Turn 4, the tight Turn 5, then cross the line to finish lap 1.' },
  { id: 'laps', title: 'Laps 2 & 3', goal: 'Two more laps, exactly the same. Can you use a loop instead of copying?' },
  { id: 'pit', title: 'Pit stop', goal: 'After the chequered flag, turn into the pit lane. 30% max on the yellow. Stop in the blue box for 3 seconds.' },
];

// ---- Things that change: the start lights and the rival ghost car ----
export class RaceDay {
  constructor(seed, goldTime) {
    const rnd = mulberry32(seed || 1);
    this.seed = seed;
    this.time = 0;
    // Five red lights come on one by one, then all go out after a random wait
    this.lightsOutAt = 4.5 + rnd() * 3.5;
    this.rivalSpeed = (LAPS * LAP_LENGTH) / goldTime;        // cm/s along the centre line
  }
  step(dt) { this.time += dt; }
  lightsOn(t = this.time) { return t >= this.lightsOutAt ? 0 : Math.min(5, Math.floor(t / 0.8)); }
  out(t = this.time) { return t >= this.lightsOutAt; }
  // Where the rival is: distance travelled along the lap
  rival(t = this.time) {
    if (t < this.lightsOutAt) return { s: 0, lap: 0, done: false };
    const s = Math.min(LAPS * LAP_LENGTH + (FINISH_X - START.x), (t - this.lightsOutAt) * this.rivalSpeed);
    return { s: s % LAP_LENGTH, lap: Math.floor(s / LAP_LENGTH), done: s >= LAPS * LAP_LENGTH + (FINISH_X - START.x) };
  }
  snapshot() { return { time: this.time }; }
  restore(s) { this.time = s.time; }
  obstacles() { return []; }
}

// ---- Rules ----
const MEDALS = { gold: 195, silver: 215 };     // seconds (race time + penalties). The rival ghost finishes on the gold time.

const judge = {
  fresh: () => ({
    started: false, jump: false, crossed: 0, laps: 0, gate: 0, lapStart: null, lapTimes: [], raceTime: null,
    offTrack: false, limitsOut: false, lastLimits: -9, prevFrontX: null, inPit: false, pitFast: false, fastFor: 0, boxStill: 0,
  }),
  check(ctx) {
    const { sim, mem, front, corners, pose: p, dt, moving, speed } = ctx;
    const day = sim.dyn;

    // Jump start: moving before the lights go out
    if (!day.out() && moving && !mem.jump) {
      mem.jump = true;
      ctx.fault('jump', true, 'Jump start! Wait for the lights to go out');
    }

    // Crashes (the pit wall)
    if (ctx.bumped) ctx.fault('crash', true, 'Crashed into the pit wall');

    // Off the track: the centre of the robot leaves the asphalt
    const off = !onTrackAt(p.x, p.y);
    if (off && !mem.offTrack) ctx.fault('offtrack', true, 'Off the track!');
    mem.offTrack = off;

    // Track limits: a wheel goes past the white line (+2 s each)
    const out = !off && corners.some(c => !onTrackAt(c.x, c.y, 1));
    if (out && !mem.limitsOut && sim.time - mem.lastLimits > 1) {
      mem.lastLimits = sim.time;
      ctx.fault('limits', false, 'Track limits: wheels over the white line (+2 s)', { penalty: 2 });
    }
    mem.limitsOut = out;

    // Sector gates, in order
    if (mem.crossed > 0 && mem.gate < GATES.length && atGate(p.x, p.y, GATES[mem.gate])) mem.gate++;

    // The start / finish line (crossed heading east)
    if (mem.prevFrontX != null && mem.prevFrontX < FINISH_X && front.x >= FINISH_X && Math.abs(front.y - START.y) < TRACK_HALF + 5) {
      if (mem.crossed == 0) {
        mem.crossed = 1;
        mem.lapStart = day.lightsOutAt;
      } else if (mem.gate == GATES.length && mem.laps < LAPS) {
        mem.laps++;
        mem.lapTimes.push(Math.round((sim.time - mem.lapStart) * 10) / 10);
        mem.lapStart = sim.time;
        if (mem.laps == LAPS) mem.raceTime = Math.round((sim.time - day.lightsOutAt) * 10) / 10;
      }
      mem.gate = 0;
    }
    mem.prevFrontX = front.x;

    // Pit lane speed limit (judged where the colour sensor is, like the school zone)
    const inPit = inRect(ctx.sensor.x, ctx.sensor.y, PADS.pit);
    if (inPit) {
      mem.fastFor = speed > PIT_MAX + 0.5 ? mem.fastFor + dt : 0;
      if (mem.fastFor > 0.15 && !mem.pitFast) {
        mem.pitFast = true;
        ctx.fault('pitspeed', false, `Speeding in the pit lane: ${PIT_MAX}% max (+5 s)`, { penalty: 5 });
      }
    } else {
      mem.pitFast = false;
      mem.fastFor = 0;
    }

    // Stopped in the pit box
    const boxed = !moving && inRect(p.x, p.y, PADS.box);
    mem.boxStill = boxed && mem.laps >= LAPS ? mem.boxStill + dt : 0;
  },
  done(step, { mem }) {
    switch (step.id) {
      case 'lights': return mem.crossed > 0;
      case 'turn1': return mem.laps > 0 || mem.gate >= 1;
      case 'hairpin': return mem.laps > 0 || mem.gate >= 2;
      case 'chicane': return mem.laps > 0 || mem.gate >= 3;
      case 'lap1': return mem.laps >= 1;
      case 'laps': return mem.laps >= LAPS;
      case 'pit': return mem.boxStill >= PIT_STOP_SECONDS;
    }
    return false;
  },
  status(tracker, mem, sim) {
    const day = sim.dyn;
    if (!day.out()) return `<span class="race-clock">🔴 ${'●'.repeat(day.lightsOn())}${'○'.repeat(5 - day.lightsOn())} Lights…</span>`;
    const t = mem.raceTime ?? (sim.time - day.lightsOutAt);
    const lap = Math.min(LAPS, mem.laps + 1);
    const pen = tracker.penalty();
    return `<span class="race-clock">⏱ ${t.toFixed(1)} s${pen ? ` <em>+${pen} s</em>` : ''} · ${mem.raceTime != null ? '🏁 Finished' : `Lap ${lap}/${LAPS}`}</span>`;
  },
  result(tracker, mem) {
    if (mem.raceTime == null) return { raceTime: null, lapTimes: mem.lapTimes, medal: null };
    const total = Math.round((mem.raceTime + tracker.penalty()) * 10) / 10;
    const medal = !tracker.passed && tracker.finished ? null : total <= MEDALS.gold ? 'gold' : total <= MEDALS.silver ? 'silver' : 'bronze';
    return { raceTime: mem.raceTime, penalty: tracker.penalty(), total, lapTimes: mem.lapTimes, medal, targets: MEDALS };
  },
};

export function buildGrandPrixWorld() {
  return {
    type: 'grandprix',
    width: 1000, height: 620, center: { x: -95, y: -175 }, viewFit: 1.0,
    start: { ...START },
    walls: [{ ...PIT_WALL, kind: 'wall' }],
    zones: [],
    steps: STEPS, judge, maxMinor: 5,
    centre: CENTRE, lapLength: LAP_LENGTH, trackHalf: TRACK_HALF, pitHalf: PIT_HALF,
    pitEntry: PIT_ENTRY, pitLane: PIT_LANE, pads: PADS, gates: GATES, finishX: FINISH_X, medals: MEDALS,
    reference: REFERENCE, demoSeed: 3,
    oops: {
      offtrack: f => ['Off the track!', ['turn1', 'hairpin', 'chicane', 'lap1', 'laps'].includes(f.step)
        ? 'Turning too tight or too wide? Change the gap between the left and right speeds. Turning too early or too late? Change the cm before the bend.'
        : 'Check the distance (cm) and the turn before this point.'],
      jump: () => ['Jump start!', 'You moved before the lights went out. Wait until the colour sensor sees Green.'],
      crash: () => ['Crash!', 'Slow down in the pit lane and stop on the blue box, before the wall.'],
    },
    onRoad: (x, y) => onTrackAt(x, y),
    surfaceAt: (x, y, z = 0) => ({ ok: onTrackAt(x, y), elev: 0 }),
    colorAt(x, y, dyn) {
      if (inRect(x, y, PADS.grid)) return dyn && dyn.out() ? 'Green' : 'Red';
      if (inRect(x, y, PADS.box)) return 'Blue';
      if (inRect(x, y, PADS.pit)) return 'Yellow';
      if (onLineAt(x, y)) return 'White';
      return onTrackAt(x, y) ? 'Black' : 'Green';
    },
    zoneAt: () => null,
    createDynamic: seed => new RaceDay(seed, MEDALS.gold),
    rivalAt(s) {
      // position on the centre line s cm into a lap
      let lo = 0, hi = CENTRE.length - 1;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (CENTRE[mid].s <= s) lo = mid; else hi = mid; }
      const a = CENTRE[lo], b = CENTRE[hi], t = (s - a.s) / ((b.s - a.s) || 1);
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, h: a.h + (b.h - a.h) * t };
    },
  };
}

// The model answer: used for "Show me" and for testing
const r = n => Math.round(n * 10) / 10;
export const REFERENCE = `
// 1 Lights out: wait on the grid until the box turns green
while (!R.colorIs('Green')) { await R.tick(); }
// 2-6 Three laps, all the same
for (let lap = 0; lap < 3; lap++) {
  await R.tankFor(100, 100, ${LA}, 'CM');       // main straight
  await R.tankFor(75, 100, 160, 'CM');          // Turn 1 sweeper
  await R.tankFor(100, 100, ${LC}, 'CM');       // back straight
  await R.tankFor(60, 100, 200, 'CM');          // hairpin
  await R.tankFor(100, 100, ${LE}, 'CM');
  await R.tankFor(100, 60, 100, 'CM');          // Turn 3 (right)
  await R.tankFor(100, 100, ${LG}, 'CM');
  await R.tankFor(100, 60, 50, 'CM');           // chicane: right
  await R.tankFor(100, 100, 40, 'CM');
  await R.tankFor(60, 100, 50, 'CM');           //          left
  await R.tankFor(100, 100, 60, 'CM');
  await R.tankFor(60, 100, 50, 'CM');           //          left
  await R.tankFor(100, 100, 40, 'CM');
  await R.tankFor(100, 60, 50, 'CM');           //          right
  await R.tankFor(100, 100, ${r(LI)}, 'CM');
  await R.tankFor(80, 100, 200, 'CM');          // Turn 4 big bend
  await R.tankFor(100, 100, ${r(LK)}, 'CM');
  await R.tankFor(60, 100, 100, 'CM');          // Turn 5
}
// 7 Chequered flag, then into the pit lane and stop in the box
await R.tankFor(100, 100, 300, 'CM');
await R.tankFor(50, -50, 10, 'CM');             // spin right 45°
await R.tankFor(50, 50, 141.4, 'CM');
await R.tankFor(-50, 50, 10, 'CM');             // spin left 45°
R.tank(30, 30);
while (!R.colorIs('Blue')) { await R.tick(); }
await R.tankFor(30, 30, 18, 'CM');
R.stop();
await R.sleep(3.5);
`;
