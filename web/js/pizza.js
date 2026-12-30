'use strict';
/* =====================================================================
   FUNCIONALIDAD 1 · Pizza holográfica interactiva (index.html)
   ---------------------------------------------------------------------
   · Cada porción es un polígono SVG medido sobre la imagen: se puede pulsar
     con ratón, dedo o teclado.
   · Al elegirla, vuela en 3D fuera de la pizza (capas de <canvas> apiladas
     en el eje Z), deja un hueco con la textura de la mesa y su contenido
     aparece en el panel. El vaso abre el formulario de contacto.
   Funciones: select() · restore() · go() · selectGlass() · buildStack() · frames()
   Índice:  1 Configuración y geometría · 2 Capas SVG, vaso y dock · 3 Etiqueta
            4 Porción 3D · 5 Estado · 6 Panel de información · 7 Eventos · 8 Arranque
   Los textos están en js/data.js y js/i18n.js.
   ===================================================================== */
(function holographicPizza(){

/* ---------------------------------------------------------------------
   1. CONFIGURACIÓN Y GEOMETRÍA
   --------------------------------------------------------------------- */
const CONFIG = {
  /* Vista previa de la porción extraída (coordenadas en px de la imagen 1448×1086).
     Todas las porciones quedan con la corteza hacia arriba-derecha y la punta hacia
     abajo-izquierda. Si lo quieres al revés, cambia CRUST_ANGLE a 135.                 */
  PREVIEW: { cx: 965, cy: 232, w: 300, h: 230, CRUST_ANGLE: -45, TILT: 42 },

  /* Profundidad 3D de la porción: grosor y borde (corteza) elevado, en px de la imagen. */
  DEPTH: { THICKNESS: 30, SIDE_LAYERS: 18, RIM_HEIGHT: 14, RIM_LAYERS: 8, RIM_WIDTH: 0.17, SQUASH: 0.874 },

  /* Trozo de mesa limpia (px de la imagen) usado para rellenar el hueco */
  PLATE_PATCH: { x: 1165, y: 620, size: 270 },

  FLIGHT_MS: 1150,     // duración del vuelo de la porción
  CACHE_STACKS: 3      // porciones 3D que se mantienen en memoria
};

/* Geometría exacta de cada porción, medida sobre pizza-completa.png (1448×1086):
   apex = vértice central · crop = contorno para recortar/clic · hole = contorno del hueco.
   No hace falta tocarla salvo que cambies la imagen. */
const GEOM = [{"apex":[718,502],"tight":[[500,358],[500,369],[718,502],[700,275],[620,291],[550,321]],"crop":[[497,357],[496,369],[712,502],[718,505],[721,503],[705,293],[702,273],[698,272],[620,288],[548,319]],"hole":[[494,354],[492,361],[492,370],[496,375],[710,506],[718,509],[724,506],[725,494],[707,273],[704,269],[698,268],[616,285],[546,315]]},{"apex":[732,500],"tight":[[924,356],[868,311],[861,307],[797,281],[726,269],[732,500],[914,373]],"crop":[[927,355],[870,309],[861,304],[797,278],[728,266],[724,267],[723,289],[729,501],[732,503],[916,375],[924,363]],"hole":[[930,352],[872,305],[865,301],[801,275],[728,262],[722,263],[719,267],[724,482],[726,504],[732,507],[738,505],[918,379],[922,375],[931,358]]},{"apex":[751,519],"tight":[[1031,540],[1022,473],[1016,459],[991,413],[943,370],[751,519],[1010,550]],"crop":[[1034,541],[1025,472],[1019,458],[994,412],[943,367],[748,518],[749,521],[756,523],[1010,553]],"hole":[[1038,542],[1029,471],[1022,455],[997,409],[952,368],[943,363],[932,369],[749,511],[744,517],[744,521],[747,525],[756,527],[1005,557],[1014,556],[1035,546]]},{"apex":[745,532],"tight":[[745,532],[866,731],[880,762],[909,774],[912,773],[949,746],[1000,690],[1026,631],[1031,570]],"crop":[[742,531],[750,547],[863,732],[878,764],[909,777],[914,775],[951,748],[1003,691],[1029,632],[1034,576],[1033,568],[1027,566],[745,529]],"hole":[[739,528],[738,534],[860,735],[876,768],[905,780],[910,781],[916,779],[953,752],[1006,694],[1033,633],[1038,568],[1035,564],[748,525],[741,526]]},{"apex":[718,534],"tight":[[718,534],[606,750],[605,770],[639,783],[698,795],[792,795],[850,780],[860,768]],"crop":[[716,532],[603,749],[602,771],[639,786],[698,798],[792,798],[852,782],[863,769],[861,763],[722,534],[718,531]],"hole":[[714,528],[711,531],[599,748],[599,774],[603,777],[635,789],[698,802],[792,802],[854,786],[867,770],[867,766],[725,531],[722,528]]},{"apex":[702,531],"tight":[[702,531],[424,594],[427,609],[470,680],[532,729],[577,768],[600,745],[603,729]],"crop":[[705,530],[700,528],[427,590],[421,593],[424,610],[467,681],[530,731],[577,771],[603,746],[606,730],[705,533]],"hole":[[709,529],[706,525],[700,524],[420,588],[417,592],[420,611],[424,620],[464,684],[528,735],[573,774],[581,774],[606,749],[610,731],[709,534]]},{"apex":[694,511],"tight":[[412,494],[418,555],[430,575],[469,557],[694,511],[472,376],[430,430]],"crop":[[409,493],[415,556],[426,575],[430,578],[469,560],[691,515],[697,512],[695,508],[472,373],[467,377],[427,429]],"hole":[[405,492],[411,557],[423,578],[426,581],[430,582],[435,581],[469,564],[698,517],[701,513],[701,509],[697,504],[485,375],[472,369],[468,370],[424,426]]}];

/* Vaso holográfico (acceso a contacto): contorno de pajita + vaso + base, medido sobre la misma imagen.
   ring = elipse de la base donde aparece el anillo pulsante. */
const GLASS = {
  n: '00', id: 'contact',
  poly: [[366,147],[329,181],[285,213],[274,224],[268,237],[188,237],[153,243],[126,259],[116,281],[127,351],[141,392],[152,433],[160,474],[165,517],[163,520],[133,534],[117,549],[110,561],[108,580],[114,595],[129,611],[156,626],[183,634],[201,637],[239,638],[264,635],[281,631],[309,620],[323,611],[335,599],[341,589],[344,580],[344,568],[338,553],[323,537],[309,528],[291,521],[289,518],[315,299],[314,269],[303,245],[302,227],[317,210],[373,166],[379,156]],
  ring: { cx: 226, cy: 574, rx: 118, ry: 64 }
};

const IW = 1448, IH = 1086, K = 1000 / IW, NS = 'http://www.w3.org/2000/svg';
const stage = $('stage'), bg = $('bg'), holesSvg = $('holes'), hitsSvg = $('hits'),
      fly = $('fly'), stack = $('stack'), tip = $('tip'), loader = $('loader'),
      dock = $('dock'), btnRestore = $('btnRestore'), btnKeys = $('btnKeys'), glassRing = stage.querySelector('.glass-ring');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const ptsStr = p => p.map(q => q.join(',')).join(' ');

function centroid(p){
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++){
    const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length], f = x0 * y1 - x1 * y0;
    a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
  }
  a /= 2; return [cx / (6 * a), cy / (6 * a)];
}

