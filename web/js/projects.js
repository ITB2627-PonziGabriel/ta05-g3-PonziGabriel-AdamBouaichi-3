'use strict';
/* =====================================================================
   FUNCIONALIDAD 3 · Filtro y buscador de proyectos (projectes.html)
   ---------------------------------------------------------------------
   · Filtra PROJECTS (js/data.js) por categoría y por texto a la vez.
   · Muestra cuántos resultados hay y los reparte en páginas: caben tantas
     tarjetas como permita la ventana, así no hace falta scroll.
   · El estado se guarda en la URL (?cat=…&q=…&page=…&project=…): se puede
     compartir el enlace o recargar sin perder el filtro.
   Funciones: matches() · fitPage() · render() · readURL() · writeURL() · openQuick()
   ===================================================================== */
(function projectList(){
  const search = $('q'), chips = $('filters'), grid = $('grid'), counter = $('count'), empty = $('empty'),
        pager = $('pager'), pageText = $('pageText'), quick = $('quick'), tpl = $('card-tpl');
  const state = { cat: '', q: '', page: 1, project: '' };

  /* Sin mayúsculas ni acentos: «automatizacion» encuentra «Automatización» */
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  /* ---------- Filtro ---------- */
  function matches(p){
    if (state.cat && p.category !== state.cat) return false;
    const text = plain([tx(p.title), tx(p.summary), tx(categoryOf(p).name), ...p.stack].join(' '));
    return plain(state.q).split(/\s+/).every(word => text.includes(word));      // todas las palabras, en cualquier orden
  }

  /* ---------- Tarjetas (se clonan de la <template> de projectes.html) ---------- */
  function card(p){
    const n = tpl.content.cloneNode(true), a = n.querySelector('article'), cat = categoryOf(p);
    a.style.setProperty('--h', cat.hue);
    a.querySelector('.ico').replaceWith(icon(p.icon));
    a.querySelector('.card-cat').textContent = tx(cat.name);
    a.querySelector('h3').textContent = tx(p.title);
    a.querySelector('.card-sum').textContent = tx(p.summary);
    a.querySelector('.card-goal').replaceChildren(el('strong', null, resultLabel(p) + ': '), tx(p.result));
    a.querySelector('.tags-l').replaceWith(tagList(p.stack.slice(0, 3)));
    const link = a.querySelector('a'), btn = a.querySelector('button');
    if (p.page){                                               // los dos primeros enlazan a su página de detalle
      link.href = p.page; link.textContent = t('card.view') + ' ▸'; link.setAttribute('aria-label', t('card.view') + ': ' + tx(p.title)); btn.remove();
    } else {                                                   // el resto abre la vista rápida: ningún enlace sin destino
      btn.textContent = t('card.quick'); btn.setAttribute('aria-label', t('card.quick') + ': ' + tx(p.title));
      btn.addEventListener('click', () => openQuick(p.id)); link.remove();
    }
    return n;
  }

  /* ---------- Paginación según el espacio libre ----------
     Prueba con el máximo de filas y quita una hasta que todo cabe en la rejilla. */
  function fitPage(list){
    const fits = () => { const c = grid.lastElementChild; return c.offsetTop + c.offsetHeight <= grid.clientHeight + 1; };
    grid.replaceChildren(...list.slice(0, 1).map(card));
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    for (let rows = Math.ceil(list.length / cols); rows >= 1; rows--){
      const size = rows * cols, pages = Math.ceil(list.length / size);
      let ok = true;
      for (let p = 0; p < pages && ok; p++){ grid.replaceChildren(...list.slice(p * size, (p + 1) * size).map(card)); ok = fits(); }
      if (ok || rows === 1) return { size, pages };
    }
    return { size: 1, pages: 1 };                              // lista vacía
  }

  function render(){
    const list = PROJECTS.filter(matches), cat = CATEGORIES.find(c => c.id === state.cat);
    counter.replaceChildren(t(list.length === 1 ? 'list.count1' : 'list.count', { n: list.length, total: PROJECTS.length }), ' ', el('span', 'count-cat', cat ? t('list.incat', { name: tx(cat.name) }) : ''));
    chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.value === state.cat));
    empty.hidden = list.length > 0; grid.hidden = list.length === 0;
    if (!list.length){ grid.replaceChildren(); pager.hidden = true; writeURL(); return; }

    pager.hidden = false;                                      // primero con paginador: así se reserva su sitio
    const { size, pages } = fitPage(list);
    state.page = Math.min(Math.max(1, state.page), pages);
    grid.replaceChildren(...list.slice((state.page - 1) * size, state.page * size).map(card));
    pageText.textContent = t('list.page', { n: state.page, total: pages });
    $('pagePrev').disabled = state.page === 1; $('pageNext').disabled = state.page === pages;
    pager.classList.toggle('single', pages === 1);
    writeURL();
  }

  /* ---------- Estado en la URL ---------- */
  function readURL(){
    const p = new URLSearchParams(location.search);
    state.cat = CATEGORIES.some(c => c.id === p.get('cat')) ? p.get('cat') : '';
    state.q = p.get('q') || ''; state.page = parseInt(p.get('page'), 10) || 1;
    state.project = PROJECTS.some(x => x.id === p.get('project')) ? p.get('project') : '';
    search.value = state.q;
  }
  function writeURL(){
    const p = new URLSearchParams();
    if (state.cat) p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    if (state.page > 1) p.set('page', state.page);
    if (state.project) p.set('project', state.project);
    const qs = p.toString();
    try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (_) { /* algunos navegadores no lo permiten con file:// */ }
  }

  /* ---------- Vista rápida (<dialog>) de los proyectos sin página propia ---------- */
  function fillQuick(){
    const p = PROJECTS.find(x => x.id === state.project), cat = categoryOf(p);
    quick.style.setProperty('--h', cat.hue);
    $('quick-cat').textContent = tx(cat.name);
    $('quick-title').textContent = tx(p.title);
    $('quick-text').textContent = tx(p.description);
    fillSheet($('quick-sheet'), [[resultLabel(p), p.result], [t('label.show'), p.show], [t('label.type'), kindText(p)]]);
    $('quick-tags').replaceChildren(tagList(p.stack));
    $('quick-link').hidden = !p.page; if (p.page) $('quick-link').href = p.page;
  }
  function openQuick(id){
    state.project = id; fillQuick(); writeURL();
    if (!quick.open) quick.showModal();
  }
  function stepQuick(delta){                                   // anterior / siguiente en todo el catálogo (circular)
    const i = PROJECTS.findIndex(x => x.id === state.project);
    openQuick(PROJECTS[(i + delta + PROJECTS.length) % PROJECTS.length].id);
  }

  /* ---------- Eventos ---------- */
  function buildChips(){
    const mk = (value, n, name) => {
      const b = el('button', 'chip'); b.type = 'button'; b.value = value; b.title = name;
      if (n) b.append(el('span', 'n', n), ' ');
      b.append(el('span', 'nm', name));
      b.addEventListener('click', () => { state.cat = value; state.page = 1; render(); });
      const li = el('li'); li.append(b); return li;
    };
    chips.replaceChildren(mk('', '', t('list.allcats')), ...CATEGORIES.map((c, i) => mk(c.id, '0' + (i + 1), tx(c.name))));
  }
  search.addEventListener('input', () => { state.q = search.value.trim(); state.page = 1; render(); });
  $('searchForm').addEventListener('submit', e => e.preventDefault());
  $('clear').addEventListener('click', () => { state.cat = state.q = search.value = ''; state.page = 1; render(); search.focus(); });
  $('pagePrev').addEventListener('click', () => { state.page--; render(); });
  $('pageNext').addEventListener('click', () => { state.page++; render(); });
  $('quick-close').addEventListener('click', () => quick.close());
  $('quick-prev').addEventListener('click', () => stepQuick(-1));
  $('quick-next').addEventListener('click', () => stepQuick(1));
  quick.addEventListener('click', e => { if (e.target === quick) quick.close(); });
  quick.addEventListener('close', () => { state.project = ''; writeURL(); });

  trapFocus(quick);

  function start(){ setMeta(t('list.title'), t('list.desc')); buildChips(); render(); if (state.project) fillQuick(); }
  document.addEventListener('langchange', start);
  let timer; window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  document.fonts.ready.then(render);                           // la fuente cambia el alto de las tarjetas

  readURL(); start();
  if (state.project) openQuick(state.project);                 // enlace directo: projectes.html?project=vlan-lab
})();
