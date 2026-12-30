'use strict';
/* =====================================================================
   PIZZA HOLOGRÁFICA · lógica
   Índice:  1 Configuración · 2 Datos del portfolio · 3 Referencias y geometría
            4 Capas SVG, vaso y dock · 5 Porción 3D · 6 Estado (porción / vaso)
            7 Detalle dinámico · 8 Panel y modal · 9 Formulario de contacto
            10 Eventos · 11 Arranque
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. CONFIGURACIÓN  (rutas de imagen y ajustes visuales)
   --------------------------------------------------------------------- */
const CONFIG = {
  IMG_FULL:     'pizza-completa.png',     // escena base: vaso + pizza entera + mesa despejada (se usa)
  IMG_SELECTED: 'pizza-seleccionada.png', // referencia visual de la porción flotante + panel (solo referencia, no se carga)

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

/* ---------------------------------------------------------------------
   2. DATOS DEL PORTFOLIO — edita aquí textos, etiquetas, fichas y enlaces
      Cada ítem enlaza a una página de detalle (page): projecte1.html, projecte2.html,
      projectes.html o un ancla (#contacto).
   --------------------------------------------------------------------- */
const ICONS = {
  code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
  chip:'<rect x="7" y="7" width="10" height="10"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  wave:'<path d="M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>'
};

const SLICES = [
  { id:'desarrollo-web', n:'01', name:'Desarrollo Web', hue:190,
    intro:'Aplicaciones y sitios web rápidos, accesibles y mantenibles. Trabajo de punta a punta: desde la maquetación semántica hasta las APIs y el despliegue, cuidando el rendimiento, el SEO y la accesibilidad.',
    highlights:['HTML semántico y CSS moderno, sin dependencias innecesarias','JavaScript con foco en rendimiento y accesibilidad (WCAG 2.2)','APIs REST, autenticación y bases de datos listas para producción'],
    ficha:[['Nivel','Avanzado'],['Experiencia','5 años'],['Stack','JS · React · Node · PostgreSQL'],['Herramientas','Vite · Git · Docker'],['Entregables','Código, documentación y despliegue']],
    items:[
      {icon:'code',  title:'Apps SPA', desc:'Interfaces rápidas y accesibles.', tags:['JavaScript','React','Vite'], detail:'Aplicaciones de una sola página con foco en rendimiento, accesibilidad y una experiencia fluida.', page:'projecte1.html'},
      {icon:'globe', title:'Sitios Jamstack', desc:'Contenido estático + APIs.', tags:['Astro','Node','CMS'], detail:'Webs corporativas y editoriales pre-renderizadas con cargas casi instantáneas.', page:'projecte2.html'},
      {icon:'layers',title:'APIs & Backend', desc:'Servicios escalables.', tags:['Node','PostgreSQL','REST'], detail:'Diseño de APIs limpias, autenticación y bases de datos listas para producción.', page:'projectes.html'}
    ]},
  { id:'diseno-ui-ux', n:'02', name:'Diseño UI/UX', hue:215,
    intro:'Interfaces claras y con personalidad: investigación, prototipado y sistemas de diseño que escalan. Cada decisión se valida con usuarios reales y con datos, no con intuiciones.',
    highlights:['Sistemas de diseño con tokens y componentes reutilizables','Prototipos interactivos para validar antes de programar','Tests de usabilidad y mejora continua'],
    ficha:[['Nivel','Avanzado'],['Experiencia','4 años'],['Stack','Figma · Tokens · Storybook'],['Herramientas','Figma · Maze · Miro'],['Entregables','Prototipos y guías de estilo']],
    items:[
      {icon:'pen',   title:'Sistemas de diseño', desc:'Componentes coherentes.', tags:['Figma','Tokens'], detail:'Librerías de componentes y guías de estilo que escalan con el producto.', page:'projecte1.html'},
      {icon:'layers',title:'Prototipado', desc:'Flujos interactivos.', tags:['Figma','Principle'], detail:'Prototipos navegables para validar ideas antes de escribir una sola línea de código.', page:'projecte2.html'},
      {icon:'spark', title:'Investigación UX', desc:'Decisiones con datos.', tags:['Tests','Entrevistas'], detail:'Pruebas de usabilidad y entrevistas que guían cada iteración del diseño.', page:'projectes.html'}
    ]},
  { id:'proyectos-3d', n:'03', name:'Proyectos 3D', hue:285,
    intro:'Escenas e imágenes 3D para web y producto: del modelado a la publicación en el navegador con WebGL, cuidando el peso de los assets y el rendimiento en móvil.',
    highlights:['Escenas WebGL interactivas con Three.js','Modelado, texturizado e iluminación en Blender','Visualización de datos en tres dimensiones'],
    ficha:[['Nivel','Intermedio-avanzado'],['Experiencia','3 años'],['Stack','Three.js · GLSL'],['Herramientas','Blender · Substance'],['Formatos','glTF · FBX · PNG']],
    items:[
      {icon:'cube',  title:'Escenas WebGL', desc:'3D en el navegador.', tags:['Three.js','GLSL'], detail:'Experiencias 3D interactivas optimizadas para móvil y escritorio.', page:'projecte1.html'},
      {icon:'spark', title:'Modelado & Render', desc:'Assets de alta calidad.', tags:['Blender','Substance'], detail:'Modelado, texturizado e iluminación para producto, arquitectura y arte conceptual.', page:'projecte2.html'},
      {icon:'globe', title:'Visualización de datos', desc:'Datos en tres dimensiones.', tags:['D3','Three.js'], detail:'Representaciones espaciales de datos complejos.', page:'projectes.html'}
    ]},
  { id:'hardware-iot', n:'04', name:'Hardware & IoT', hue:28,
    intro:'Prototipos electrónicos conectados: firmware, sensores y paneles que muestran los datos en tiempo real. Pensado para bajo consumo, fiabilidad y mantenimiento sencillo.',
    highlights:['Firmware en C++ para microcontroladores ESP32','Telemetría con MQTT y paneles Grafana','Interfaces web para controlar dispositivos'],
    ficha:[['Nivel','Intermedio'],['Experiencia','3 años'],['Stack','ESP32 · C++ · MQTT'],['Herramientas','PlatformIO · KiCad'],['Protocolos','MQTT · WebSocket · I²C']],
    items:[
      {icon:'chip',  title:'Prototipos embebidos', desc:'Del esquema a la placa.', tags:['ESP32','C++'], detail:'Firmware y electrónica para dispositivos conectados de bajo consumo.', page:'projecte2.html'},
      {icon:'wave',  title:'Sensores & telemetría', desc:'Datos en tiempo real.', tags:['MQTT','Grafana'], detail:'Pipelines de sensores con paneles de monitorización en vivo.', page:'projecte1.html'},
      {icon:'code',  title:'Dashboards', desc:'Control remoto.', tags:['WebSocket','Node'], detail:'Interfaces web para controlar y visualizar dispositivos físicos.', page:'projectes.html'}
    ]},
  { id:'creative-coding', n:'05', name:'Creative Coding', hue:320,
    intro:'Código como medio artístico: arte generativo, visuales que reaccionan al sonido y shaders que convierten la GPU en un lienzo. Aquí es donde el experimento manda.',
    highlights:['Arte generativo con p5.js y Canvas','Visuales audio-reactivos con WebAudio','Efectos y texturas procedurales con GLSL'],
    ficha:[['Nivel','Intermedio-avanzado'],['Experiencia','3 años'],['Stack','p5.js · WebGL · GLSL'],['Herramientas','Canvas · WebAudio'],['Salida','Web y vídeo']],
    items:[
      {icon:'spark', title:'Arte generativo', desc:'Algoritmos que crean.', tags:['p5.js','Canvas'], detail:'Piezas visuales generadas por código: ruido, partículas y sistemas emergentes.', page:'projecte1.html'},
      {icon:'wave',  title:'Audio reactivo', desc:'Visuales que respiran.', tags:['WebAudio','Shaders'], detail:'Visualizaciones que responden al sonido en tiempo real.', page:'projecte2.html'},
      {icon:'code',  title:'Shaders', desc:'GPU como lienzo.', tags:['GLSL','WebGL'], detail:'Efectos y texturas procedurales ejecutados íntegramente en la GPU.', page:'projectes.html'}
    ]},
  { id:'motion-animacion', n:'06', name:'Motion & Animación', hue:255,
    intro:'Movimiento con intención: micro-interacciones que dan feedback, piezas de motion graphics y narrativas guiadas por el scroll que cuentan una historia sin cansar.',
    highlights:['Micro-interacciones con CSS y GSAP','Motion graphics exportables a Lottie','Experiencias de scroll storytelling'],
    ficha:[['Nivel','Avanzado'],['Experiencia','4 años'],['Stack','CSS · GSAP · Lottie'],['Herramientas','After Effects · Rive'],['Entregables','Animaciones y prototipos']],
    items:[
      {icon:'play',  title:'Micro-interacciones', desc:'Detalles que enamoran.', tags:['CSS','GSAP'], detail:'Animaciones sutiles que dan feedback y personalidad a la interfaz.', page:'projecte1.html'},
      {icon:'wave',  title:'Motion graphics', desc:'Historias en movimiento.', tags:['After Effects','Lottie'], detail:'Piezas animadas para producto, redes y presentaciones.', page:'projecte2.html'},
      {icon:'layers',title:'Scroll storytelling', desc:'Narrativa al desplazar.', tags:['GSAP','ScrollTrigger'], detail:'Experiencias web narrativas guiadas por el scroll.', page:'projectes.html'}
    ]},
  { id:'sobre-mi-contacto', n:'07', name:'Sobre mí & Contacto', hue:160,
    intro:'Desarrollador creativo con pasión por las interfaces que parecen ciencia ficción. Me gusta unir diseño, código y una dosis de locura técnica para que lo difícil parezca sencillo.',
    highlights:['Perfil profesional y trayectoria','Forma de trabajo: iteraciones cortas y comunicación clara','Contacto directo mediante el formulario (o el vaso holográfico)'],
    ficha:[['Perfil','Desarrollador creativo'],['Modalidad','Remoto / híbrido'],['Idiomas','Castellano · Inglés'],['Respuesta','En menos de 48 h'],['Disponibilidad','Proyectos y colaboraciones']],
    items:[
      {icon:'user',  title:'Perfil', desc:'Quién soy y cómo trabajo.', tags:['Bio','CV'], detail:'Desarrollador creativo con pasión por las interfaces que parecen ciencia ficción.', page:'projectes.html'},
      {icon:'mail',  title:'Contacto', desc:'Hablemos de tu proyecto.', tags:['Email','Formulario'], detail:'Escríbeme y cuéntame tu idea; respondo en menos de 48 horas.', page:'#contacto'}
    ]}
];

/* Proyectos destacados (se muestran cuando no hay ninguna porción seleccionada) */
const FEATURED = [
  { icon:'cube', hue:190, title:'Pizza Holográfica · Portfolio 3D', desc:'Este mismo portfolio interactivo.',
    detail:'Escena SVG de precisión milimétrica con porciones 3D extruidas por capas, zonas clicables exactas, navegación por teclado y diseño responsive.',
    tags:['HTML5','CSS3','JavaScript','SVG','Canvas'], page:'projecte1.html' },
  { icon:'chip', hue:28, title:'Panel IoT en tiempo real', desc:'Sensores ESP32 conectados.',
    detail:'Telemetría por MQTT con un panel web que se actualiza en vivo y permite controlar dispositivos de forma remota.',
    tags:['ESP32','MQTT','WebSocket','Grafana'], page:'projecte2.html' }
];

/* Ficha del portfolio (vista general) */
const GENERAL_FICHA = [['Áreas','7 categorías'],['Destacados','2 proyectos'],['Tecnologías','HTML · CSS · JS · SVG'],['Interacción','Ratón, teclado y táctil'],['Contacto','Vaso holográfico o formulario']];

/* Geometría exacta de cada porción, medida sobre pizza-completa.png (1448×1086):
   apex = vértice central · crop = contorno para recortar/clic · hole = contorno del hueco.
   No hace falta tocarla salvo que cambies la imagen. */
const GEOM = [{"apex":[718,502],"tight":[[500,358],[500,369],[718,502],[700,275],[620,291],[550,321]],"crop":[[497,357],[496,369],[712,502],[718,505],[721,503],[705,293],[702,273],[698,272],[620,288],[548,319]],"hole":[[494,354],[492,361],[492,370],[496,375],[710,506],[718,509],[724,506],[725,494],[707,273],[704,269],[698,268],[616,285],[546,315]]},{"apex":[732,500],"tight":[[924,356],[868,311],[861,307],[797,281],[726,269],[732,500],[914,373]],"crop":[[927,355],[870,309],[861,304],[797,278],[728,266],[724,267],[723,289],[729,501],[732,503],[916,375],[924,363]],"hole":[[930,352],[872,305],[865,301],[801,275],[728,262],[722,263],[719,267],[724,482],[726,504],[732,507],[738,505],[918,379],[922,375],[931,358]]},{"apex":[751,519],"tight":[[1031,540],[1022,473],[1016,459],[991,413],[943,370],[751,519],[1010,550]],"crop":[[1034,541],[1025,472],[1019,458],[994,412],[943,367],[748,518],[749,521],[756,523],[1010,553]],"hole":[[1038,542],[1029,471],[1022,455],[997,409],[952,368],[943,363],[932,369],[749,511],[744,517],[744,521],[747,525],[756,527],[1005,557],[1014,556],[1035,546]]},{"apex":[745,532],"tight":[[745,532],[866,731],[880,762],[909,774],[912,773],[949,746],[1000,690],[1026,631],[1031,570]],"crop":[[742,531],[750,547],[863,732],[878,764],[909,777],[914,775],[951,748],[1003,691],[1029,632],[1034,576],[1033,568],[1027,566],[745,529]],"hole":[[739,528],[738,534],[860,735],[876,768],[905,780],[910,781],[916,779],[953,752],[1006,694],[1033,633],[1038,568],[1035,564],[748,525],[741,526]]},{"apex":[718,534],"tight":[[718,534],[606,750],[605,770],[639,783],[698,795],[792,795],[850,780],[860,768]],"crop":[[716,532],[603,749],[602,771],[639,786],[698,798],[792,798],[852,782],[863,769],[861,763],[722,534],[718,531]],"hole":[[714,528],[711,531],[599,748],[599,774],[603,777],[635,789],[698,802],[792,802],[854,786],[867,770],[867,766],[725,531],[722,528]]},{"apex":[702,531],"tight":[[702,531],[424,594],[427,609],[470,680],[532,729],[577,768],[600,745],[603,729]],"crop":[[705,530],[700,528],[427,590],[421,593],[424,610],[467,681],[530,731],[577,771],[603,746],[606,730],[705,533]],"hole":[[709,529],[706,525],[700,524],[420,588],[417,592],[420,611],[424,620],[464,684],[528,735],[573,774],[581,774],[606,749],[610,731],[709,534]]},{"apex":[694,511],"tight":[[412,494],[418,555],[430,575],[469,557],[694,511],[472,376],[430,430]],"crop":[[409,493],[415,556],[426,575],[430,578],[469,560],[691,515],[697,512],[695,508],[472,373],[467,377],[427,429]],"hole":[[405,492],[411,557],[423,578],[426,581],[430,582],[435,581],[469,564],[698,517],[701,513],[701,509],[697,504],[485,375],[472,369],[468,370],[424,426]]}];

/* Vaso holográfico (acceso a contacto): contorno de pajita + vaso + base, medido sobre la misma imagen.
   ring = elipse de la base donde aparece el anillo pulsante. */
const GLASS = {
  n: '00', id: 'contacto', name: 'Contacto / Comms',
  poly: [[366,147],[329,181],[285,213],[274,224],[268,237],[188,237],[153,243],[126,259],[116,281],[127,351],[141,392],[152,433],[160,474],[165,517],[163,520],[133,534],[117,549],[110,561],[108,580],[114,595],[129,611],[156,626],[183,634],[201,637],[239,638],[264,635],[281,631],[309,620],[323,611],[335,599],[341,589],[344,580],[344,568],[338,553],[323,537],[309,528],[291,521],[289,518],[315,299],[314,269],[303,245],[302,227],[317,210],[373,166],[379,156]],
  ring: { cx: 226, cy: 574, rx: 118, ry: 64 }
};

/* ---------------------------------------------------------------------
   3. REFERENCIAS Y GEOMETRÍA
   --------------------------------------------------------------------- */
const IW = 1448, IH = 1086, K = 1000 / IW, NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
const stage = $('stage'), bg = $('bg'), holesSvg = $('holes'), hitsSvg = $('hits'),
      fly = $('fly'), stack = $('stack'), tip = $('tip'), panel = $('panel'),
      modal = $('modal'), scrim = $('scrim'), err = $('err'), loader = $('loader'),
      dock = $('dock'), btnRestore = $('btnRestore'), glassRing = stage.querySelector('.glass-ring'),
      detalleBody = $('detalle-body'), detalleStatus = $('detalle-status');
const BASE_TITLE = document.title;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const smooth = () => (reduceMotion.matches ? 'auto' : 'smooth');
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const ptsStr = p => p.map(q => q.join(',')).join(' ');
/* Crea un elemento con clase y texto (textContent: seguro frente a inyección) */
function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

function centroid(p){
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < p.length; i++){
    const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length], f = x0 * y1 - x1 * y0;
    a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
  }
  a /= 2; return [cx / (6 * a), cy / (6 * a)];
}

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

