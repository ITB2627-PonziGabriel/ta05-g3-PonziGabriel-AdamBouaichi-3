'use strict';
/* =====================================================================
   PÁGINAS DE DETALLE (projecte1.html y projecte2.html)
   Rellena la página con PROJECTS[data-project] de js/data.js:
   carrusel de imágenes, pestañas (con tabla de resultados), ficha técnica
   y anterior / siguiente.
   ===================================================================== */
(function projectDetail(){
  const index = Number(document.querySelector('main').dataset.project), p = PROJECTS[index], d = p.detail;
  const img = $('shot'), caption = $('shot-text'), dots = $('dots');
  let current = 0;

  /* ---------- Carrusel ---------- */
  function showShot(i){
    current = (i + d.gallery.length) % d.gallery.length;
    const g = d.gallery[current];
    if (img.getAttribute('src') !== g.src) img.src = g.src;
    img.width = g.w; img.height = g.h; img.alt = tx(g.caption);
    caption.textContent = t('detail.shot', { n: current + 1, total: d.gallery.length }) + ' · ' + tx(g.caption);
    [...dots.children].forEach((li, k) => li.firstChild.setAttribute('aria-current', k === current));
  }
  dots.replaceChildren(...d.gallery.map((_, i) => {
    const b = el('button', 'dot'); b.type = 'button'; b.addEventListener('click', () => showShot(i));
    const li = el('li'); li.append(b); return li;
  }));
  $('shotPrev').addEventListener('click', () => showShot(current - 1));
  $('shotNext').addEventListener('click', () => showShot(current + 1));
  $('gallery').addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showShot(current + 1);
    else if (e.key === 'ArrowLeft') showShot(current - 1);
  });

  /* ---------- Anterior / siguiente en el catálogo (circular) ----------
     Los proyectos sin página propia se abren en la vista rápida del listado. */
  function neighbour(link, delta){
    const q = PROJECTS[(index + delta + PROJECTS.length) % PROJECTS.length];
    link.href = q.page || 'projectes.html?project=' + q.id;
    link.querySelector('b').textContent = tx(q.title);
  }

  /* ---------- Tabla de resultados: la primera columna es el encabezado de cada fila ---------- */
  function fillTable(table, data){
    const cell = (tag, text, scope) => { const c = el(tag, null, tx(text)); if (scope) c.scope = scope; return c; };
    const row = cells => { const r = el('tr'); r.append(...cells); return r; };
    table.caption.textContent = tx(data.caption);
    table.tHead.replaceChildren(row(data.head.map(h => cell('th', h, 'col'))));
    table.tBodies[0].replaceChildren(...data.rows.map(([name, ...values]) => row([cell('th', name, 'row'), ...values.map(v => cell('td', v))])));
  }

  function render(){
    setMeta(tx(p.title), tx(p.summary));
    $('d-cat').textContent = tx(categoryOf(p).name) + ' · ' + kindText(p);
    $('d-title').textContent = $('d-crumb').textContent = tx(p.title);
    $('d-lead').textContent = tx(p.summary);
    $('d-text').textContent = tx(p.description);
    $('d-result').replaceChildren(el('strong', null, resultLabel(p) + ': '), tx(p.result));
    $('d-process').replaceChildren(...d.process.map(x => el('li', null, tx(x))));
    fillTable($('d-results'), d.results);
    $('t-results').textContent = t(p.measured ? 'detail.results' : 'detail.goals');
    fillSheet($('d-sheet'), d.sheet);
    $('d-tags').replaceChildren(tagList(p.stack));
    [...dots.children].forEach((li, k) => li.firstChild.setAttribute('aria-label', t('detail.shot', { n: k + 1, total: d.gallery.length })));
    neighbour($('d-prev'), -1); neighbour($('d-next'), 1);
    showShot(current);
  }
  initTabs($('d-tabs'));
  document.addEventListener('langchange', render);
  render();
})();