/* Cada porción = categoría de js/data.js + su geometría */
const SLICES = CATEGORIES.map((c, i) => ({ ...c, n: '0' + (i + 1) }));
SLICES.forEach((s, i) => {
  s.pts = GEOM[i].crop; s.holePts = GEOM[i].hole; s.apex = GEOM[i].apex;
  const xs = s.pts.map(p => p[0]), ys = s.pts.map(p => p[1]);
  s.bx = Math.min(...xs); s.by = Math.min(...ys);
  s.bw = Math.max(...xs) - s.bx; s.bh = Math.max(...ys) - s.by;
  s.c = centroid(s.pts);
  const Q = CONFIG.DEPTH.SQUASH, PAD = 8;
  s.boxL = s.bx - PAD; s.boxW = s.bw + 2 * PAD;
  s.boxT = s.c[1] - (s.c[1] - s.by) / Q - PAD; s.boxH = s.bh / Q + 2 * PAD;   // caja en el plano de la mesa (sin el aplastado de la cámara)
  s.phiFlat = deg(Math.atan2((s.c[1] - s.apex[1]) / Q, s.c[0] - s.apex[0]));   // dirección punta → corteza en ese plano
});
GLASS.c = [226, 400];                                                         // punto de anclaje de la etiqueta
const labelOf = s => (s === GLASS ? t('home.glass') : tx(s.name));