/* ---------------------------------------------------------------------
   4. CAPAS SVG (huecos, zonas clicables, vaso) Y DOCK DE NAVEGACIÓN
   --------------------------------------------------------------------- */
const gH = document.createElementNS(NS, 'g'); gH.setAttribute('transform', 'scale(' + K + ')');
const gT = document.createElementNS(NS, 'g'); gT.setAttribute('transform', 'scale(' + K + ')');
holesSvg.appendChild(gH); hitsSvg.appendChild(gT);

(function addPlatePattern(){          // patrón con un trozo limpio de la mesa para rellenar los huecos
  const pp = CONFIG.PLATE_PATCH, d = document.createElementNS(NS, 'defs');
  d.innerHTML = '<pattern id="plate" patternUnits="userSpaceOnUse" x="0" y="0" width="' + pp.size + '" height="' + pp.size + '">' +
    '<image href="' + CONFIG.IMG_FULL + '" x="' + (-pp.x) + '" y="' + (-pp.y) + '" width="' + IW + '" height="' + IH + '" preserveAspectRatio="none"/></pattern>';
  holesSvg.insertBefore(d, holesSvg.firstChild);
})();

const hits = [], chips = [];
let glassOn = false;

/* --- 7 porciones: hueco + zona clicable + botón del dock --- */
SLICES.forEach((s, i) => {
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'hole-g');
  [['hole-tex', s.holePts], ['hole-tint', s.holePts], ['hole-glow', s.pts], ['hole-ring', s.pts]].forEach(([cls, pp]) => {
    const q = document.createElementNS(NS, 'polygon');
    q.setAttribute('points', ptsStr(pp)); q.setAttribute('class', cls); g.appendChild(q);
  });
  s.hole = g; gH.appendChild(g);

  const h = document.createElementNS(NS, 'polygon');
  h.setAttribute('points', ptsStr(s.pts)); h.setAttribute('class', 'hit');
  h.setAttribute('tabindex', '0'); h.setAttribute('role', 'button');
  h.setAttribute('aria-label', s.n + '. ' + s.name);
  h.addEventListener('click', e => { e.stopPropagation(); toggle(i); });
  h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(i); } });
  h.addEventListener('pointerenter', e => { showTip(s, e); chips[i].classList.add('hot'); });
  h.addEventListener('pointermove', moveTip);
  h.addEventListener('pointerleave', () => { tip.classList.remove('on'); chips[i].classList.remove('hot'); });
  h.addEventListener('focus', () => focusTip(s));
  h.addEventListener('blur', () => tip.classList.remove('on'));
  gT.appendChild(h); hits.push(h);

  const b = document.createElement('button');
  b.type = 'button'; b.className = 'chip'; b.title = s.n + ' · ' + s.name;
  b.innerHTML = '<span class="n"></span><span class="nm"></span>';
  b.children[0].textContent = s.n; b.children[1].textContent = s.name;
  b.addEventListener('click', e => { e.stopPropagation(); toggle(i); });
  b.addEventListener('pointerenter', () => hits[i].classList.add('hot'));
  b.addEventListener('pointerleave', () => hits[i].classList.remove('hot'));
  dock.insertBefore(b, btnRestore); chips.push(b);
});

