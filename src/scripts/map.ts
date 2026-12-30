// El fondo del sitio: cinco líneas que recorren el contenido, la membrana que separa
// el afuera del adentro y las cañerías. Los recorridos se calculan midiendo el HTML,
// así acompañan a cualquier idioma y ancho de pantalla.
type P = [number, number];
type V = [number, number, number?];
const $ = <T extends Element = HTMLElement>(q: string) => document.querySelector<T>(q)!;
const all = (q: string) => [...document.querySelectorAll<HTMLElement>(q)];

const cv = $<HTMLCanvasElement>('#map');
const x = cv.getContext('2d')!;
const main = $('main');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#00a651', '#f2a900', '#f0303c', '#1e88ff', '#a855d8'];
const STEP = 4; // cada cuántos píxeles se guarda un punto del recorrido
const PAD = 200; // margen del lienzo arriba y abajo, para que nunca se vea su borde al bajar rápido
document.documentElement.classList.add('js');

type Line = { c: string; x: number; pts: P[]; len: number; path: Path2D; shown: number; jog: number };
const lines: Line[] = COLORS.map((c) => ({ c, x: 0, pts: [], len: 0, path: new Path2D(), shown: 0, jog: 0 }));
type Pack = { l: Line; d: number; v: number; once?: boolean; dead?: boolean };
const packs: Pack[] = [];
type Pill = { x: number; y: number; w: number; h: number; ink: string };
let pills: Pill[] = [];
let twigs: { c: string; x: number; y: number; to: number }[] = [];
let W = 0, H = 0, O = 0, MW = 0, wide = false, thick = 12;
const M = [0, 0]; // altura de las dos membranas

/* ---------- recorridos ---------- */
const route = (l: Line, v: V[]) => {
  const p = new Path2D(), pts: P[] = [];
  let left = 0;
  const run = (len: number, at: (d: number) => P) => { let d = left; for (; d <= len; d += STEP) pts.push(at(d)); left = d - len; };
  let a: P = [v[0][0], v[0][1]];
  p.moveTo(...a);
  for (let i = 1; i < v.length; i++) {
    const b = v[i], n = v[i + 1], r = n ? b[2] ?? 0 : 0;
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u: P = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], from = a;
    run(Math.max(0, L - r), (d) => [from[0] + u[0] * d, from[1] + u[1] * d]);
    if (!n) { p.lineTo(b[0], b[1]); break; }
    const N = Math.hypot(n[0] - b[0], n[1] - b[1]) || 1, w: P = [(n[0] - b[0]) / N, (n[1] - b[1]) / N];
    const s: P = [b[0] - u[0] * r, b[1] - u[1] * r];
    p.lineTo(...s);
    p.arcTo(b[0], b[1], b[0] + w[0] * r, b[1] + w[1] * r, r);
    if (r) run((Math.PI / 2) * r, (d) => { const k = d / r; return [s[0] + r * (Math.sin(k) * u[0] + (1 - Math.cos(k)) * w[0]), s[1] + r * (Math.sin(k) * u[1] + (1 - Math.cos(k)) * w[1])]; });
    a = [b[0] + w[0] * r, b[1] + w[1] * r];
  }
  l.path = p; l.pts = pts; l.len = (pts.length - 1) * STEP;
};