/* ---------------------------------------------------------------------
   2. CAPAS SVG (huecos, zonas clicables, vaso) Y DOCK DE NAVEGACIÓN
   --------------------------------------------------------------------- */
const gH = document.createElementNS(NS, 'g'); gH.setAttribute('transform', 'scale(' + K + ')');
const gT = document.createElementNS(NS, 'g'); gT.setAttribute('transform', 'scale(' + K + ')');
holesSvg.appendChild(gH); hitsSvg.appendChild(gT);

/* Patrón con un trozo limpio de la mesa para rellenar los huecos (usa la imagen ya cargada: WebP o PNG) */
function addPlatePattern(){
  const pp = CONFIG.PLATE_PATCH, d = document.createElementNS(NS, 'defs');
  d.innerHTML = '<pattern id="plate" patternUnits="userSpaceOnUse" x="0" y="0" width="' + pp.size + '" height="' + pp.size + '">' +
    '<image x="' + (-pp.x) + '" y="' + (-pp.y) + '" width="' + IW + '" height="' + IH + '" preserveAspectRatio="none"/></pattern>';
  d.querySelector('image').setAttribute('href', bg.currentSrc || bg.src);
  holesSvg.insertBefore(d, holesSvg.firstChild);
}

const hits = [], chips = [];
let glassOn = false;

function polygon(points, cls){
  const q = document.createElementNS(NS, 'polygon');
  q.setAttribute('points', ptsStr(points)); q.setAttribute('class', cls); q.setAttribute('vector-effect', 'non-scaling-stroke');
  return q;
}
/* Convierte un polígono en un botón accesible (clic, Intro o espacio) */
function asButton(poly, action){
  poly.setAttribute('tabindex', '0'); poly.setAttribute('role', 'button');
  poly.addEventListener('click', e => { e.stopPropagation(); action(); });
  poly.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); action(); } });
}
function dockChip(n, cls, action){
  const b = el('button', cls); b.type = 'button';
  b.append(el('span', 'n', n), el('span', 'nm'));
  b.addEventListener('click', action);
  return b;
}

/* --- 7 porciones: hueco + zona clicable + botón del dock --- */
SLICES.forEach((s, i) => {
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'hole-g');
  g.append(polygon(s.holePts, 'hole-tex'), polygon(s.holePts, 'hole-tint'), polygon(s.pts, 'hole-glow'), polygon(s.pts, 'hole-ring'));
  s.hole = g; gH.appendChild(g);

  const h = polygon(s.pts, 'hit');
  asButton(h, () => toggle(i));
  h.addEventListener('pointerenter', e => { showTip(s, e); chips[i].classList.add('hot'); });
  h.addEventListener('pointermove', moveTip);
  h.addEventListener('pointerleave', () => { tip.classList.remove('on'); chips[i].classList.remove('hot'); });
  h.addEventListener('focus', () => focusTip(s));
  h.addEventListener('blur', () => tip.classList.remove('on'));
  gT.appendChild(h); hits.push(h);

  const b = dockChip(s.n, 'chip', () => toggle(i));
  b.addEventListener('pointerenter', () => h.classList.add('hot'));
  b.addEventListener('pointerleave', () => h.classList.remove('hot'));
  dock.insertBefore(b, btnRestore); chips.push(b);
});

/* --- Vaso holográfico: zona clicable (contorno exacto) + botón "00" en el dock --- */
const glassHit = polygon(GLASS.poly, 'hit hit-glass');
glassHit.setAttribute('aria-haspopup', 'dialog');
asButton(glassHit, selectGlass);
gT.appendChild(glassHit);
const chipGlass = dockChip(GLASS.n, 'chip glass', selectGlass);
chipGlass.setAttribute('aria-haspopup', 'dialog');
dock.insertBefore(chipGlass, dock.firstChild);