/* --- Vaso holográfico: zona clicable (contorno exacto) + botón "00" en el dock --- */
const glassHit = document.createElementNS(NS, 'polygon');
glassHit.setAttribute('points', ptsStr(GLASS.poly)); glassHit.setAttribute('class', 'hit hit-glass');
glassHit.setAttribute('tabindex', '0'); glassHit.setAttribute('role', 'link');
glassHit.setAttribute('aria-label', GLASS.n + '. ' + GLASS.name + ': ir al formulario de contacto');
gT.appendChild(glassHit);

const chipGlass = document.createElement('button');
chipGlass.type = 'button'; chipGlass.className = 'chip glass'; chipGlass.title = GLASS.n + ' · ' + GLASS.name;
chipGlass.innerHTML = '<span class="n"></span><span class="nm"></span>';
chipGlass.children[0].textContent = GLASS.n; chipGlass.children[1].textContent = 'Contacto';
dock.insertBefore(chipGlass, dock.firstChild);

function setGlassHot(on){ stage.classList.toggle('glass-hot', on); chipGlass.classList.toggle('hot', on); glassHit.classList.toggle('hot', on); }
glassHit.addEventListener('click', e => { e.stopPropagation(); selectGlass(); });
glassHit.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectGlass(); } });
glassHit.addEventListener('pointerenter', e => { showTip(GLASS, e); stage.classList.add('glass-hot'); chipGlass.classList.add('hot'); });
glassHit.addEventListener('pointermove', moveTip);
glassHit.addEventListener('pointerleave', () => { tip.classList.remove('on'); stage.classList.remove('glass-hot'); chipGlass.classList.remove('hot'); });
glassHit.addEventListener('focus', () => { focusTip(GLASS); stage.classList.add('glass-hot'); });
glassHit.addEventListener('blur', () => { tip.classList.remove('on'); stage.classList.remove('glass-hot'); });
chipGlass.addEventListener('click', e => { e.stopPropagation(); selectGlass(); });
chipGlass.addEventListener('pointerenter', () => stage.classList.add('glass-hot'));
chipGlass.addEventListener('pointerleave', () => stage.classList.remove('glass-hot'));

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