const layout = () => {
  const D = Math.min(devicePixelRatio, 2);
  W = document.documentElement.clientWidth; H = innerHeight;
  cv.width = W * D; cv.height = (H + PAD * 2) * D;
  cv.style.width = `${W}px`; cv.style.height = `${H + PAD * 2}px`;
  x.setTransform(D, 0, 0, D, 0, 0);
  const m = main.getBoundingClientRect(), top = m.top;
  O = m.left; MW = m.width; wide = innerWidth >= 1240;
  const box = (e: Element) => { const r = e.getBoundingClientRect(); return { l: r.left - O, r: r.right - O, t: r.top - top, b: r.bottom - top, w: r.width, h: r.height }; };
  const mid = (e: Element) => { const r = document.createRange(); r.selectNodeContents(e); const q = [...r.getClientRects()].find((k) => k.width > 1) ?? e.getBoundingClientRect(); return q.top + q.height / 2 - top; };
  const inside = box($('.inside'));
  M[0] = inside.t; M[1] = inside.b;
  const g = wide ? 26 : MW >= 760 ? 14 : 9;
  thick = wide ? 12 : MW >= 760 ? 7 : 5;
  const L = (i: number) => (wide ? 100 : MW >= 760 ? 34 : 18) + i * g, R = (i: number) => MW - 236 + i * g;
  pills = []; twigs = [];
  const pill = (px: number, y: number, w: number, h: number) => pills.push({ x: px - w / 2, y: y - h / 2, w, h, ink: y > M[1] ? '#111' : '#000' });
  const big = wide ? 30 : MW >= 760 ? 20 : 15;

  if (wide) {
    const turns = all('.turn').map(box), techs = all('.tech'), end = mid($('[data-end]'));
    const jogs = [0.3, 0.52, 0.22, 0.44, 0.34];
    lines.forEach((l, i) => {
      const o = 4 - i, X = box(techs[i]).l, y0 = turns[0].t + 40 + i * g, y1 = turns[1].t + 40 + o * g, y2 = turns[2].t + 40 + i * g, y3 = end - 2 * g + o * g;
      const out = 24 + o * g, inn = 24 + i * g, J = M[0] * jogs[i];
      l.x = X; l.jog = J;
      // la última baja derecha para dejarle lugar al cambio de idioma
      route(l, [...(i < 4 ? [[X + 76, -10], [X + 76, J, 24], [X, J, 24]] : [[X, -10]]) as [number, number, number?][], [X, y0, inn], [L(i), y0, out], [L(i), y1, out], [R(i), y1, inn], [R(i), y2, inn], [L(i), y2, out], [L(i), y3, out], [330, y3]]);
      techs[i].querySelectorAll('svg').forEach((s) => { const b = box(s); twigs.push({ c: l.c, x: X, y: (b.t + b.b) / 2, to: b.l - 4 }); });
    });
    pill(330, end, big, 4 * g + big);
    all('.steps li').forEach((s) => pill(box(s).l + 10, turns[1].t + 40 + 2 * g, 22, 4 * g + 30));
  } else {
    const e = box($('.entry')), end = mid($('#contact h2'));
    lines.forEach((l, i) => {
      const y = e.t + 50 + i * g;
      l.x = L(i); l.jog = y;
      route(l, [[MW + O + 10, y], [L(i), y, 14 + (4 - i) * g], [L(i), end]]);
    });
    pill(L(2), end, 4 * g + big, big);
  }
  for (const s of all('[data-st]')) {
    if (wide && s.dataset.only) continue;
    const y = mid(s), at = wide && s.closest('.right') ? R : L;
    for (const part of s.dataset.st!.split(',')) { const [a, b = a] = part.split('-').map(Number); pill((at(a) + at(b)) / 2, y, (b - a) * g + big, big); }
  }

  busy.clear(); used.clear(); pipes.length = 0;
  for (const e of all('.inside :is(h2, h3, p, li, img, svg), .stops, .track, .systems')) { const b = box(e); if (b.w > 2 && !e.parentElement!.closest('.stops, .track, .systems')) block(b.l - 16, b.t - 16, b.r + 16, b.b + 16); }
  for (const l of lines) for (let i = 0; i < l.pts.length; i += 4) { const [a, b] = l.pts[i]; block(a - 14, b - 14, a + 14, b + 14); }
  const n = MW < 760 ? 0 : Math.min(20, Math.round((W * H) / 140000));
  for (let i = 0; i < n; i++) pipes.push(born());
};