const glassHot = on => { stage.classList.toggle('glass-hot', on); chipGlass.classList.toggle('hot', on); };
glassHit.addEventListener('pointerenter', e => { showTip(GLASS, e); glassHot(true); });
glassHit.addEventListener('pointermove', moveTip);
glassHit.addEventListener('pointerleave', () => { tip.classList.remove('on'); glassHot(false); });
glassHit.addEventListener('focus', () => { focusTip(GLASS); glassHot(true); });
glassHit.addEventListener('blur', () => { tip.classList.remove('on'); glassHot(false); });
chipGlass.addEventListener('pointerenter', () => glassHot(true));
chipGlass.addEventListener('pointerleave', () => glassHot(false));

/* Copia exacta de los píxeles del vaso en un canvas encima de la imagen: se ilumina en :hover
   sin moverse ni salir de su sitio. Se crea cuando la imagen ya ha cargado. */
function buildGlassGlow(){
  const PAD = 6, sc = (bg.naturalWidth / IW) || 1;
  const xs = GLASS.poly.map(p => p[0]), ys = GLASS.poly.map(p => p[1]);
  const bx = Math.min(...xs) - PAD, by = Math.min(...ys) - PAD;
  const bw = Math.max(...xs) - bx + PAD, bh = Math.max(...ys) - by + PAD;
  const c = document.createElement('canvas'); c.width = Math.ceil(bw * sc); c.height = Math.ceil(bh * sc);
  const ctx = c.getContext('2d');
  ctx.beginPath(); GLASS.poly.forEach((p, i) => { const x = (p[0] - bx) * sc, y = (p[1] - by) * sc; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath(); ctx.clip();
  ctx.drawImage(bg, -bx * sc, -by * sc, bg.naturalWidth, bg.naturalHeight);
  c.className = 'glass-glow'; c.setAttribute('aria-hidden', 'true');
  c.style.left = bx / IW * 100 + '%'; c.style.top = by / IH * 100 + '%';
  c.style.width = bw / IW * 100 + '%'; c.style.height = bh / IH * 100 + '%';
  stage.insertBefore(c, glassRing);
}

/* ---------------------------------------------------------------------
   3. ETIQUETA FLOTANTE (tooltip)
   --------------------------------------------------------------------- */
function showTip(s, e){ tip.textContent = s.n + ' · ' + labelOf(s); tip.classList.add('on'); moveTip(e); }
function placeTip(x, y){              // nunca se sale de la escena
  tip.style.transform = 'translate(' + Math.max(4, Math.min(x, stage.clientWidth - tip.offsetWidth - 6)) + 'px,' + Math.min(y, stage.clientHeight - tip.offsetHeight - 6) + 'px)';
}
function moveTip(e){                  // la etiqueta sigue al cursor (la porción 3D no)
  const r = stage.getBoundingClientRect();
  placeTip(e.clientX - r.left + 16, e.clientY - r.top + 18);
}
function focusTip(s){                 // con teclado: etiqueta anclada a la figura
  tip.textContent = s.n + ' · ' + labelOf(s);
  placeTip(s.c[0] / IW * stage.clientWidth, s.c[1] / IH * stage.clientHeight);
  tip.classList.add('on');
}

/* ---------------------------------------------------------------------
   4. PORCIÓN 3D: pose fija + sólido hecho de capas (grosor y corteza elevada)
   --------------------------------------------------------------------- */
function setK(){ stage.style.setProperty('--k', stage.clientWidth / IW); }

/* Keyframes del vuelo: de su sitio en la pizza a la vista previa. Pose final idéntica para todas. */
function frames(s){
  setK();
  const k = stage.clientWidth / IW, P = CONFIG.PREVIEW, D = CONFIG.DEPTH, Q = D.SQUASH;
  const th0 = deg(Math.acos(Q)), th1 = P.TILT, c1 = Math.cos(rad(th1)), s1 = Math.sin(rad(th1));
  // 1) la corteza apunta SIEMPRE hacia CRUST_ANGLE en pantalla (arriba-derecha por defecto)
  const al = rad(P.CRUST_ANGLE);
  const beta = deg(Math.atan2(Math.sin(al) / c1, Math.cos(al)));
  let rot = (beta - s.phiFlat) % 360; if (rot > 180) rot -= 360; if (rot < -180) rot += 360;
  const r = rad(rot), cs = Math.cos(r), sn = Math.sin(r);
  // 2) proyección del polígono girado e inclinado → escala y centrado exactos dentro de la caja de vista previa
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  s.pts.forEach(p => {
    const dx = p[0] - s.c[0], dy = (p[1] - s.c[1]) / Q, X = dx * cs - dy * sn, Y = (dx * sn + dy * cs) * c1;
    x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
  });
  y0 -= (D.THICKNESS + D.RIM_HEIGHT) * s1;                          // el grosor sube en pantalla
  const sc = Math.min(1.1, P.w / (x1 - x0), P.h / (y1 - y0));
  const bx = (x0 + x1) / 2, by = (y0 + y1) / 2;
  const tx = (P.cx - s.c[0] - sc * bx) * k, ty = (P.cy - s.c[1] - sc * by) * k, lift = stage.clientWidth * 0.05;
  const S = v => `scale3d(${v},${v},${v})`;
  return [
    { transform: `translate(0px,0px) rotateX(${th0}deg) rotateZ(0deg) ${S(1)}`, offset: 0 },
    { transform: `translate(${tx * .45}px,${ty * .45 - lift}px) rotateX(${th0 + (th1 - th0) * .5 + 10}deg) rotateZ(${rot * .5}deg) ${S((1 + sc) / 2 * 1.18)}`, offset: .45 },
    { transform: `translate(${tx}px,${ty}px) rotateX(${th1}deg) rotateZ(${rot}deg) ${S(sc)}`, offset: 1 }
  ];
}

/* Construye el sólido: capas de pared (grosor) + cara superior con la textura + corteza elevada */
function buildStack(s){
  const D = CONFIG.DEPTH, Q = D.SQUASH, sc = (bg.naturalWidth / IW) || 1, cy = s.c[1];
  const CW = Math.ceil(s.boxW * sc), CH = Math.ceil(s.boxH * sc);
  const toC = p => [(p[0] - s.boxL) * sc, (p[1] / Q + cy * (1 - 1 / Q) - s.boxT) * sc];   // imagen → canvas (des-aplastado)
  const pts = s.pts.map(toC), ap = toC(s.apex);
  const R = Math.max(...pts.map(p => Math.hypot(p[0] - ap[0], p[1] - ap[1])));
  const isArc = pts.map(p => Math.hypot(p[0] - ap[0], p[1] - ap[1]) > 0.8 * R);

  const mk = () => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; };
  const path = (ctx, a) => { ctx.beginPath(); a.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); };
  const drawTex = ctx => { ctx.save(); ctx.setTransform(sc, 0, 0, sc / Q, -s.boxL * sc, sc * (cy * (1 - 1 / Q) - s.boxT)); ctx.drawImage(bg, 0, 0, IW, IH); ctx.restore(); };

  // tramo de la corteza (borde curvo) y su franja interior
  const arc = [], n = pts.length;
  const st = isArc.findIndex((v, i) => v && !isArc[(i + n - 1) % n]);
  if (st >= 0) for (let j = 0; j < n && isArc[(st + j) % n]; j++) arc.push(pts[(st + j) % n]);
  const rimW = D.RIM_WIDTH;
  const inner = arc.map(p => [p[0] + (ap[0] - p[0]) * rimW, p[1] + (ap[1] - p[1]) * rimW]).reverse();
  const band = arc.length >= 2 ? arc.concat(inner) : null;

  // pared lateral: degradado queso → corteza dorada
  const [cSide, xs] = mk();
  const g = xs.createRadialGradient(ap[0], ap[1], 0, ap[0], ap[1], R);
  [[0, '#0b3358'], [.55, '#14598f'], [.76, '#2b93d4'], [.83, '#ffc45e'], [1, '#ff7a1a']].forEach(([o, c]) => g.addColorStop(o, c));
  path(xs, pts); xs.fillStyle = g; xs.fill();

  // cara superior: textura recortada + brillo + contorno de neón
  const [cTop, xt] = mk();
  xt.save(); path(xt, pts); xt.clip(); drawTex(xt);
  const gl = xt.createLinearGradient(0, 0, CW, CH); gl.addColorStop(0, 'rgba(255,255,255,.16)'); gl.addColorStop(.5, 'rgba(255,255,255,0)');
  xt.fillStyle = gl; xt.fillRect(0, 0, CW, CH); xt.restore();
  path(xt, pts); xt.strokeStyle = 'rgba(140,245,255,.95)'; xt.lineWidth = 2 * sc; xt.lineJoin = 'round'; xt.stroke();

  // corteza elevada: franja del borde con la textura teñida de dorado
  let cRim = null;
  if (band){
    const [c, xr] = mk(); cRim = c;
    xr.save(); path(xr, band); xr.clip(); drawTex(xr);
    xr.fillStyle = 'rgba(255,150,40,.58)'; xr.fillRect(0, 0, CW, CH);
    const gr = xr.createRadialGradient(ap[0], ap[1], R * (1 - rimW * 1.1), ap[0], ap[1], R);
    gr.addColorStop(0, 'rgba(255,220,140,0)'); gr.addColorStop(1, 'rgba(255,200,90,.55)');
    xr.fillStyle = gr; xr.fillRect(0, 0, CW, CH); xr.restore();
    path(xr, band); xr.strokeStyle = 'rgba(255,215,140,.95)'; xr.lineWidth = 2 * sc; xr.lineJoin = 'round'; xr.stroke();
  }

  // apilar capas en Z (se clonan canvas: toDataURL fallaría con file://)
  const host = document.createElement('div'); host.className = 'stk';
  const add = (srcCv, z, cls, filter) => {
    const im = document.createElement('canvas'); im.width = CW; im.height = CH;
    im.getContext('2d').drawImage(srcCv, 0, 0); im.className = 'l' + (cls ? ' ' + cls : '');
    im.style.setProperty('--z', z); if (filter) im.style.filter = filter; host.appendChild(im);
  };
  const N = D.SIDE_LAYERS;
  for (let i = 0; i <= N; i++){ const f = i / N; add(cSide, D.THICKNESS * f, '', 'brightness(' + (0.5 + 0.5 * f).toFixed(2) + ')'); }
  if (cRim) for (let j = 0; j < D.RIM_LAYERS; j++){
    const f = (j + 1) / D.RIM_LAYERS;
    add(cRim, D.THICKNESS + D.RIM_HEIGHT * f * 0.98, j === D.RIM_LAYERS - 1 ? 'glow' : '', 'brightness(' + (0.8 + 0.3 * f).toFixed(2) + ')');
  }
  add(cTop, D.THICKNESS + 0.5, cRim ? '' : 'glow');
  return host;
}