/* --- Etiqueta flotante (tooltip) --- */
function showTip(s, e){ tip.textContent = s.n + ' · ' + s.name; tip.classList.add('on'); moveTip(e); }
function moveTip(e){                  // la etiqueta sigue al cursor (la porción 3D no)
  const r = stage.getBoundingClientRect();
  let x = e.clientX - r.left + 16, y = e.clientY - r.top + 18;
  x = Math.min(x, r.width - tip.offsetWidth - 6);
  tip.style.transform = 'translate(' + x + 'px,' + y + 'px)';
}
function focusTip(s){                 // con teclado: etiqueta anclada a la figura
  const r = stage.getBoundingClientRect();
  tip.textContent = s.n + ' · ' + s.name;
  tip.style.transform = 'translate(' + (s.c[0] / IW * r.width) + 'px,' + (s.c[1] / IH * r.height) + 'px)';
  tip.classList.add('on');
}

/* ---------------------------------------------------------------------
   5. PORCIÓN 3D: pose fija + sólido hecho de capas (grosor y corteza elevada)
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
   6. ESTADO: porción seleccionada · vaso (contacto) · restaurar · navegar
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
  const cur = decodeURIComponent(location.hash.slice(1));
  const mine = cur === GLASS.id || SLICES.some(s => s.id === cur);
  if (id === null && !mine) return;
  try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch (_) {}
}

/* Sincroniza dock, título de la pestaña y URL con el estado actual */
function updateUI(){
  chips.forEach((c, i) => { const on = i === active; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); });
  chipGlass.classList.toggle('on', glassOn); chipGlass.setAttribute('aria-pressed', glassOn);
  dock.classList.toggle('has-sel', active !== null || glassOn);                  // muestra "Restaurar pizza"
  const label = active !== null ? SLICES[active].name : (glassOn ? GLASS.name : null);
  document.title = label ? label + ' · ' + BASE_TITLE : BASE_TITLE;
  setHash(active !== null ? SLICES[active].id : (glassOn ? GLASS.id : null));
}