/* ---------- membrana ---------- */
let mouse: P | null = null;
let hits: { m: number; x: number; t: number; a: number }[] = [];
// el mouse la empuja desde el lado del que viene; si se estira de más, se suelta y vuelve como resorte
const el = [0, 1].map(() => ({ s: 0, v: 0, x: 0, side: 0 }));
const rest = (m: number, X: number, t: number) => { const k = wide ? 1 : 0.6; return M[m] + 20 * k * Math.sin(X * 0.0052 + t * 0.7) + 9 * k * Math.sin(X * 0.013 - t * 1.1); };
const memb = (m: number, X: number, t: number) => {
  const e = el[m];
  let y = rest(m, X, t) + e.s * Math.exp(-((X - e.x) ** 2) / 11000);
  for (const h of hits) if (h.m === m) { const a = t - h.t, q = Math.abs(X - h.x); y += h.a * Math.min(1, a * 8) * Math.exp(-a * 2.4 - q / 120) * Math.sin(q * 0.045 - a * 9); }
  return y;
};
const push = (t: number, dt: number) => el.forEach((e, m) => {
  let to = 0, hold = false;
  if (mouse) {
    const d = mouse[1] + scrollY - rest(m, mouse[0], t);
    e.side ||= d < 0 ? -1 : 1;
    let p = 26 - e.side * d;
    if (p > 92) { if (Math.abs(e.s) < 20 && p < 400) e.v -= e.side * 420; e.side *= -1; p = 0; }
    if (p > 0) { hold = true; to = -e.side * p; }
    if (hold) e.x += (mouse[0] - e.x) * (Math.abs(e.s) < 2 ? 1 : 1 - Math.exp(-dt * 16));
    else if (Math.abs(e.s) < 2) e.x = mouse[0];
  } else e.side = 0;
  for (let k = 0; k < 4; k++) { e.v += ((to - e.s) * (hold ? 520 : 170) - e.v * (hold ? 40 : 6.5)) * (dt / 4); e.s += (e.v * dt) / 4; }
});

/* ---------- cañerías ---------- */
type Pipe = { t: P[]; d: number; c: string; max: number; end: boolean; a: number };
const G = 22, DIR: P[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const busy = new Set<string>(), used = new Set<string>(), pipes: Pipe[] = [];
const block = (l: number, t: number, r: number, b: number) => { for (let i = Math.floor(l / G); i <= r / G; i++) for (let j = Math.floor(t / G); j <= b / G; j++) busy.add(`${i},${j}`); };
const free = ([a, b]: P) => a * G > -O && (a + 1) * G < W - O && b * G > M[0] + 70 && b * G < M[1] - 90 && !busy.has(`${a},${b}`) && !used.has(`${a},${b}`);
const born = (): Pipe => {
  let c: P = [0, 0], k = 0;
  do c = [Math.floor((Math.random() * W - O) / G), Math.floor((scrollY - 100 + Math.random() * (H + 200)) / G)]; while (!free(c) && k++ < 60);
  return { t: k < 60 ? [c] : [], d: (Math.random() * 4) | 0, c: COLORS[(Math.random() * 5) | 0], max: 25 + Math.random() * 45, end: false, a: 1 };
};
const grow = (p: Pipe, i: number) => {
  const e = p.t.at(-1);
  if (!e) { pipes[i] = born(); return; }
  if (p.end || Math.abs(e[1] * G - scrollY - H / 2) > H * 1.6) { p.a -= 0.03; if (p.a <= 0) { p.t.forEach((q) => used.delete(q.join())); pipes[i] = born(); } return; }
  const next = (d: number): P => [e[0] + DIR[d][0], e[1] + DIR[d][1]];
  const ok = [p.d, (p.d + 1) % 4, (p.d + 3) % 4].filter((d) => free(next(d)));
  if (!ok.length || p.t.length > p.max) { p.end = true; return; }
  p.d = ok.includes(p.d) && Math.random() < 0.84 ? p.d : ok[(Math.random() * ok.length) | 0];
  const q = next(p.d); p.t.push(q); used.add(q.join());
};

/* ---------- dibujo ---------- */
const poly = (p: P[], r: number) => { x.beginPath(); x.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) x.arcTo(...p[i], ...p[i + 1], r); x.lineTo(...p.at(-1)!); x.stroke(); };
const capsule = (X: number, y: number, w: number, h: number) => { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(X, y, w, h, Math.min(w, h) / 2); x.fill(); x.stroke(); };
const skin = (m: number, t: number, out: string, inn: string, gaps: P[]) => {
  const s0 = wide ? 1 : 0.75, dot = 4.6 * s0;
  for (let X = -O - 20; X < W - O + 20; X += 13 * s0) {
    if (gaps.some(([a, b]) => X > a && X < b)) continue;
    const y = memb(m, X, t), s = Math.sin(X * 0.7 + t * 2) * 1.6, w = Math.sin(X + t) * 2;
    x.strokeStyle = '#8a8a8a'; x.lineWidth = 1.5; x.beginPath();
    x.moveTo(X, y - 13 * s0 + s); x.lineTo(X + w, y - 2); x.moveTo(X, y + 13 * s0 + s); x.lineTo(X - w, y + 2); x.stroke();
    x.fillStyle = out; x.beginPath(); x.arc(X, y - 15 * s0 + s, dot, 0, 7); x.fill();
    x.fillStyle = inn; x.beginPath(); x.arc(X, y + 15 * s0 + s, dot, 0, 7); x.fill();
  }
};
const pores = (m: number, t: number, at: number[]) => { x.strokeStyle = '#111'; x.lineWidth = wide ? 5 : 3.5; const w = wide ? 12 : 8, h = wide ? 64 : 44; for (const X of at) capsule(X - w / 2, memb(m, X, t) - h / 2, w, h); };