/* Caché pequeña: la primera vez tarda unos ms; las siguientes son instantáneas */
const stackCache = new Map();
function getStack(s){
  if (stackCache.has(s)){ const e = stackCache.get(s); stackCache.delete(s); stackCache.set(s, e); return e; }
  const e = buildStack(s); stackCache.set(s, e);
  while (stackCache.size > CONFIG.CACHE_STACKS) stackCache.delete(stackCache.keys().next().value);
  return e;
}

function placeFly(s){
  fly.style.left = s.boxL / IW * 100 + '%';  fly.style.top = s.boxT / IH * 100 + '%';
  fly.style.width = s.boxW / IW * 100 + '%'; fly.style.height = s.boxH / IH * 100 + '%';
  fly.style.transformOrigin = ((s.c[0] - s.boxL) / s.boxW * 100) + '% ' + ((s.c[1] - s.boxT) / s.boxH * 100) + '%';
}

/* ---------------------------------------------------------------------
   5. ESTADO: porción seleccionada · vaso (contacto) · restaurar · navegar
   --------------------------------------------------------------------- */
let ready = false, active = null, holeIdx = null, lastIdx = null, anim = null;

function hardReset(){
  if (anim){ anim.onfinish = null; anim.cancel(); anim = null; }
  fly.style.display = 'none';
  SLICES.forEach(s => s.hole.classList.remove('on'));
  stage.classList.remove('open'); holeIdx = null;
}