/* ----- Vaso: estado "seleccionado" (anillo pulsante) y salto suave al formulario ----- */
function setGlass(on){
  if (on === glassOn) return;
  glassOn = on; stage.classList.toggle('glass-on', on); updateUI();
}
function goContact(){
  const sec = $('contacto');
  sec.scrollIntoView({ behavior: smooth(), block: 'start' });
  sec.classList.remove('flash'); void sec.offsetWidth; sec.classList.add('flash');   // resalta la sección
  setTimeout(() => { if (glassOn) $('contacto-titulo').focus({ preventScroll: true }); }, reduceMotion.matches ? 50 : 800);
}
function selectGlass(scroll = true){
  if (!ready) return;
  setGlass(true);
  if (active !== null) restoreSlice();                  // el vaso y las porciones son excluyentes
  if (scroll) goContact();
}

/* ----- Porciones ----- */
function select(i){
  if (!ready || i === active) return;
  closeModal(true); setGlass(false);
  if (active !== null || holeIdx !== null) hardReset();
  const s = SLICES[i]; active = holeIdx = lastIdx = i;
  stack.replaceChildren(getStack(s)); placeFly(s);
  s.hole.classList.add('on');
  fly.style.display = 'block';
  anim = fly.animate(frames(s), { duration: reduceMotion.matches ? 1 : CONFIG.FLIGHT_MS, easing: 'cubic-bezier(.35,.7,.2,1)', fill: 'forwards' });
  fillPanel(s); renderDetalle(i);
  stage.classList.add('open'); tip.classList.remove('on');
  updateUI();
}

function restoreSlice(){
  if (active === null) return;
  closeModal(true);
  const a = anim, idx = active; active = null;
  stage.classList.remove('open');
  renderDetalle(null); updateUI();
  a.onfinish = () => {
    if (anim !== a) return;
    a.cancel(); anim = null; fly.style.display = 'none';
    SLICES[idx].hole.classList.remove('on'); holeIdx = null;
  };
  a.playbackRate = reduceMotion.matches ? 100 : 1.15;
  a.reverse();
}