let last = 0, tick = 0;
const draw = (n: number) => {
  const t = n / 1000, dt = Math.min(0.05, Math.max(0, t - last)), sy = scrollY;
  last = t;
  if (!calm) push(t, dt);
  hits = hits.filter((h) => t - h.t < 2);
  cv.style.transform = `translateY(${sy - PAD}px)`;
  x.clearRect(0, 0, W, H + PAD * 2);
  x.save(); x.translate(O, PAD - sy);
  const lo = sy - PAD, hi = sy + H + PAD, sees = (y: number, r = 120) => y > lo - r && y < hi + r;
  if (hi > M[0] - 120 && lo < M[1] + 120) {
    x.fillStyle = '#000'; x.beginPath();
    const a = sees(M[0], 0), b = sees(M[1], 0), l = -O - 10, r = W - O + 10;
    if (a) for (let X = l; X <= r; X += 8) x.lineTo(X, memb(0, X, t)); else { x.lineTo(l, Math.max(M[0], lo)); x.lineTo(r, Math.max(M[0], lo)); }
    if (b) for (let X = r; X >= l; X -= 8) x.lineTo(X, memb(1, X, t)); else { x.lineTo(r, Math.min(M[1], hi)); x.lineTo(l, Math.min(M[1], hi)); }
    x.fill();
  }
  tick += dt;
  if (tick > 0.08) { tick = 0; pipes.forEach(grow); }
  x.lineCap = 'round';
  for (const p of pipes) {
    if (p.t.length < 2) continue;
    const q = p.t.map(([a, b]): P => [a * G + 11, b * G + 11]), e = q.at(-1)!;
    x.globalAlpha = p.a; x.strokeStyle = '#3d3d3d'; x.lineWidth = 2.5; poly(q, 9);
    x.fillStyle = p.c; x.fillRect(e[0] - 4, e[1] - 4, 8, 8);
  }
  x.globalAlpha = 1;

  const seen = calm ? Infinity : sy + H * 0.96;
  for (const w of twigs) if (w.y - 20 < seen && sees(w.y)) { x.strokeStyle = w.c; x.lineWidth = 4; poly([[w.x, w.y - 26], [w.x, w.y], [w.to, w.y]], 12); }
  for (const l of lines) {
    let k = l.pts.length - 1;
    while (k > 0 && l.pts[k][1] > seen) k--;
    l.shown += (k * STEP - l.shown) * (calm ? 1 : 0.07);
    x.strokeStyle = l.c; x.lineWidth = thick; x.lineCap = 'butt';
    x.setLineDash([l.shown + STEP, 1e5]); x.stroke(l.path); x.setLineDash([]); x.lineCap = 'round';
  }
  const out = wide ? 13 : 0, first = lines[0].x, final = lines[4];
  const rail: P = wide ? [74, 230] : [first - 14, final.x + 14];
  if (sees(M[0])) { skin(0, t, '#111', '#fff', wide ? lines.map((l): P => [l.x - 23, l.x + 23]) : [rail]); pores(0, t, wide ? lines.flatMap((l) => [l.x - out, l.x + out]) : [rail[0] + 3, rail[1] - 3]); }
  if (sees(M[1])) { skin(1, t, '#fff', '#111', [rail]); pores(1, t, wide ? [82, 222] : [rail[0] + 3, rail[1] - 3]); }

  for (const p of packs) {
    const at = (d: number) => p.l.pts[Math.max(0, Math.min(p.l.pts.length - 1, (d / STEP) | 0))], o = at(p.d);
    if (!calm) p.d += p.v * dt;
    if (p.once && at(p.d)[1] > goal) { p.dead = true; continue; }
    if (p.d > p.l.len) { if (p.once) p.dead = true; else p.d = 0; continue; }
    if (p.d < 0 || (!p.once && p.d > p.l.shown)) continue;
    const q = at(p.d);
    if (p.once) p.l.shown = Math.max(p.l.shown, p.d); // la línea se dibuja junto con el dato
    for (const m of [0, 1]) if (o[1] < M[m] && q[1] >= M[m] && sees(M[m])) hits.push({ m, x: q[0], t, a: wide ? 6 : 3 });
    if (q[1] < lo || q[1] > hi) continue;
    x.fillStyle = '#fff'; x.beginPath(); x.arc(q[0], q[1], thick * (p.once ? 0.46 : 0.3), 0, 7); x.fill();
  }
  for (let i = packs.length; i--;) if (packs[i].dead) packs.splice(i, 1);
  x.lineWidth = wide ? 5 : 3;
  for (const s of pills) if (s.y < seen && sees(s.y)) { x.strokeStyle = s.ink; capsule(s.x, s.y, s.w, s.h); }
  x.restore();
};
const loop = (n: number) => { draw(n); requestAnimationFrame(loop); };