/* Hash de la URL: solo se toca si está vacío o es el de una porción / contacto (no pisa otros anclajes) */
function setHash(id){
  if (!ready) return;                                   // antes de arrancar se conserva el enlace directo
  const cur = decodeURIComponent(location.hash.slice(1));
  const mine = cur === GLASS.id || SLICES.some(s => s.id === cur);
  if (id === null && !mine) return;
  try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch (_) { /* algunos navegadores no lo permiten con file:// */ }
}

/* Sincroniza dock, título de la pestaña y URL con el estado actual */
function updateUI(){
  chips.forEach((c, i) => { c.classList.toggle('on', i === active); c.setAttribute('aria-pressed', i === active); hits[i].setAttribute('aria-pressed', i === active); });
  chipGlass.classList.toggle('on', glassOn);
  btnRestore.hidden = active === null;
  setMeta(active !== null ? tx(SLICES[active].name) : glassOn ? t('home.glass') : t('home.title'), t('home.desc'));
  setHash(active !== null ? SLICES[active].id : (glassOn ? GLASS.id : null));
}

/* ----- Vaso: anillo pulsante mientras el formulario está abierto ----- */
function setGlass(on){
  if (on === glassOn) return;
  glassOn = on; stage.classList.toggle('glass-on', on); updateUI();
}
function selectGlass(){
  setGlass(true);
  restore();                                            // el vaso y las porciones son excluyentes
  openContact();                                        // js/contact.js
}
contactDialog.addEventListener('close', () => setGlass(false));