/* Restaurar TODO: devuelve la porción a la pizza y quita la selección del vaso */
function restore(){ setGlass(false); restoreSlice(); }

const toggle = i => (i === active ? restore() : select(i));
function go(delta){                    // siguiente / anterior (circular)
  const n = SLICES.length, cur = active !== null ? active : (lastIdx !== null ? lastIdx : (delta > 0 ? -1 : 0));
  select((cur + delta + n) % n);
}

/* ---------------------------------------------------------------------
   7. DETALLE DINÁMICO (debajo de la pizza)
      Sin selección → información general + 2 proyectos destacados.
      Con porción   → contenido de esa categoría + ficha técnica lateral.
   --------------------------------------------------------------------- */
function buildShot(hue, icon, label){          // placeholder de captura con estética neón
  const f = el('figure', 'shot'); f.style.setProperty('--h', hue);
  f.setAttribute('role', 'img'); f.setAttribute('aria-label', 'Captura de ejemplo: ' + label);
  f.innerHTML = '<div class="shot-bar"><i></i><i></i><i></i></div><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[icon] + '</svg><span>CAPTURA 1280×720</span>';
  return f;
}

function buildCard(it, hue, idx){
  const a = el('article', 'card'); a.style.setProperty('--i', idx);
  a.append(buildShot(hue, it.icon, it.title));
  const body = el('div', 'card-body');
  body.append(el('h3', null, it.title), el('p', 'lead-s', it.desc), el('p', null, it.detail));
  const ul = el('ul', 'tags-l'); ul.setAttribute('aria-label', 'Tecnologías');
  it.tags.forEach(t => ul.appendChild(el('li', null, t)));
  const internal = it.page.charAt(0) === '#';
  const link = el('a', 'btn-neon' + (idx % 2 ? ' orange' : ''), internal ? 'Ir al formulario ▸' : 'Ver proyecto ▸');
  link.href = it.page; link.setAttribute('aria-label', (internal ? 'Ir al formulario: ' : 'Ver proyecto: ') + it.title);
  body.append(ul, link); a.appendChild(body);
  return a;
}

function buildFicha(title, rows, extra){
  const a = el('aside', 'ficha'); a.setAttribute('aria-label', title);
  a.appendChild(el('h3', null, title));
  const dl = el('dl');
  rows.forEach(([k, v]) => { const d = el('div'); d.append(el('dt', null, k), el('dd', null, v)); dl.appendChild(d); });
  a.appendChild(dl);
  if (extra) a.appendChild(extra);
  return a;
}