/* ---------- interacción ---------- */
let goal = 0, ride = 0;
for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, () => { ride = 0; }, { passive: true });
$('.go').addEventListener('click', (e) => {
  // manda datos por las líneas y la página baja con ellos hasta el trabajo
  e.preventDefault();
  const work = $('#work'), y = work.getBoundingClientRect().top + scrollY, from = scrollY, to = y - H * (wide ? 0.3 : 0.15);
  goal = y + 30;
  work.focus({ preventScroll: true });
  if (calm) { scrollTo(0, to); return; }
  const far = Math.max(1, (to - from) / 1000), time = 1900 + far * 800;
  for (const l of lines) for (let k = 0; k < 4; k++) packs.push({ l, d: (wide ? Math.max(0, l.jog - 60) : 0) - k * 26, v: 620 * Math.max(1, far * 0.8), once: true });
  const id = (ride = performance.now());
  const step = (n: number) => {
    if (ride !== id) return;
    const k = Math.min(1, Math.max(0, (n - id - 300) / time)), z = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
    scrollTo(0, from + (to - from) * z);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});
/* ---------- sistemas, de costado ---------- */
for (const sys of all('.systems')) {
  const items = [...sys.children] as HTMLElement[], head = sys.previousElementSibling!, fams = [...head.querySelectorAll<HTMLElement>('a')], [prev, next] = head.querySelectorAll<HTMLButtonElement>('.move button');
  const slide = (left: number) => sys.scrollTo({ left, behavior: calm ? 'auto' : 'smooth' });
  const spot = (e: HTMLElement) => e.offsetLeft - items[0].offsetLeft;
  fams.forEach((a, f) => a.addEventListener('click', (e) => { e.preventDefault(); slide(spot(items.find((k) => +k.dataset.f! === f)!)); mark(f); }));
  [prev, next].forEach((b, i) => b.addEventListener('click', () => { const w = items[0].offsetWidth; slide((Math.round(sys.scrollLeft / w) + (i ? 1 : -1) * Math.max(1, Math.floor(sys.clientWidth / w))) * w); }));
  const mark = (f: number) => fams.forEach((a, i) => (i === f ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const where = () => {
    const end = sys.scrollWidth - sys.clientWidth - 2, X = sys.scrollLeft;
    prev.disabled = X < 2; next.disabled = X >= end;
  };
  sys.addEventListener('scroll', where, { passive: true });
  if (fams.length) sys.addEventListener('scrollend', () => {
    // al final entran varias familias juntas: se respeta la que se eligió si está a la vista
    const on = fams.findIndex((a) => a.hasAttribute('aria-current')), first = items.find((k) => spot(k) >= sys.scrollLeft - 20)!, atEnd = next.disabled;
    const seen = items.some((k) => +k.dataset.f! === on && spot(k) >= sys.scrollLeft - 20);
    if (!(atEnd && seen)) mark(atEnd ? +items.at(-1)!.dataset.f! : +first.dataset.f!);
  });
}

/* ---------- proyecto final, de costado ---------- */
const stops = $('.stops'), track = $('.track'), links = all('.stops a');
let at = 0;
const show = (i: number) => track.scrollTo({ left: i * track.clientWidth, behavior: calm ? 'auto' : 'smooth' });
links.forEach((a, i) => {
  a.addEventListener('click', (e) => { e.preventDefault(); show(i); });
  a.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; const n = d && links[i + d]; if (n) { e.preventDefault(); n.focus(); show(i + d); } });
});
track.addEventListener('scroll', () => {
  const i = Math.round(track.scrollLeft / track.clientWidth);
  if (i === at) return;
  links[at].removeAttribute('aria-current');
  links[(at = i)].setAttribute('aria-current', 'true');
  const li = links[i].parentElement!;
  stops.scrollTo({ left: li.offsetLeft - (stops.clientWidth - li.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  track.querySelectorAll('video').forEach((v) => v.pause());
}, { passive: true });
for (const a of track.querySelectorAll<HTMLAnchorElement>('a.play')) a.addEventListener('click', (e) => {
  e.preventDefault();
  const v = Object.assign(document.createElement('video'), { src: a.href, controls: true, autoplay: true, playsInline: true });
  v.setAttribute('aria-label', a.getAttribute('aria-label')!);
  const box = document.createElement('div'); box.className = 'play'; box.append(v); a.replaceWith(box); v.focus();
});

const copy = $<HTMLButtonElement>('[data-copy]'), label = copy.textContent!;
copy.addEventListener('click', async () => {
  await navigator.clipboard.writeText(copy.dataset.copy!);
  copy.textContent = $('[role=status]').textContent = copy.dataset.done!;
  setTimeout(() => { copy.textContent = label; }, 2000);
});
// hasta qué sección llega cada visita, una vez por sección; si bloquean GoatCounter no pasa nada
const seen = new IntersectionObserver((es) => es.forEach((e) => {
  const gc = (window as any).goatcounter;
  if (!e.isIntersecting || !gc?.count) return;
  seen.unobserve(e.target);
  gc.count({ path: `section-${e.target.id}`, title: `Llegó a ${e.target.id}`, event: true });
}), { rootMargin: '-45% 0px -45% 0px' });
for (const id of ['work', 'process', 'usm', 'education', 'contact']) seen.observe(document.getElementById(id)!);

addEventListener('pointermove', (e) => { mouse = e.pointerType === 'mouse' ? [e.clientX - O, e.clientY] : null; }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { mouse = null; });

const start = () => {
  layout();
  lines.forEach((l, i) => { for (let k = 0; k < 9; k++) packs.push({ l, d: l.len * (k / 9) + i * 170, v: 95 + i * 9 }); });
  let queued = 0;
  const again = () => { cancelAnimationFrame(queued); queued = requestAnimationFrame((n) => { layout(); draw(n); }); };
  new ResizeObserver(again).observe(main);
  addEventListener('resize', again);
  addEventListener('resize', () => { track.scrollLeft = at * track.clientWidth; });
  if (calm) { addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true }); requestAnimationFrame(draw); } else requestAnimationFrame(loop);
};
document.fonts.ready.then(start);