/* ----- Porciones ----- */
function select(i){
  if (!ready || i === active) return;
  if (active !== null || holeIdx !== null) hardReset();
  const s = SLICES[i]; active = holeIdx = lastIdx = i;
  stack.replaceChildren(getStack(s)); placeFly(s);
  s.hole.classList.add('on');
  fly.style.display = 'block';
  anim = fly.animate(frames(s), { duration: reduceMotion.matches ? 1 : CONFIG.FLIGHT_MS, easing: 'cubic-bezier(.35,.7,.2,1)', fill: 'forwards' });
  stage.classList.add('open'); tip.classList.remove('on');
  resetTabs(); renderInfo(); updateUI();
}

function restore(){
  if (active === null) return;
  const a = anim, idx = active; active = null;
  stage.classList.remove('open');
  renderInfo(); updateUI();
  a.onfinish = () => {
    if (anim !== a) return;
    a.cancel(); anim = null; fly.style.display = 'none';
    SLICES[idx].hole.classList.remove('on'); holeIdx = null;
  };
  a.playbackRate = reduceMotion.matches ? 100 : 1.15;
  a.reverse();
}

const toggle = i => (i === active ? restore() : select(i));
function go(delta){                    // siguiente / anterior (circular)
  const n = SLICES.length, cur = active !== null ? active : (lastIdx !== null ? lastIdx : (delta > 0 ? -1 : 0));
  select((cur + delta + n) % n);
}

/* ---------------------------------------------------------------------
   6. PANEL DE INFORMACIÓN (al lado de la pizza, nunca debajo)
      Sin selección → información general + 2 proyectos destacados.
      Con porción   → pestañas: resumen, proyectos e ingredientes.
   --------------------------------------------------------------------- */
const general = $('general'), cat = $('cat'), resetTabs = initTabs($('cat-tabs'));

/* Proyectos destacados: los dos primeros de js/data.js */
function fillFeatured(){
  document.querySelectorAll('[data-featured]').forEach(a => {
    const p = PROJECTS[a.dataset.featured], shot = p.detail.gallery[0], img = a.querySelector('img'), link = a.querySelector('a');
    a.style.setProperty('--h', categoryOf(p).hue);
    if (img.getAttribute('src') !== shot.src) img.src = shot.src;
    img.alt = tx(shot.caption);
    a.querySelector('h3').textContent = tx(p.title);
    a.querySelector('p').textContent = tx(p.summary);
    link.href = p.page; link.setAttribute('aria-label', t('card.view') + ': ' + tx(p.title));
  });
}

function renderInfo(){
  general.hidden = active !== null; cat.hidden = active === null;
  $('info-status').textContent = !ready ? '' : active === null ? t('home.stgeneral') : t('home.stcat', { name: tx(SLICES[active].name) });
  if (active === null) return;
  const s = SLICES[active];
  cat.style.setProperty('--h', s.hue);
  $('cat-n').textContent = t('cat.of', { n: active + 1 });
  $('cat-title').textContent = tx(s.name);
  $('cat-intro').textContent = tx(s.intro);
  $('cat-points').replaceChildren(...s.points.map(p => el('li', null, tx(p))));
  $('cat-projects').replaceChildren(...PROJECTS.filter(p => p.category === s.id).map(p => {
    const a = el('article', 'mini'), link = el('a', 'btn-neon', t(p.page ? 'card.view' : 'card.quick') + ' ▸');
    link.href = p.page || 'projectes.html?project=' + p.id;
    link.setAttribute('aria-label', t(p.page ? 'card.view' : 'card.quick') + ': ' + tx(p.title));
    a.append(icon(p.icon), el('h3', null, tx(p.title)), el('p', null, tx(p.summary)), link);
    return a;
  }));
  $('cat-stack').replaceChildren(tagList(s.stack));
  $('cat-facts').hidden = active !== SLICES.length - 1;                      // la última porción (sobre mí) añade la ficha personal
  $('cat-link').href = 'projectes.html?cat=' + s.id;
  cat.classList.remove('fx'); void cat.offsetWidth; cat.classList.add('fx');   // reinicia la animación de entrada
}