function actionBtn(text, cls, fn){ const b = el('button', 'btn-neon ' + cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }

function buildGeneral(){
  const grid = el('div', 'detalle-grid'), main = el('div', 'detalle-main');
  const head = el('header', 'sec-head');
  const h2 = el('h2', null, 'Información general'); h2.id = 'detalle-titulo';
  head.append(el('p', 'eyebrow', 'Portfolio · visión general'), h2,
    el('p', 'lead', 'Un portfolio donde cada porción de la pizza holográfica es una categoría de trabajo. Selecciona una porción para ver su contenido aquí abajo, o pulsa el vaso para ir directamente al formulario de contacto.'));
  main.appendChild(head);

  const stats = el('div', 'stats');
  [['7', 'Categorías'], ['2', 'Destacados'], ['0', 'Librerías externas']].forEach(([n, t]) => {
    const s = el('div', 'stat'); s.append(el('b', null, n), el('span', null, t)); stats.appendChild(s);
  });
  main.appendChild(stats);

  main.appendChild(el('h3', null, 'Proyectos destacados'));
  const cards = el('div', 'cards');
  FEATURED.forEach((f, i) => cards.appendChild(buildCard(f, f.hue, i)));
  main.appendChild(cards);

  const more = el('p', 'more'); const all = el('a', 'btn-neon ghost', 'Ver todos los proyectos ▸'); all.href = 'projectes.html';
  more.appendChild(all); main.appendChild(more);

  const acts = el('div', 'acts');
  acts.appendChild(actionBtn('Empezar por 01 · ' + SLICES[0].name + ' ▸', '', () => select(0)));
  grid.append(main, buildFicha('Ficha del portfolio', GENERAL_FICHA, acts));
  return grid;
}

function buildCategoria(s, i){
  const grid = el('div', 'detalle-grid'), main = el('div', 'detalle-main');
  const head = el('header', 'sec-head');
  const h2 = el('h2', null, s.name); h2.id = 'detalle-titulo';
  head.append(el('p', 'eyebrow', s.n + ' · Categoría'), h2, el('p', 'lead', s.intro));
  const ul = el('ul', 'highlights'); s.highlights.forEach(t => ul.appendChild(el('li', null, t)));
  head.appendChild(ul); main.appendChild(head);

  main.appendChild(el('h3', null, 'Proyectos y especialidades'));
  const cards = el('div', 'cards');
  s.items.forEach((it, k) => cards.appendChild(buildCard(it, s.hue, k)));
  main.appendChild(cards);

  const more = el('p', 'more'); const all = el('a', 'btn-neon ghost', 'Ver todos los proyectos ▸'); all.href = 'projectes.html';
  more.appendChild(all); main.appendChild(more);

  // ficha técnica: datos + tecnologías de la categoría + acciones
  const techs = [...new Set(s.items.flatMap(it => it.tags))];
  const wrap = el('div');
  const tl = el('ul', 'tags-l'); tl.setAttribute('aria-label', 'Tecnologías de la categoría');
  techs.forEach(t => tl.appendChild(el('li', null, t)));
  const acts = el('div', 'acts');
  acts.append(
    actionBtn('Siguiente categoría ▸', '', () => go(1)),
    actionBtn('↑ Volver a la pizza', 'ghost', () => stage.scrollIntoView({ behavior: smooth(), block: 'start' })),
    actionBtn('Contactar ▸', 'orange', () => selectGlass())
  );
  wrap.append(tl, acts);
  grid.append(main, buildFicha('Ficha técnica', s.ficha, wrap));
  return grid;
}

function renderDetalle(i){
  detalleBody.replaceChildren(i === null ? buildGeneral() : buildCategoria(SLICES[i], i));
  detalleBody.classList.remove('fx'); void detalleBody.offsetWidth; detalleBody.classList.add('fx');   // reinicia la animación de entrada
  detalleStatus.textContent = i === null ? 'Mostrando la información general del portfolio.' : 'Mostrando la categoría ' + SLICES[i].name + '.';
  $('detalle-portfolio').setAttribute('aria-labelledby', 'detalle-titulo');
}

/* ---------------------------------------------------------------------
   8. PANEL LATERAL Y MODAL DE DETALLE RÁPIDO
   --------------------------------------------------------------------- */
function fillPanel(s){
  $('pSub').textContent = s.n + ' · ' + s.name;
  const box = $('pItems'); box.replaceChildren();
  s.items.forEach(it => {
    const d = document.createElement('div'); d.className = 'item';
    d.innerHTML = '<div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[it.icon] + '</svg></div>' +
      '<div><b></b><p></p><button class="btn" type="button">Ver detalles ▸</button></div>';
    d.querySelector('b').textContent = it.title;
    d.querySelector('p').textContent = it.desc;
    const btn = d.querySelector('button');
    btn.addEventListener('click', e => { e.stopPropagation(); openModal(it, btn); });
    d.addEventListener('click', e => { e.stopPropagation(); openModal(it, btn); });
    box.appendChild(d);
  });
  box.scrollTop = 0;
}

let lastFocus = null;
function openModal(it, trigger){
  lastFocus = trigger || document.activeElement;
  $('mTitle').textContent = it.title;
  $('mText').textContent = it.detail;
  const t = $('mTags'); t.replaceChildren();
  it.tags.forEach(x => t.appendChild(el('span', null, x)));
  $('mLink').href = it.page;
  $('mLink').textContent = it.page.charAt(0) === '#' ? 'Ir al formulario ▸' : 'Abrir proyecto ▸';
  modal.classList.add('on'); scrim.classList.add('on');
  setTimeout(() => { if (modal.classList.contains('on')) $('mClose').focus({ preventScroll: true }); }, 180);   // el botón no admite foco hasta que acaba de aparecer
}
function closeModal(silent){
  if (!modal.classList.contains('on')) return;
  modal.classList.remove('on'); scrim.classList.remove('on');
  if (!silent && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}

/* ---------------------------------------------------------------------
   9. FORMULARIO DE CONTACTO: validación HTML5 (required + pattern) + feedback en tiempo real
      La validez la decide el navegador (f.validity); aquí solo se muestra el estado y los mensajes.
   --------------------------------------------------------------------- */
const form = $('contactForm'), fStatus = $('c-status'), fBar = $('c-bar'), fProg = $('c-progress'), fCount = $('c-count');
const FIELDS = [...form.querySelectorAll('input, select, textarea')];
const REQUIRED = FIELDS.filter(f => f.required);
const touched = new Set();

const MSG = {   // mensajes en español según el tipo de error
  'c-nombre': { valueMissing: 'Escribe tu nombre.', tooShort: 'Mínimo 2 caracteres.', patternMismatch: 'Solo letras, espacios, guiones y apóstrofes (2–60 caracteres).' },
  'c-email':  { valueMissing: 'Escribe tu email.', typeMismatch: 'Formato no válido: falta la @ o el dominio.', patternMismatch: 'Debe incluir @ y un dominio con punto (ej. nombre@dominio.com).' },
  'c-tel':    { patternMismatch: 'Entre 9 y 15 dígitos; puede empezar por + y llevar espacios.' },
  'c-asunto': { valueMissing: 'Elige un asunto.' },
  'c-mensaje':{ valueMissing: 'Escribe tu mensaje.', tooShort: f => 'Mínimo 20 caracteres (llevas ' + f.value.length + ').' },
  'c-priv':   { valueMissing: 'Debes aceptar para poder enviar.' }
};
function errorText(f){
  const v = f.validity, m = MSG[f.id] || {};
  for (const k of ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooShort', 'tooLong']){
    if (v[k]){ const t = m[k]; return typeof t === 'function' ? t(f) : (t || f.validationMessage); }
  }
  return f.validationMessage;
}
/* Pinta el estado de un campo: verde (correcto), rojo (error) o neutro */
function paint(f, force){
  const wrap = f.closest('.field'), msg = wrap.querySelector('.msg');
  const empty = f.type === 'checkbox' ? !f.checked : f.value === '';
  const show = force || touched.has(f) || !empty;          // mientras escribe; los vacíos solo tras salir del campo o enviar
  wrap.classList.remove('ok', 'bad'); f.removeAttribute('aria-invalid'); msg.textContent = '';
  if (!show) return;
  if (f.validity.valid){
    if (empty) return;                                     // opcional y vacío: neutro
    wrap.classList.add('ok'); msg.textContent = '✓ Correcto';
  } else {
    wrap.classList.add('bad'); msg.textContent = errorText(f); f.setAttribute('aria-invalid', 'true');
  }
}
function updateProgress(){
  const ok = REQUIRED.filter(f => f.validity.valid).length;
  fBar.style.width = ok / REQUIRED.length * 100 + '%';
  fProg.textContent = ok + ' / ' + REQUIRED.length + ' campos correctos';
  fCount.textContent = $('c-mensaje').value.length + ' / 600';
}
FIELDS.forEach(f => {
  f.addEventListener('input', () => { paint(f); updateProgress(); });
  f.addEventListener('change', () => { touched.add(f); paint(f); updateProgress(); });
  f.addEventListener('blur', () => { touched.add(f); paint(f); });
});

/* Envío con campos inválidos: el navegador dispara "invalid" en cada uno. Se suprime su burbuja nativa,
   se muestran los mensajes en línea y se enfoca el primero. */
let focusedInvalid = false;
$('c-send').addEventListener('click', () => { focusedInvalid = false; fStatus.textContent = ''; fStatus.className = 'form-status'; });
form.addEventListener('invalid', e => {
  e.preventDefault(); touched.add(e.target); paint(e.target, true);
  if (!focusedInvalid){ focusedInvalid = true; e.target.focus(); }
  updateProgress();
}, true);
form.addEventListener('submit', e => {
  e.preventDefault();                                       // simulación: no hay servidor
  const nombre = $('c-nombre').value.trim().split(/\s+/)[0];
  form.reset(); touched.clear(); FIELDS.forEach(f => paint(f)); updateProgress();
  fStatus.className = 'form-status ok';
  fStatus.textContent = '✓ Mensaje enviado (simulación). ¡Gracias, ' + nombre + '! Te responderé en menos de 48 horas.';
  setGlass(false);
});
form.addEventListener('reset', () => setTimeout(() => { touched.clear(); FIELDS.forEach(f => paint(f)); updateProgress(); }));

/* ---------------------------------------------------------------------
   10. EVENTOS
   --------------------------------------------------------------------- */
$('mClose').addEventListener('click', e => { e.stopPropagation(); closeModal(); });
$('mLink').addEventListener('click', () => closeModal(true));
scrim.addEventListener('click', () => closeModal());
$('pBack').addEventListener('click', e => { e.stopPropagation(); restore(); });
$('pMore').addEventListener('click', e => { e.stopPropagation(); $('detalle-portfolio').scrollIntoView({ behavior: smooth(), block: 'start' }); });
$('pPrev').addEventListener('click', e => { e.stopPropagation(); go(-1); });
$('pNext').addEventListener('click', e => { e.stopPropagation(); go(1); });
btnRestore.addEventListener('click', e => { e.stopPropagation(); restore(); });

/* Clic fuera del menú (o en el hueco / la mesa) → restaurar */
stage.addEventListener('click', e => {
  if (e.target.closest('.panel')) return;
  restore();
});

/* Teclado: 0 = contacto · 1-7 eligen · ← → navegan · Esc cierra el detalle o restaura.
   Se ignora mientras se escribe en el formulario. */
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  const modalOn = modal.classList.contains('on');
  if (e.key === 'Escape'){ modalOn ? closeModal() : restore(); return; }
  if (modalOn){                                   // el foco no sale del modal
    if (e.key === 'Tab'){
      const f = [$('mLink'), $('mClose')], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
    return;
  }
  if (e.key === '0'){ selectGlass(); return; }
  const num = parseInt(e.key, 10);
  if (num >= 1 && num <= SLICES.length){ select(num - 1); }
  else if (e.key === 'ArrowRight'){ e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft'){ e.preventDefault(); go(-1); }
});

/* Enlaces directos: #proyectos-3d abre esa porción · #contacto activa el vaso */
const idFromHash = () => decodeURIComponent(location.hash.slice(1));
window.addEventListener('hashchange', () => {
  const id = idFromHash();
  if (id === GLASS.id){ setGlass(true); restoreSlice(); return; }    // el navegador ya hace el scroll al ancla
  const i = SLICES.findIndex(s => s.id === id);
  if (i >= 0) select(i); else if (id === '') restore();
});

/* Reajuste al cambiar el tamaño de la ventana */
window.addEventListener('resize', () => {
  setK();
  if (anim && holeIdx !== null){ try { anim.effect.setKeyframes(frames(SLICES[holeIdx])); } catch (_) {} }
});

/* ---------------------------------------------------------------------
   11. ARRANQUE
   --------------------------------------------------------------------- */
renderDetalle(null);            // estado inicial: información general + 2 destacados
updateProgress();

function boot(){
  if (ready) return;
  ready = true; setK(); buildGlassGlow(); loader.classList.add('off');
  const id = idFromHash();
  if (id === GLASS.id) setGlass(true);
  else { const i = SLICES.findIndex(s => s.id === id); if (i >= 0) setTimeout(() => select(i), 500); }
}
bg.addEventListener('error', () => {
  loader.classList.add('off');
  err.innerHTML = 'No se pudo cargar <code>' + CONFIG.IMG_FULL + '</code>.<br>Coloca la imagen en la misma carpeta que <code>index.html</code><br>o corrige la ruta en <code>CONFIG</code> al inicio de <code>script.js</code>.';
  err.classList.add('on');
});
bg.addEventListener('load', boot, { once: true });
bg.src = CONFIG.IMG_FULL;
if (bg.complete && bg.naturalWidth) boot();
