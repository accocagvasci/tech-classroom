// A general step-by-step challenge (used by the Grand Prix and the Museum Heist).
// The world supplies a `judge` with its own rules; this tracker keeps the steps, the
// fault list and the result in the same shape as the driving test, so the step book,
// hints, "Show me", the result card and the submission file all work the same way.
//
// world.judge = {
//   fresh()                  → per-run memory (plain data only, so it can be copied for "go back")
//   check(ctx)               → look for faults; call ctx.fault(type, critical, text, { penalty })
//   done(step, ctx)          → true when this step is finished
//   status?(tracker, mem, sim) → short HTML line for the step book (race clock, lap…)
//   result?(tracker, mem)    → extra result facts ({ medal, raceTime, … }) for the card and the file
//   pass?(tracker, mem)      → extra condition for passing
// }
import { ROBOT, axes } from './sim.js?v=4636962f';

export const DEFAULT_MAX_MINOR = 3;

export function challengeTracker(mission, world, hooks = {}) {
  const steps = world.steps;
  const judge = world.judge;
  const maxMinor = world.maxMinor ?? DEFAULT_MAX_MINOR;
  let mem;
  const fresh = () => ({ lastTime: 0, bumps: 0, ...judge.fresh() });

  const tracker = {
    stepIndex: 0, stepTimes: [], faults: [], finished: false, passed: false, finishedAt: null, maxMinor,
    reset() {
      Object.assign(this, { stepIndex: 0, stepTimes: [], faults: [], finished: false, passed: false, finishedAt: null });
      mem = fresh();
      hooks.onChange?.(this);
    },
    snapshot() { return { data: dataOf(this), mem: structuredClone(mem) }; },
    restore(snap) {
      Object.assign(this, structuredClone(snap.data));
      mem = structuredClone(snap.mem);
      hooks.onChange?.(this);
    },
    counts() {
      const critical = this.faults.filter(f => f.critical).length;
      return { critical, minor: this.faults.length - critical };
    },
    penalty() { return this.faults.reduce((t, f) => t + (f.penalty || 0), 0); },
    status(sim) { return judge.status?.(this, mem, sim) || ''; },
    result() { return judge.result?.(this, mem) || {}; },
    say(text, sim) { judge.say?.(text, sim, mem); },
    sound() { judge.sound?.(mem); },

    update(sim) {
      const dt = sim.time - mem.lastTime;
      mem.lastTime = sim.time;
      const p = sim.pose;
      const { f, r } = axes(p.heading);
      const m = sim.motion;
      const ctx = {
        sim, mem, dt, world, tracker: this, pose: p, f, r,
        front: { x: p.x + f.x * ROBOT.halfLength, y: p.y + f.y * ROBOT.halfLength },
        sensor: { x: p.x + f.x * ROBOT.colorSensorAhead, y: p.y + f.y * ROBOT.colorSensorAhead },
        corners: [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => ({
          x: p.x + f.x * ROBOT.halfLength * a + r.x * ROBOT.halfWidth * b,
          y: p.y + f.y * ROBOT.halfLength * a + r.y * ROBOT.halfWidth * b,
        })),
        moving: !!m && (m.left != 0 || m.right != 0),
        speed: m ? Math.max(Math.abs(m.left), Math.abs(m.right)) / ROBOT.maxWheelSpeed * 100 : 0,
        bumped: sim.bumps > mem.bumps,
        step: steps[Math.min(this.stepIndex, steps.length - 1)],
        fault: (type, critical, text, extra = {}) => {
          const item = {
            type, critical, text, time: Math.round(sim.time * 10) / 10,
            x: Math.round(p.x), y: Math.round(p.y), z: Math.round(sim.elev || 0),
            step: steps[Math.min(this.stepIndex, steps.length - 1)].id, ...extra,
          };
          this.faults.push(item);
          hooks.onFault?.(item);
          hooks.onChange?.(this);
        },
      };
      if (this.finished) return;           // the result is settled once the last step is done
      judge.check(ctx);
      mem.bumps = sim.bumps;

      const cur = steps[this.stepIndex];
      if (!cur) return;
      if (judge.done(cur, ctx)) {
        this.stepTimes.push(Math.round(sim.time * 10) / 10);
        this.stepIndex++;
        if (this.stepIndex == steps.length) {
          const { critical, minor } = this.counts();
          this.finished = true;
          this.finishedAt = sim.time;
          this.passed = critical == 0 && minor <= maxMinor && (judge.pass?.(this, mem) ?? true);
          hooks.onChange?.(this);
          hooks.onFinish?.(this);
        } else {
          hooks.onChange?.(this);
        }
      } else if (judge.status) {
        hooks.onTick?.(this);
      }
    },
    chips() {
      return steps.map((s, i) => ({ color: i < this.stepIndex ? 'Green' : 'White', label: s.title, done: i < this.stepIndex }));
    },
  };
  mem = fresh();
  return tracker;
}

const dataOf = obj => structuredClone(Object.fromEntries(Object.entries(obj).filter(([, v]) => typeof v != 'function')));

// ---- Shared geometry for the new worlds ----

export const rect = (minX, minY, maxX, maxY) => ({ minX, minY, maxX, maxY });
export const inRect = (x, y, r) => x >= r.minX && x <= r.maxX && y >= r.minY && y <= r.maxY;

export function mulberry32(seed) {
  let s = seed >>> 0;
  return () => {
    let t = s += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