/* Textos que dependen del idioma y no llevan data-i18n */
function renderTexts(){
  SLICES.forEach((s, i) => {
    hits[i].setAttribute('aria-label', s.n + ' · ' + tx(s.name));
    chips[i].lastChild.textContent = tx(s.name); chips[i].title = s.n + ' · ' + tx(s.name);
  });
  glassHit.setAttribute('aria-label', GLASS.n + ' · ' + t('home.glasslabel'));
  chipGlass.lastChild.textContent = t('home.glass'); chipGlass.title = GLASS.n + ' · ' + t('home.glass');
  fillSheet($('facts'), PROFILE.facts); fillSheet($('cat-facts'), PROFILE.facts);
  fillFeatured(); renderInfo(); updateUI();
}

/* ---------------------------------------------------------------------
   7. EVENTOS
   --------------------------------------------------------------------- */
$('catPrev').addEventListener('click', () => go(-1));
$('catNext').addEventListener('click', () => go(1));
$('catBack').addEventListener('click', restore);
btnRestore.addEventListener('click', restore);
$('start').addEventListener('click', () => select(0));
stage.addEventListener('click', restore);               // clic en la mesa o en el hueco → devolver la porción

/* «Contacto» del menú: en la home abre el diálogo sin recargar */
document.querySelectorAll('a[href$="#contact"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); selectGlass(); }));

/* Teclado: 0 = contacto · 1-7 eligen · ← → navegan · Esc devuelve la porción.
   Se puede desactivar con el botón ⌨ (WCAG 2.1.4) y se ignora al escribir o con un diálogo abierto. */
let keysOn = true;
try { keysOn = localStorage.getItem('keys') !== 'off'; } catch (_) { /* sin almacenamiento: activados */ }
btnKeys.setAttribute('aria-pressed', keysOn);
btnKeys.addEventListener('click', () => {
  keysOn = !keysOn; btnKeys.setAttribute('aria-pressed', keysOn);
  try { localStorage.setItem('keys', keysOn ? 'on' : 'off'); } catch (_) { /* sin almacenamiento */ }
});
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape'){ restore(); return; }
  if (!keysOn) return;
  const num = parseInt(e.key, 10);
  if (e.key === '0'){ e.preventDefault(); selectGlass(); }
  else if (num >= 1 && num <= SLICES.length) select(num - 1);
  else if (e.key === 'ArrowRight'){ e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft'){ e.preventDefault(); go(-1); }
});

/* Enlaces directos: #networks abre esa porción · #contact abre el formulario */
function openFromHash(){
  const id = decodeURIComponent(location.hash.slice(1)), i = SLICES.findIndex(s => s.id === id);
  if (id === GLASS.id) selectGlass();
  else if (i >= 0){ if (contactDialog.open) contactDialog.close(); select(i); }
  else if (id === '') restore();
}
window.addEventListener('hashchange', openFromHash);

/* Reajuste al cambiar el tamaño de la escena */
new ResizeObserver(() => {
  setK();
  if (anim && holeIdx !== null){ try { anim.effect.setKeyframes(frames(SLICES[holeIdx])); } catch (_) { /* animación ya terminada */ } }
}).observe(stage);
document.addEventListener('langchange', renderTexts);

/* ---------------------------------------------------------------------
   8. ARRANQUE
   --------------------------------------------------------------------- */
renderTexts();
function boot(){
  if (ready) return;
  ready = true; setK(); addPlatePattern(); buildGlassGlow(); loader.classList.add('off');
  openFromHash();
}
function fail(){ loader.classList.add('off'); $('err').hidden = false; }
bg.addEventListener('load', boot, { once: true });
bg.addEventListener('error', fail);
if (bg.complete) (bg.naturalWidth ? boot : fail)();

})();
