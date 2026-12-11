/* Atlas FC · Academia 2.0 — secuencia constructiva montada sobre la vista aérea.
   Desktop: foto horizontal 1920×1079. Móvil (≤767px): foto vertical 1792×2400 con su propio trazo. */
(() => {
  const root = document.querySelector('[data-atl-ov]');
  if (!root) return;
  const STAGES = [
    ['Retícula', 'Una malla de 17 × 4 módulos ordena todo el conjunto.'],
    ['Módulo', 'Cada celda de la malla es un módulo cuadrado que se repite.'],
    ['Volumen', 'La malla se ocupa por completo.'],
    ['Patio central', 'Se quitan tres franjas del edificio para dejar el patio al centro.'],
    ['Vacíos', 'Se retiran módulos para formar patios entre los volúmenes.'],
    ['Paisaje', 'Los vacíos se convierten en jardines y pérgolas.'],
    ['Conjunto', 'El edificio se asienta entre las canchas de entrenamiento.']
  ];
  /* Estados internos: 0 foto, 1-6 secuencia, 8 conjunto, 9 ficha (el 7 se omite) */
  const SEQ = [0, 1, 2, 3, 4, 5, 6, 8, 9];
  const nxt = (n, d) => SEQ[SEQ.indexOf(n) + d];
  const COLS = 17, ROWS = 4;
  const C4 = '#######...#######';
  /* Ejes y patrones medidos sobre cada foto: los claros no son idénticos */
  const GEO = {
    d: {
      IW: 2400, IH: 1792, s: .915, src: 'assets/aca-aerea-horizontal.avif',
      FULL: { x: 192, y: 274, w: 2017, h: 1313 },
      XS: [387.2, 469.5, 551.9, 633.3, 714.7, 797.1, 879.4, 961.8, 1040.5, 1119.2, 1200.6, 1282, 1365.3, 1452.2, 1534.6, 1616, 1698.4, 1788], YS: [754, 835.5, 917.8, 1000.2, 1085.3],
      P4: [C4, C4, C4, C4],
      P5: ['#######...#####..', '..........#####..', '#######........##', '#######...###..##'],
      P6: ['##.####...#####..', '..........###....', '##.####........##', '##.####...###..##'],
      SLATS: ['0,8', '1,8', '2,8', '3,8', '1,0', '1,5', '1,6', '1,13', '1,14', '1,15', '1,16', '2,13', '3,1', '3,2', '3,3', '3,4', '3,5', '3,10'],
      SITE: [
        ['M356 150H1158V694H356ZM756 150V694M826 418a70 70 0 1 0 -140 0a70 70 0 1 0 140 0', .2],
        ['M1215 152H2043V695H1215ZM1623 152V695M1695 420a72 72 0 1 0 -144 0a72 72 0 1 0 144 0', .3],
        ['M356 258H483V576H356M356 345H397V488H356M1158 258H1030V576H1158M1158 347H1117V491H1158M1215 260H1345V582H1215M1215 347H1258V491H1215M2043 260H1911V582H2043M2043 347H1998V493H2043', .45],
        ['M363 1144H1168V1635H363ZM767 1144V1635M837 1388a70 70 0 1 0 -140 0a70 70 0 1 0 140 0M1202 1144H2024V1635H1202ZM1609 1144V1635M1679 1388a70 70 0 1 0 -140 0a70 70 0 1 0 140 0', .6],
        ['M363 1240H490V1535H363M363 1321H406V1453H363M1168 1242H1041V1537H1168M1168 1321H1126V1453H1168M1202 1242H1330V1537H1202M1202 1322H1244V1455H1202M2024 1242H1896V1540H2024M2024 1323H1982V1455H2024', .7],
        ['M368 1656H1168M1193 1656H2024M368 1656V1792M1168 1656V1792M1193 1656V1792M2024 1656V1792', .8],
        ['M330 716H2088M1789 721H2088V1117H1789M1789 992H2088M1789 1074H2088', .9]
      ],
      TREE: [1966, 876, 34],
      BLD: { x: 362.5, y: 694.5, w: 1455, h: 412 }
    },
    m: {
      IW: 1792, IH: 2400, s: .62, src: 'assets/aca-aerea-vertical.avif',
      XS: [428, 483, 537, 591, 645, 701, 756, 811, 866, 924, 981, 1039, 1096, 1152, 1209, 1266, 1322, 1379], YS: [780, 838, 896, 954, 1011],
      P4: [C4, C4, C4, C4],
      P5: [C4, '##........#######', '#######...##....#', C4],
      P6: ['##..###...#######', '##........####.##', '#######...##....#', '..#####...####.##'],
      SLATS: ['0,8', '1,3', '1,8', '2,7', '2,8', '2,9', '3,8', '0,6', '0,11', '0,12', '0,13', '0,14', '0,15', '2,0', '2,1', '2,2', '2,3', '2,10', '2,11', '2,16'],
      SITE: [
        ['M218 294H881V744H218ZM549 294V744M607 520a58 58 0 1 0 -116 0a58 58 0 1 0 116 0', .2],
        ['M920 294H1561V744H920ZM1240 294V744M1298 520a58 58 0 1 0 -116 0a58 58 0 1 0 116 0', .3],
        ['M218 389H318V651H218M218 461H251V581H218M881 389H781V651H881M881 461H848V581H881M920 389H1021V651H920M920 461H953V581H920M1561 389H1460V651H1561M1561 461H1528V581H1561', .45],
        ['M244 1058H881V1458H244ZM562 1058V1458M616 1258a54 54 0 1 0 -108 0a54 54 0 1 0 108 0M899 1058H1555V1458H899ZM1227 1058V1458M1281 1258a54 54 0 1 0 -108 0a54 54 0 1 0 108 0', .6],
        ['M244 1140H344V1378H244M881 1140H781V1378H881M899 1140H999V1378H899M1555 1140H1455V1378H1555', .7],
        ['M215 1483H870V1901H215ZM542 1483V1901M596 1692a54 54 0 1 0 -108 0a54 54 0 1 0 108 0M895 1483H1545V1901H895ZM1220 1483V1901M1274 1692a54 54 0 1 0 -108 0a54 54 0 1 0 108 0', .8],
        ['M215 1572H315V1812H215M870 1572H770V1812H870M895 1572H995V1812H895M1545 1572H1445V1812H1545', .88],
        ['M180 757H1590M440 1047H1590M240 793H420V850H240', .95]
      ],
      TREE: [305, 925, 23],
      BLD: { x: 405, y: 760, w: 1000, h: 275 }
    }
  };

  const NS = 'http://www.w3.org/2000/svg';
  const MQ0 = () => matchMedia('(max-width: 767px)').matches;
  const f = (n) => Math.round(n * 10) / 10;
  const rectD = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;

  function build(svg, G) {
    const el = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); (parent || svg).appendChild(n); return n; };
    const g = () => el('g', {});
    const draw = (parent, d, cls, delay) => el('path', { d, class: `atl-ov__draw d ${cls}`, pathLength: 1, style: `--d:${f(delay * 100) / 100}` }, parent);
    let seed = 7;
    const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const treeD = (cx, cy, r) => {
      const n = 7 + Math.floor(rnd() * 4), rot = rnd() * Math.PI; let d = '';
      for (let i = 0; i <= n; i++) {
        const a = rot + (i / n) * Math.PI * 2, am = rot + ((i - .5) / n) * Math.PI * 2;
        const px = cx + Math.cos(a) * r * .82, py = cy + Math.sin(a) * r * .82;
        if (i === 0) { d += `M${f(px)} ${f(py)}`; continue; }
        d += `Q${f(cx + Math.cos(am) * r * 1.18)} ${f(cy + Math.sin(am) * r * 1.18)} ${f(px)} ${f(py)}`;
      }
      for (let i = 0; i < 3; i++) { const a = rnd() * Math.PI * 2; d += `M${f(cx)} ${f(cy)}L${f(cx + Math.cos(a) * r * .5)} ${f(cy + Math.sin(a) * r * .5)}`; }
      return d;
    };
    const { XS, YS, P4, P5, P6, s } = G, SLATS = new Set(G.SLATS);
    const L = { site: g(), module: g(), mass: g(), tree: g(), slat: g(), plan: g(), col: g() };
    const mx = (c) => XS[c], my = (r) => YS[r], MWc = (c) => XS[c + 1] - XS[c], MHr = (r) => YS[r + 1] - YS[r];

    /* 08 · Conjunto: canchas, terraza y plaza tal como aparecen en la foto */
    G.SITE.forEach(([d, dl]) => draw(L.site, d, 'atl-ov__site', dl));
    draw(L.site, treeD(...G.TREE), 'atl-ov__site', 1.1);

    /* Módulos y volumen */
    const mi = 7 * s, ma = 5.6 * s, cs = 8 * s;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const x = mx(c), y = my(r), MX = MWc(c), MY = MHr(r), dly = c * .045 + r * .03;
      draw(L.module, rectD(x + mi, y + mi, MX - 2 * mi, MY - 2 * mi), 'atl-ov__module', dly);
      const out = P4[r][c] === '.' ? 4 : P5[r][c] === '.' ? 5 : P6[r][c] === '.' ? 6 : 0;
      el('rect', { x: f(x + ma), y: f(y + ma), width: f(MX - 2 * ma), height: f(MY - 2 * ma), class: `atl-ov__mass d${out ? ' atl-ov__mass--out' + out : ''}`, style: `--d:${f(dly * 100) / 100}` }, L.mass);
    }
    for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLS; c++)
      el('rect', { x: f(mx(c) - cs / 2), y: f(my(r) - cs / 2), width: f(cs), height: f(cs), class: 'atl-ov__col d', style: `--d:${f(((COLS - c) / COLS + (ROWS - r) / ROWS) / 2 * 100) / 100}` }, L.col);

    /* 06 · Paisaje: pérgolas y árboles en los vacíos */
    let si = 0;
    SLATS.forEach((k) => {
      const [r, c] = k.split(',').map(Number), x = mx(c), y = my(r), MX = MWc(c), MY = MHr(r), e = 8 * s;
      draw(L.slat, Array.from({ length: 8 }, (_, i) => `M${f(x + (i + 1) * MX / 9)} ${f(y + e)}V${f(y + MY - e)}`).join(''), `atl-ov__slat${P6[r][c] === '#' ? ' atl-ov__slat--in' : ''}`, .15 + (si++) * .04);
    });
    let ti = 0;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (P6[r][c] !== '.' || SLATS.has(`${r},${c}`)) continue;
      const n = 1 + Math.floor(rnd() * 3), MX = MWc(c), MY = MHr(r);
      for (let k = 0; k < n; k++) { const rad = (12 + rnd() * 14) * s, m = 6 * s; draw(L.tree, treeD(mx(c) + rad + m + rnd() * (MX - 2 * rad - 2 * m), my(r) + rad + m + rnd() * (MY - 2 * rad - 2 * m), rad), 'atl-ov__tree', .2 + (ti++) * .02); }
    }
  }

  /* Plato desktop (en el HTML) + plato móvil (foto vertical) */
  const plateD = root.querySelector('.atl-ov__plate');
  const svgD = plateD.querySelector('.atl-ov__svg');
  svgD.setAttribute('viewBox', `0 0 ${GEO.d.IW} ${GEO.d.IH}`);
  const imgD0 = plateD.querySelector('.atl-ov__img'); if (imgD0 && !MQ0()) imgD0.src = GEO.d.src;
  build(svgD, GEO.d);
  const plateM = document.createElement('div'); plateM.className = 'atl-ov__plate atl-ov__plate--m';
  const imgD = plateD.querySelector('.atl-ov__img');
  plateM.innerHTML = `<img class="atl-ov__img" src="${GEO.m.src}" alt="${imgD ? imgD.alt : ''}" decoding="async"><div class="atl-ov__veil"></div><svg class="atl-ov__svg" viewBox="0 0 ${GEO.m.IW} ${GEO.m.IH}" preserveAspectRatio="none" aria-hidden="true"></svg>`;
  plateD.after(plateM);
  const fade = document.createElement('div'); fade.className = 'atl-ov__fade'; fade.setAttribute('aria-hidden', 'true'); plateM.after(fade);
  build(plateM.querySelector('.atl-ov__svg'), GEO.m);
  const MQ = matchMedia('(max-width: 767px)');

  /* Cámara: el plato (foto + plano) se mueve como una sola pieza */
  const cam = (n, anim) => {
    const vw = root.clientWidth, vh = root.clientHeight; if (!vw || !vh) return;
    const mob = MQ.matches, G = mob ? GEO.m : GEO.d, plate = mob ? plateM : plateD, IW = G.IW, IH = G.IH;
    const pw = Math.max(vw, vh * IW / IH), k = pw / IW;
    plate.style.width = pw + 'px'; plate.style.height = pw * IH / IW + 'px';
    const top = mob ? 220 : 96, bot = mob ? 266 : 190, pad = mob ? 16 : 48;
    const A = { x: pad, y: top, w: vw - 2 * pad, h: Math.max(80, vh - top - bot) };
    const full = n >= 8 || n === 0, b = full ? (G.FULL || { x: 0, y: 0, w: IW, h: IH }) : G.BLD; let c, cx, cy;
    if (full && mob) { c = Math.max(vw / (b.w * k), vh * .72 / (b.h * k)); cx = vw / 2; cy = vh * .52; }
    else if (full && vw / vh >= 1) { c = Math.max(vw / (b.w * k), vh / (b.h * k)); cx = vw / 2; cy = vh / 2; }
    else { c = Math.min(A.w / (b.w * k), A.h / (b.h * k)); cx = A.x + A.w / 2; cy = A.y + A.h / 2; if (mob) cy = Math.max(cy, Math.min(vh / 2, vh - bot - b.h * k * c / 2)); }
    const tx = cx - (b.x + b.w / 2) * k * c, ty = cy - (b.y + b.h / 2) * k * c;
    if (!anim) plate.style.transition = 'none';
    plate.style.transform = `translate(${f(tx)}px,${f(ty)}px) scale(${c.toFixed(4)})`;
    if (!anim) { void plate.offsetWidth; plate.style.transition = ''; }
  };

  /* Controlador */
  const titleEl = root.querySelector('.atl-ov__title'), textEl = root.querySelector('.atl-ov__text'), stepsEl = root.querySelector('.atl-ov__steps');
  let cur = 1;
  const stepBtns = STAGES.map(([name], i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'atl-ov__step'; b.setAttribute('aria-label', `Etapa ${i + 1}: ${name}`);
    b.addEventListener('click', () => go(SEQ[i + 1])); li.appendChild(b); stepsEl.appendChild(li); return b;
  });
  const nav = document.createElement('div'); nav.className = 'atl-ov__nav';
  const arrows = document.createElement('div'); arrows.className = 'atl-ov__arrows'; nav.append(arrows);
  const navBtns = [-1, 1].map((d) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'aca2-dia__nav'; b.setAttribute('aria-label', d < 0 ? 'Etapa anterior' : 'Etapa siguiente');
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${d < 0 ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    b.addEventListener('click', () => { root.classList.remove('is-hold'); const n = nxt(cur, d); if (n !== undefined) go(n); });
    arrows.appendChild(b); return b;
  });
  root.appendChild(nav);
  const skip = document.createElement('button'); skip.type = 'button'; skip.className = 'atl-ov__skip';
  skip.innerHTML = '<span>Saltar</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 6l5 5 5-5M7 13l5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  skip.addEventListener('click', () => { const acq = root.closest('.acb'); if (acq && acq.__next) acq.__next(); });
  root.querySelector('.atl-ov__bar').appendChild(skip);
  function go(n, anim = true) {
    const prev = cur; cur = n;
    navBtns[0].disabled = n <= 0; navBtns[1].disabled = n >= 9;
    for (let i = 1; i <= 9; i++) root.classList.toggle('is-s' + i, i <= n);
    root.classList.toggle('is-photo', n === 0);
    const F = (v) => v >= 8 || v === 0;
    if (F(n) !== F(prev) || !anim) cam(n, anim);
    if (!n || n > 8) return;
    const p = SEQ.indexOf(n);
    titleEl.textContent = STAGES[p - 1][0]; textEl.textContent = STAGES[p - 1][1];
    stepBtns.forEach((b, i) => { b.classList.toggle('is-done', i + 1 < p); b.classList.toggle('is-current', i + 1 === p); b.toggleAttribute('aria-current', i + 1 === p); });
  }
  go(0, false);
  if (window.ResizeObserver) new ResizeObserver(() => cam(cur, false)).observe(root);
  MQ.addEventListener && MQ.addEventListener('change', () => { if (!MQ.matches && imgD0 && imgD0.getAttribute('src') !== GEO.d.src) imgD0.src = GEO.d.src; cam(cur, false); });
  const host = root.closest('.acr-ov') || root;
  host.__seq = {
    step: (d) => { root.classList.remove('is-hold'); const n = nxt(cur, d); if (n === undefined) return false; go(n); return true; },
    enter: (n) => { root.classList.remove('is-hold'); n = Math.max(0, Math.min(8, n)); go(n === 7 ? 8 : n, false); }
  };
})();
