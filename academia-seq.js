(() => {
  const root = document.querySelector('[data-atl-build]');
  if (!root) return;

  /* ---------- Etapas ---------- */
  const STAGES = [
    ['Retícula', 'Una malla de 17 × 4 módulos ordena todo el conjunto.'],
    ['Módulo', 'Cada celda de la malla es un módulo cuadrado que se repite.'],
    ['Volumen', 'La malla se ocupa por completo.'],
    ['Patio central', 'Tres crujías se liberan para abrir el patio central.'],
    ['Vacíos', 'Se retiran módulos para formar patios entre los volúmenes.'],
    ['Paisaje', 'Los vacíos se convierten en jardines.'],
    ['NUCLEO', 'Los módulos construidos alojan el programa de la academia.'],
    ['Conjunto', 'El edificio se asienta entre las canchas de entrenamiento.']
  ];
  const STAGE_MS = 3200;

  /* ---------- Geometría (unidades: 1 módulo = 40) ---------- */
  const M = 40, COLS = 17, ROWS = 4;
  // Patrones leídos de los dibujos (# = módulo construido)
  const P4 = ['#######...#######', '#######...#######', '#######...#######', '#######...#######'];
  const P5 = ['#######...#####..', '..........#####..', '#######........##', '#######...###..##'];
  const P6 = ['##.####...#####..', '..........###....', '##.####........##', '##.####...###..##'];

  /* ---------- Utilidades SVG ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const svg = root.querySelector('.atl-build__svg');
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(n);
    return n;
  };
  const g = (cls) => el('g', { class: cls || '' });
  const f = (n) => Math.round(n * 10) / 10;
  const rectD = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
  const draw = (parent, d, cls, delay) =>
    el('path', { d, class: `atl-build__draw d ${cls}`, pathLength: 1, style: `--d:${f(delay * 100) / 100}` }, parent);

  let seed = 7;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // Símbolo de árbol: contorno lobulado
  const treeD = (cx, cy, r) => {
    const n = 7 + Math.floor(rnd() * 4), rot = rnd() * Math.PI;
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = rot + (i / n) * Math.PI * 2, am = rot + ((i - .5) / n) * Math.PI * 2;
      const px = cx + Math.cos(a) * r * .82, py = cy + Math.sin(a) * r * .82;
      if (i === 0) { d += `M${f(px)} ${f(py)}`; continue; }
      d += `Q${f(cx + Math.cos(am) * r * 1.18)} ${f(cy + Math.sin(am) * r * 1.18)} ${f(px)} ${f(py)}`;
    }
    // ramas internas
    for (let i = 0; i < 3; i++) {
      const a = rnd() * Math.PI * 2;
      d += `M${f(cx)} ${f(cy)}L${f(cx + Math.cos(a) * r * .5)} ${f(cy + Math.sin(a) * r * .5)}`;
    }
    return d;
  };

  /* ---------- Capas ---------- */
  const L = {
    turf: g(), field: g(), site: g(), module: g(), mass: g(), tree: g(),
    plan: g(), solid: g(), col: g()
  };

  // Conjunto (coordenadas del plano general, giradas 90° y llevadas a la malla)
  const K = M / 11.15;
  const O = (xo, yo) => [(yo - 76.5) * K, (528 - xo - 297) * K];
  const ORect = (x1, y1, x2, y2) => { const [ax, ay] = O(x2, y1), [bx, by] = O(x1, y2); return [ax, ay, bx - ax, by - ay]; };

  const fields = [];
  for (const [x1, x2] of [[89, 177], [240, 330], [333, 425]])
    for (const [y1, y2] of [[31, 175], [177, 320]]) fields.push(ORect(x1, y1, x2, y2));

  fields.forEach(([x, y, w, h], i) => {
    const base = .9 + i * .12;
    for (let s = 0; s < 12; s += 2) el('rect', { x: f(x + s * w / 12), y: f(y), width: f(w / 12), height: f(h), class: 'atl-build__turf' }, L.turf);
    const m = w * .035, X = x + m, Y = y + m, Lw = w - 2 * m, Wh = h - 2 * m, cy = Y + Wh / 2;
    const u = Lw / 105, v = Wh / 68;
    let d = rectD(X, Y, Lw, Wh) + `M${f(X + Lw / 2)} ${f(Y)}v${f(Wh)}`;
    const cr = 9.15 * u;
    d += `M${f(X + Lw / 2 + cr)} ${f(cy)}a${f(cr)} ${f(cr)} 0 1 0 ${f(-2 * cr)} 0a${f(cr)} ${f(cr)} 0 1 0 ${f(2 * cr)} 0`;
    for (const side of [0, 1]) {
      const sx = side ? X + Lw : X, dir = side ? -1 : 1;
      d += `M${f(sx)} ${f(cy - 20.16 * v)}h${f(dir * 16.5 * u)}v${f(40.32 * v)}h${f(-dir * 16.5 * u)}`;
      d += `M${f(sx)} ${f(cy - 9.16 * v)}h${f(dir * 5.5 * u)}v${f(18.32 * v)}h${f(-dir * 5.5 * u)}`;
    }
    draw(L.field, d, 'atl-build__field', base);
  });

  // Anexo, plaza de acceso y andadores
  draw(L.site, rectD(...ORect(186, 29, 208, 67)), 'atl-build__site', 1.0);
  draw(L.site, rectD(...ORect(212, 32, 222, 52)), 'atl-build__site', 1.1);
  draw(L.site, rectD(...ORect(186, 268, 233, 320)), 'atl-build__site', 1.2);
  {
    const [x1, y1] = O(236, 25), [x2, y2] = O(236, 322);
    draw(L.site, `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, 'atl-build__site', 1.3);
    const [x3, y3] = O(182, 25), [x4, y4] = O(182, 322);
    draw(L.site, `M${f(x3)} ${f(y3)}L${f(x4)} ${f(y4)}`, 'atl-build__site', 1.3);
  }

  // Arbolado perimetral
  const ptrees = [];
  [88, 100, 112, 125, 137, 150, 162, 173, 184, 197, 248, 260, 272, 285, 298, 312, 323, 336, 372, 385, 397, 410]
    .forEach(x => ptrees.push([x, 19]));
  [25, 45, 66, 78, 100, 110, 121, 135, 155, 186, 205, 216, 228, 238, 248, 272].forEach(y => ptrees.push([441, y]));
  [[213, 294], [301, 314], [315, 316], [329, 313], [232, 40], [233, 50], [230, 60]].forEach(p => ptrees.push(p));
  ptrees.forEach(([xo, yo], i) => {
    const [x, y] = O(xo, yo);
    draw(L.site, treeD(x, y, 20 + rnd() * 6), 'atl-build__ptree', 1.4 + i * .025);
  });

  // Módulos, volumen y columnas
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = c * M, y = r * M, dly = c * .045 + r * .03;
    draw(L.module, rectD(x + 3, y + 3, M - 6, M - 6), 'atl-build__module', dly);
    const out = P4[r][c] === '.' ? 4 : P5[r][c] === '.' ? 5 : P6[r][c] === '.' ? 6 : 0;
    el('rect', {
      x: x + 2.5, y: y + 2.5, width: M - 5, height: M - 5,
      class: `atl-build__mass d${out ? ' atl-build__mass--out' + out : ''}`,
      style: `--d:${f(dly * 100) / 100}`
    }, L.mass);
  }
  for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLS; c++)
    el('rect', { x: c * M - 1.6, y: r * M - 1.6, width: 3.2, height: 3.2, class: 'atl-build__col d', style: `--d:${f(((COLS - c) / COLS + (ROWS - r) / ROWS) / 2 * .5 * 100) / 100}` }, L.col);

  // Paisaje: franja de jardineras y árboles en los vacíos
  draw(L.tree, rectD(0, -26, 350, 15) + Array.from({ length: 17 }, (_, i) => `M${20 + i * 20} -26v15`).join(''), 'atl-build__strip', .1);
  const path = new Set(['1,0', '1,1', '1,8', '2,8', '1,9', '2,9', '0,8', '3,8']);
  let ti = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (P6[r][c] !== '.' || path.has(`${r},${c}`)) continue;
    const n = 1 + Math.floor(rnd() * 3);
    for (let k = 0; k < n; k++) {
      const rad = 6 + rnd() * 8;
      draw(L.tree, treeD(c * M + rad + rnd() * (M - 2 * rad), r * M + rad + rnd() * (M - 2 * rad), rad), 'atl-build__tree', .15 + (ti++) * .02);
    }
  }

  // Elementos sólidos: barras, escalera helicoidal y escaleras en planta
  const solid = (d, stage, delay) => el('path', { d, class: `atl-build__solid atl-build__solid--s${stage} d`, style: `--d:${delay}` }, L.solid);
  solid(rectD(6, 69, 32, 9), 6, .5);
  solid(rectD(205, 69, 33, 9), 6, .6);
  solid(rectD(562, 41, 38, 7), 6, .7);
  solid('M523 47h22a14 14 0 1 1-10 4.2H523Z', 6, .8);
  solid('M44 146h36v14H26Z', 7, .9);
  solid('M120 146h36l17 14h-53Z', 7, 1);

  // Programa: muros, divisiones y mobiliario en módulos construidos
  const special = { '0,10': 'class', '0,11': 'class', '2,15': 'aud', '2,16': 'aud', '3,15': 'aud', '3,16': 'aud' };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (P6[r][c] !== '#') continue;
    const x = c * M, y = r * M, dly = .1 + c * .05 + r * .03;
    const right = c + 1 < COLS && P6[r][c + 1] === '#', bottom = r + 1 < ROWS && P6[r + 1][c] === '#';
    const left = c > 0 && P6[r][c - 1] === '#', top = r > 0 && P6[r - 1][c] === '#';
    // muros sólo en el perímetro de cada bloque
    let w = '';
    if (!top) w += `M${x} ${y}h${M}`;
    if (!bottom) w += `M${x} ${y + M}h${M}`;
    if (!left) w += `M${x} ${y}v${M}`;
    if (!right) w += `M${x + M} ${y}v${M}`;
    if (w) draw(L.plan, w, 'atl-build__wall', dly);

    const kind = special[`${r},${c}`];
    let p = '', fu = '';
    if (kind === 'class') {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) fu += `M${x + 6 + i * 8} ${y + 10 + j * 7}h5`;
      p += `M${x} ${y + 34}h${M}`;
    } else if (kind === 'aud') {
      if (r === 3) for (let i = 0; i < 6; i++) fu += `M${x + 4} ${y + 4 + i * 4}h${M - 8}`;
      else p += `M${x} ${y + 14}h${M - 12}M${x + 10} ${y}v14`;
    } else {
      const t = Math.floor(rnd() * 4);
      if (t === 0) p += `M${x + 18} ${y}v14M${x + 18} ${y + 22}v18M${x} ${y + 20}h12`;
      else if (t === 1) p += `M${x} ${y + 15}h${M}M${x + 13} ${y}v15M${x + 27} ${y}v15`;
      else if (t === 2) p += `M${x + 20} ${y}v24h20`;
      else fu += `M${x + 14} ${y + 14}h12v12h-12ZM${x + 10} ${y + 18}v4M${x + 30} ${y + 18}v4`;
    }
    if (p) draw(L.plan, p, 'atl-build__part', dly + .25);
    if (fu) draw(L.plan, fu, 'atl-build__furn', dly + .45);
  }

  /* ---------- Cámara ---------- */
  const VIEW_BUILDING = { x: -24, y: -40, w: 728, h: 220 };
  const VIEW_SITE = (() => {
    const pts = [];
    fields.forEach(([x, y, w, h]) => pts.push([x, y], [x + w, y + h]));
    ptrees.forEach(([xo, yo]) => pts.push(O(xo, yo)));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pad = 40;
    const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad;
    return { x, y, w: Math.max(...xs) + pad - x, h: Math.max(...ys) + pad - y };
  })();

  const fit = (b) => {
    const r = svg.getBoundingClientRect(), a = (r.width || 16) / (r.height || 9);
    let { x, y, w, h } = b;
    if (w / h < a) { const nw = h * a; x -= (nw - w) / 2; w = nw; }
    else { const nh = w / a; y -= (nh - h) / 2; h = nh; }
    return { x, y, w, h };
  };
  let cam = null, camTarget = VIEW_BUILDING, camRaf = 0;
  const setVB = (v) => svg.setAttribute('viewBox', `${f(v.x)} ${f(v.y)} ${f(v.w)} ${f(v.h)}`);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moveCamera = (target, ms) => {
    camTarget = target;
    const to = fit(target), from = cam || to;
    cancelAnimationFrame(camRaf);
    if (reduce || !ms) { cam = to; setVB(cam); return; }
    const t0 = performance.now();
    const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / ms), e = ease(t);
      cam = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e, h: from.h + (to.h - from.h) * e };
      setVB(cam);
      if (t < 1) camRaf = requestAnimationFrame(tick);
    };
    camRaf = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => { cancelAnimationFrame(camRaf); cam = fit(camTarget); setVB(cam); }).observe(svg);

  /* ---------- Controlador ---------- */
  const countEl = root.querySelector('.atl-build__count');
  const titleEl = root.querySelector('.atl-build__title');
  const textEl = root.querySelector('.atl-build__text');
  const playBtn = document.createElement('button');
  const stepsEl = root.querySelector('.atl-build__steps');
  const ICON_PAUSE = '<svg viewBox="0 0 16 16"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>';

  const stepBtns = STAGES.map(([name], i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'atl-build__step';
    b.setAttribute('aria-label', `Etapa ${i + 1}: ${name}`);
    b.addEventListener('click', () => { pause(); go(i + 1); });
    li.appendChild(b); stepsEl.appendChild(li);
    return b;
  });

  let stage = 0, timer = 0, playing = false;
  const svgClasses = (n) => { for (let i = 1; i <= 8; i++) svg.classList.toggle('is-s' + i, i <= n); };

  function go(n) {
    const prev = stage;
    stage = n;
    svgClasses(n);
    if ((n === 8) !== (prev === 8)) moveCamera(n === 8 ? VIEW_SITE : VIEW_BUILDING, 2400);
    countEl.textContent = `${String(n).padStart(2, '0')} / 08`;
    titleEl.textContent = n ? STAGES[n - 1][0] : 'Academia Atlas';
    textEl.textContent = n ? STAGES[n - 1][1] : '';
    stepBtns.forEach((b, i) => {
      b.classList.toggle('is-done', i + 1 < n);
      b.classList.toggle('is-current', i + 1 === n);
      b.toggleAttribute('aria-current', i + 1 === n);
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    if (stage >= 8) { pause(); return; }
    timer = setTimeout(() => { go(stage + 1); schedule(); }, stage === 0 ? 300 : STAGE_MS);
  }
  function play() {
    if (stage >= 8) go(0);
    playing = true; playBtn.innerHTML = ICON_PAUSE; playBtn.setAttribute('aria-label', 'Pausar');
    schedule();
  }
  function pause() {
    playing = false; clearTimeout(timer);
    playBtn.innerHTML = ICON_PLAY; playBtn.setAttribute('aria-label', 'Reproducir');
  }

  playBtn.remove();playing=false;clearTimeout(timer);
  let cur=1;
  const setN=n=>{cur=n;go(n);playing=false;clearTimeout(timer)};
  cam=fit(VIEW_BUILDING);setVB(cam);go(1);playing=false;clearTimeout(timer);
  root.querySelector('[data-atl-build-replay]').addEventListener('click',e=>{e.stopImmediatePropagation();moveCamera(VIEW_BUILDING,0);setN(1)},true);
  stepBtns.forEach((b,k)=>b.addEventListener('click',()=>{cur=k+1},true));
  if(window.ResizeObserver)new ResizeObserver(()=>{if(svg.clientHeight>0){cam=fit(VIEW_BUILDING);setVB(cam);moveCamera(VIEW_BUILDING,0);go(cur)}}).observe(svg);
  const host=root.closest('.acr-seq')||root;
  svg.classList.add('is-hold');host.__seq={step:d=>{svg.classList.remove('is-hold');const n=cur+d;if(n<1||n>8)return false;setN(n);return true},enter:n=>{const first=n<1;n=Math.max(1,n);if(n===1)moveCamera(VIEW_BUILDING,0);clearTimeout(host.__t);svg.classList.add('is-hold');setN(n);if(first&&!reduce)host.__t=setTimeout(()=>svg.classList.remove('is-hold'),900);else svg.classList.remove('is-hold')}};
})();