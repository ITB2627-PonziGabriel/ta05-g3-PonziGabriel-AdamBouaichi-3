'use strict';
/* =====================================================================
   PIEZAS COMUNES a todas las páginas
   $ y el() · iconos · pestañas accesibles · datos personales en cabecera y pie
   ===================================================================== */
const $ = id => document.getElementById(id);

/* Crea un elemento con clase y texto (textContent: seguro frente a inyección) */
function el(tag, cls, text){
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

const ICONS = {
  code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
  chip:'<rect x="7" y="7" width="10" height="10"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  wave:'<path d="M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>'
};
function icon(name){
  const s = el('span', 'ico');
  s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>';   // ICONS es una constante nuestra
  return s;
}

/* Lista de tecnologías en forma de etiquetas */
function tagList(stack){
  const ul = el('ul', 'tags-l'); ul.setAttribute('aria-label', t('label.stack'));
  stack.forEach(s => ul.append(el('li', null, s)));
  return ul;
}
/* Filas término / valor de una ficha <dl> */
function fillSheet(dl, rows){
  dl.replaceChildren(...rows.flatMap(([k, v]) => [el('dt', null, tx(k)), el('dd', null, tx(v))]));
}
const categoryOf = p => CATEGORIES.find(c => c.id === p.category);
const kindText = p => t('kind.' + p.kind);
const resultLabel = p => t(p.measured ? 'label.result' : 'label.goal');

/* ---------- Pestañas (patrón ARIA «tabs»: flechas, Inicio y Fin) ---------- */
function initTabs(root){
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const show = (tab, focus) => {
    tabs.forEach(b => {
      const on = b === tab;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      $(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => show(b));
    b.addEventListener('keydown', e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); e.stopPropagation();                 // las flechas no cambian de porción mientras se usan las pestañas
      show(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  show(tabs[0]);
  return () => show(tabs[0]);                                  // función para volver a la primera pestaña
}

/* ---------- Diálogos ---------- */
/* El foco da la vuelta dentro del diálogo (Tab y Mayús+Tab). Lo usan contacto y la vista rápida. */
function trapFocus(dialog){
  dialog.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = [...dialog.querySelectorAll('a[href], button, input, select, textarea')].filter(n => !n.disabled && n.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  });
}

/* ---------- Datos personales (js/data.js) en cabecera, pie y título ---------- */
function fillProfile(){
  document.querySelectorAll('[data-profile]').forEach(n => { n.textContent = tx(PROFILE[n.dataset.profile]); });
  const list = $('social');
  list.replaceChildren(...SOCIAL.filter(s => s.url).map(s => {
    const li = el('li'), a = el('a', null, tx(s.name)); a.href = s.url; a.rel = 'me noopener';
    li.append(a); return li;
  }));
}
/* Título y descripción de la pestaña del navegador */
function setMeta(title, description){
  document.title = title + ' · ' + PROFILE.name;
  if (description) document.querySelector('meta[name="description"]').content = description;
}
fillProfile();
document.addEventListener('langchange', fillProfile);
