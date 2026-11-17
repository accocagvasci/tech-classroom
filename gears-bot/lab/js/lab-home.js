// Missions page: one card per mission, plus the quiz.
import { MISSIONS, progress } from './missions.js?v=4636962f';
import { buildMaze } from './maze.js?v=4636962f';
import { ZONE_COLORS } from './world.js?v=4636962f';
import { THUMBS } from './thumbs.js?v=4636962f';

// Small top-down picture of the maze (same seed, so the same maze)
function mazeThumb(def) {
  const { rows, columns, colWalls, rowWalls } = buildMaze(def.rows, def.columns, def.seed);
  const s = 20, w = columns * s, h = rows * s;
  const Y = r => h - r * s;
  const cell = (r, c, fill) => `<rect x="${c * s}" y="${Y(r + 1)}" width="${s}" height="${s}" fill="${fill}"/>`;
  let d = '';
  colWalls.forEach((row, r) => row.forEach((wall, c) => { if (wall) d += `M${(c + 1) * s} ${Y(r)}V${Y(r + 1)}`; }));
  rowWalls.forEach((row, r) => row.forEach((wall, c) => { if (wall) d += `M${c * s} ${Y(r + 1)}H${(c + 1) * s}`; }));
  return `<svg viewBox="-4 -4 ${w + 8} ${h + 8}" aria-hidden="true">
        <rect width="${w}" height="${h}" fill="#f4f6f5"/>
        ${cell(0, 0, ZONE_COLORS.Green)}${cell(0, columns - 1, ZONE_COLORS.Yellow)}
        ${cell(rows - 1, columns - 1, ZONE_COLORS.Red)}${cell(rows - 1, 0, ZONE_COLORS.Blue)}
        <path d="${d}M0 0H${w}V${h}H0Z" fill="none" stroke="#33434a" stroke-width="2.4" stroke-linecap="square"/>
      </svg>`;
}

const thumbFor = m => (m.world?.type == 'maze' ? mazeThumb(m.world) : THUMBS[m.id] || THUMBS[m.world?.type] || THUMBS.warehouse);

const quizCard = `<a class="mission-card" href="quiz.html">${progress.isDone('quiz') ? '<span class="status done">✓ Done</span>' : ''}<div class="thumb">${THUMBS.quiz}</div>
      <div class="body"><div class="eyebrow">Quiz</div><h2>Robot Lab Quiz</h2><p>28 questions on blocks, sensors, loops and flowcharts. Some are drag and drop.</p></div></a>`;

document.getElementById('missions').innerHTML = MISSIONS.map(m => {
  const status = m.comingSoon ? '<span class="status">Coming soon</span>' : progress.isDone(m.id) ? '<span class="status done">✓ Done</span>' : '';
  const medal = progress.medal?.(m.id);
  const inner = `${status}${medal ? `<span class="status medal ${medal}">${medal[0].toUpperCase() + medal.slice(1)}</span>` : ''}<div class="thumb">${thumbFor(m)}</div>
        <div class="body"><div class="eyebrow">Mission ${m.number}</div><h2>${m.title}</h2><p>${m.summary}</p></div>`;
  return m.comingSoon ? `<div class="mission-card soon">${inner}</div>` : `<a class="mission-card" href="mission.html?m=${m.id}">${inner}</a>`;
}).join('') + quizCard;
