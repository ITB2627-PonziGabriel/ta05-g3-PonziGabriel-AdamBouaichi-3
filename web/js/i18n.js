'use strict';
/* =====================================================================
   IDIOMAS (en · es · ca)
   · En el HTML:  data-i18n="clave"                → cambia el texto
                  data-i18n-attr="aria-label:clave" → cambia un atributo
   · En el JS:    t('clave', {n: 3})  → texto de la interfaz
                  tx(objeto)          → texto de js/data.js
   El idioma elegido se recuerda en localStorage.
   ===================================================================== */
const STRINGS = {
  en: {
    'skip': 'Skip to content',
    'nav.main': 'Main', 'nav.home': 'Home', 'nav.projects': 'Projects', 'nav.p1': 'Project 1', 'nav.p2': 'Project 2', 'nav.contact': 'Contact',
    'logo.label': 'Pizza·Holo, home', 'lang.label': 'Language', 'footer.links': 'Links', 'footer.course': 'TA05 · ITB',
    'noscript': 'This portfolio needs JavaScript turned on.',

    'home.title': 'Portfolio · Holographic Pizza',
    'home.desc': 'Interactive portfolio with a holographic pizza: every slice is an area of work.',
    'home.stage': 'Interactive holographic pizza', 'home.zones': 'Pizza slices and glass',
    'home.hint': 'Pick a slice · the glass opens contact',
    'home.bgalt': 'Holographic pizza with seven slices next to a holographic glass with a straw',
    'home.loading': 'Loading scene', 'home.imgerror': 'The pizza image could not be loaded. Check the web/img folder.',
    'home.dock': 'Quick navigation', 'home.restore': 'Return the slice', 'home.keys': 'Keyboard shortcuts 0–7 and arrows',
    'home.general': 'General information', 'home.welcome': 'Welcome', 'home.featured': 'Featured projects', 'home.all': 'All projects',
    'home.profile': 'Profile', 'home.start': 'Start with slice 1',
    'home.glass': 'Contact', 'home.glasslabel': 'Contact: open the form',
    'home.stgeneral': 'Showing the general information.', 'home.stcat': 'Showing the category {name}.',
    'cat.of': 'Slice {n} of 7', 'cat.prev': 'Previous slice', 'cat.next': 'Next slice', 'cat.tabs': 'Slice content',
    'cat.overview': 'Overview', 'cat.projects': 'Projects', 'cat.stack': 'Ingredients', 'cat.stackintro': 'What this slice is made of:',
    'cat.filter': 'See in the list', 'cat.return': 'Return slice',

    'card.view': 'View project', 'card.quick': 'Quick view',
    'kind.academic': 'Academic project', 'kind.lab': 'Academic lab',
    'label.result': 'Measured result', 'label.goal': 'Measurable goal', 'label.show': 'Can be shown', 'label.stack': 'Technologies', 'label.type': 'Type',

    'list.title': 'Projects', 'list.desc': 'Full list of academic and lab projects, with search and filters by category.',
    'list.h1': 'All projects', 'list.lead': 'Academic and lab projects. Filter by slice or search by name or technology.',
    'list.search': 'Search projects', 'list.placeholder': 'Search: Linux, MQTT, Bash…', 'list.filters': 'Filter by category', 'list.allcats': 'All',
    'list.count': '{n} of {total} projects', 'list.count1': '1 of {total} projects', 'list.incat': 'in {name}',
    'list.empty': 'No project matches this search.', 'list.clear': 'Clear filters',
    'list.results': 'Results', 'list.pages': 'Result pages', 'list.prev': 'Previous page', 'list.next': 'Next page', 'list.page': 'Page {n} of {total}',
    'quick.close': 'Close', 'quick.prev': 'Previous project', 'quick.next': 'Next project',

    'detail.path': 'You are here', 'detail.gallery': 'Gallery', 'detail.prevshot': 'Previous image', 'detail.nextshot': 'Next image', 'detail.shot': 'Image {n} of {total}',
    'detail.tabs': 'Project details', 'detail.description': 'Description', 'detail.process': 'Process', 'detail.results': 'Results', 'detail.goals': 'Goals',
    'detail.sheet': 'Tech sheet', 'detail.nav': 'More projects', 'detail.back': 'Back to the pizza', 'detail.prev': 'Previous', 'detail.next': 'Next',

    'c.title': 'Contact', 'c.lead': 'Tell me what you need. Fields with * are required.', 'c.close': 'Close contact',
    'c.name': 'Name', 'c.email': 'Email', 'c.phone': 'Phone', 'c.optional': '(optional)', 'c.subject': 'Subject', 'c.message': 'Message', 'c.required': 'required',
    'c.phname': 'Your full name', 'c.phmessage': 'At least 20 characters',
    'c.s0': 'Choose a subject…', 'c.s1': 'Project proposal', 'c.s2': 'Teamwork', 'c.s3': 'Work placement', 'c.s4': 'Question',
    'c.privacy': 'I agree to the use of this data to answer my message.',
    'c.send': 'Send message', 'c.progress': '{n} / {total} required fields', 'c.note': 'Demo form: no data is sent.',
    'e.ok': 'Correct',
    'e.name.valueMissing': 'Write your name.', 'e.name.tooShort': 'At least 2 letters.', 'e.name.patternMismatch': 'Start with a letter; no digits.',
    'e.email.valueMissing': 'Write your email.', 'e.email.typeMismatch': 'The @ or the domain is missing.', 'e.email.patternMismatch': 'Use name@domain.com, with a dot.',
    'e.phone.patternMismatch': '9 to 12 digits, + is optional.',
    'e.subject.valueMissing': 'Choose a subject.',
    'e.message.valueMissing': 'Write your message.', 'e.message.tooShort': 'At least 20 characters ({n} so far).', 'e.message.customError': 'At least 20 characters ({n} so far).',
    'e.privacy.valueMissing': 'You must accept to send.',
    'c.sent': 'Thank you, {name}! The form is correct (demo: nothing was sent).'
  },

  es: {
    'skip': 'Saltar al contenido',
    'nav.main': 'Principal', 'nav.home': 'Inicio', 'nav.projects': 'Proyectos', 'nav.p1': 'Proyecto 1', 'nav.p2': 'Proyecto 2', 'nav.contact': 'Contacto',
    'logo.label': 'Pizza·Holo, inicio', 'lang.label': 'Idioma', 'footer.links': 'Enlaces', 'footer.course': 'TA05 · ITB',
    'noscript': 'Este portfolio necesita JavaScript activado.',

    'home.title': 'Portfolio · Pizza holográfica',
    'home.desc': 'Portfolio interactivo con una pizza holográfica: cada porción es un área de trabajo.',
    'home.stage': 'Pizza holográfica interactiva', 'home.zones': 'Porciones de la pizza y vaso',
    'home.hint': 'Elige una porción · el vaso abre contacto',
    'home.bgalt': 'Pizza holográfica de siete porciones junto a un vaso holográfico con pajita',
    'home.loading': 'Cargando escena', 'home.imgerror': 'No se ha podido cargar la imagen de la pizza. Revisa la carpeta web/img.',
    'home.dock': 'Navegación rápida', 'home.restore': 'Devolver la porción', 'home.keys': 'Atajos de teclado 0–7 y flechas',
    'home.general': 'Información general', 'home.welcome': 'Te doy la bienvenida', 'home.featured': 'Proyectos destacados', 'home.all': 'Todos los proyectos',
    'home.profile': 'Perfil', 'home.start': 'Empezar por la porción 1',
    'home.glass': 'Contacto', 'home.glasslabel': 'Contacto: abrir el formulario',
    'home.stgeneral': 'Mostrando la información general.', 'home.stcat': 'Mostrando la categoría {name}.',
    'cat.of': 'Porción {n} de 7', 'cat.prev': 'Porción anterior', 'cat.next': 'Porción siguiente', 'cat.tabs': 'Contenido de la porción',
    'cat.overview': 'Resumen', 'cat.projects': 'Proyectos', 'cat.stack': 'Ingredientes', 'cat.stackintro': 'De qué está hecha esta porción:',
    'cat.filter': 'Ver en el listado', 'cat.return': 'Devolver porción',

    'card.view': 'Ver proyecto', 'card.quick': 'Vista rápida',
    'kind.academic': 'Proyecto académico', 'kind.lab': 'Práctica de laboratorio',
    'label.result': 'Resultado medido', 'label.goal': 'Objetivo medible', 'label.show': 'Se puede mostrar', 'label.stack': 'Tecnologías', 'label.type': 'Tipo',

    'list.title': 'Proyectos', 'list.desc': 'Listado completo de proyectos académicos y de laboratorio, con buscador y filtros por categoría.',
    'list.h1': 'Todos los proyectos', 'list.lead': 'Proyectos académicos y de laboratorio. Filtra por porción o busca por nombre o tecnología.',
    'list.search': 'Buscar proyectos', 'list.placeholder': 'Buscar: Linux, MQTT, Bash…', 'list.filters': 'Filtrar por categoría', 'list.allcats': 'Todas',
    'list.count': '{n} de {total} proyectos', 'list.count1': '1 de {total} proyectos', 'list.incat': 'en {name}',
    'list.empty': 'Ningún proyecto coincide con la búsqueda.', 'list.clear': 'Quitar filtros',
    'list.results': 'Resultados', 'list.pages': 'Páginas de resultados', 'list.prev': 'Página anterior', 'list.next': 'Página siguiente', 'list.page': 'Página {n} de {total}',
    'quick.close': 'Cerrar', 'quick.prev': 'Proyecto anterior', 'quick.next': 'Proyecto siguiente',

    'detail.path': 'Estás aquí', 'detail.gallery': 'Galería', 'detail.prevshot': 'Imagen anterior', 'detail.nextshot': 'Imagen siguiente', 'detail.shot': 'Imagen {n} de {total}',
    'detail.tabs': 'Detalles del proyecto', 'detail.description': 'Descripción', 'detail.process': 'Proceso', 'detail.results': 'Resultados', 'detail.goals': 'Objetivos',
    'detail.sheet': 'Ficha técnica', 'detail.nav': 'Más proyectos', 'detail.back': 'Volver a la pizza', 'detail.prev': 'Anterior', 'detail.next': 'Siguiente',

    'c.title': 'Contacto', 'c.lead': 'Cuéntame qué necesitas. Los campos con * son obligatorios.', 'c.close': 'Cerrar contacto',
    'c.name': 'Nombre', 'c.email': 'Email', 'c.phone': 'Teléfono', 'c.optional': '(opcional)', 'c.subject': 'Asunto', 'c.message': 'Mensaje', 'c.required': 'obligatorio',
    'c.phname': 'Tu nombre y apellidos', 'c.phmessage': 'Mínimo 20 caracteres',
    'c.s0': 'Elige un asunto…', 'c.s1': 'Propuesta de proyecto', 'c.s2': 'Trabajo en equipo', 'c.s3': 'Prácticas en empresa', 'c.s4': 'Duda o consulta',
    'c.privacy': 'Acepto que se usen estos datos para responder a mi mensaje.',
    'c.send': 'Enviar mensaje', 'c.progress': '{n} / {total} campos obligatorios', 'c.note': 'Formulario de demostración: no se envía ningún dato.',
    'e.ok': 'Correcto',
    'e.name.valueMissing': 'Escribe tu nombre.', 'e.name.tooShort': 'Mínimo 2 letras.', 'e.name.patternMismatch': 'Empieza por una letra; sin números.',
    'e.email.valueMissing': 'Escribe tu email.', 'e.email.typeMismatch': 'Falta la @ o el dominio.', 'e.email.patternMismatch': 'Usa nombre@dominio.com, con punto.',
    'e.phone.patternMismatch': 'De 9 a 12 dígitos; el + es opcional.',
    'e.subject.valueMissing': 'Elige un asunto.',
    'e.message.valueMissing': 'Escribe tu mensaje.', 'e.message.tooShort': 'Mínimo 20 caracteres (llevas {n}).', 'e.message.customError': 'Mínimo 20 caracteres (llevas {n}).',
    'e.privacy.valueMissing': 'Debes aceptar para poder enviar.',
    'c.sent': '¡Gracias, {name}! El formulario es correcto (demostración: no se ha enviado nada).'
  },

  ca: {
    'skip': 'Salta al contingut',
    'nav.main': 'Principal', 'nav.home': 'Inici', 'nav.projects': 'Projectes', 'nav.p1': 'Projecte 1', 'nav.p2': 'Projecte 2', 'nav.contact': 'Contacte',
    'logo.label': 'Pizza·Holo, inici', 'lang.label': 'Idioma', 'footer.links': 'Enllaços', 'footer.course': 'TA05 · ITB',
    'noscript': 'Aquest portfoli necessita JavaScript activat.',

    'home.title': 'Portfoli · Pizza hologràfica',
    'home.desc': 'Portfoli interactiu amb una pizza hologràfica: cada porció és una àrea de treball.',
    'home.stage': 'Pizza hologràfica interactiva', 'home.zones': 'Porcions de la pizza i got',
    'home.hint': 'Tria una porció · el got obre contacte',
    'home.bgalt': 'Pizza hologràfica de set porcions al costat d’un got hologràfic amb canya',
    'home.loading': 'Carregant escena', 'home.imgerror': 'No s’ha pogut carregar la imatge de la pizza. Revisa la carpeta web/img.',
    'home.dock': 'Navegació ràpida', 'home.restore': 'Torna la porció', 'home.keys': 'Dreceres de teclat 0–7 i fletxes',
    'home.general': 'Informació general', 'home.welcome': 'Et dono la benvinguda', 'home.featured': 'Projectes destacats', 'home.all': 'Tots els projectes',
    'home.profile': 'Perfil', 'home.start': 'Comença per la porció 1',
    'home.glass': 'Contacte', 'home.glasslabel': 'Contacte: obre el formulari',
    'home.stgeneral': 'Es mostra la informació general.', 'home.stcat': 'Es mostra la categoria {name}.',
    'cat.of': 'Porció {n} de 7', 'cat.prev': 'Porció anterior', 'cat.next': 'Porció següent', 'cat.tabs': 'Contingut de la porció',
    'cat.overview': 'Resum', 'cat.projects': 'Projectes', 'cat.stack': 'Ingredients', 'cat.stackintro': 'De què està feta aquesta porció:',
    'cat.filter': 'Veure al llistat', 'cat.return': 'Torna la porció',

    'card.view': 'Veure projecte', 'card.quick': 'Vista ràpida',
    'kind.academic': 'Projecte acadèmic', 'kind.lab': 'Pràctica de laboratori',
    'label.result': 'Resultat mesurat', 'label.goal': 'Objectiu mesurable', 'label.show': 'Es pot mostrar', 'label.stack': 'Tecnologies', 'label.type': 'Tipus',

    'list.title': 'Projectes', 'list.desc': 'Llistat complet de projectes acadèmics i de laboratori, amb cercador i filtres per categoria.',
    'list.h1': 'Tots els projectes', 'list.lead': 'Projectes acadèmics i de laboratori. Filtra per porció o cerca per nom o tecnologia.',
    'list.search': 'Cerca projectes', 'list.placeholder': 'Cerca: Linux, MQTT, Bash…', 'list.filters': 'Filtra per categoria', 'list.allcats': 'Totes',
    'list.count': '{n} de {total} projectes', 'list.count1': '1 de {total} projectes', 'list.incat': 'a {name}',
    'list.empty': 'Cap projecte coincideix amb la cerca.', 'list.clear': 'Treu els filtres',
    'list.results': 'Resultats', 'list.pages': 'Pàgines de resultats', 'list.prev': 'Pàgina anterior', 'list.next': 'Pàgina següent', 'list.page': 'Pàgina {n} de {total}',
    'quick.close': 'Tanca', 'quick.prev': 'Projecte anterior', 'quick.next': 'Projecte següent',

    'detail.path': 'Ets aquí', 'detail.gallery': 'Galeria', 'detail.prevshot': 'Imatge anterior', 'detail.nextshot': 'Imatge següent', 'detail.shot': 'Imatge {n} de {total}',
    'detail.tabs': 'Detalls del projecte', 'detail.description': 'Descripció', 'detail.process': 'Procés', 'detail.results': 'Resultats', 'detail.goals': 'Objectius',
    'detail.sheet': 'Fitxa tècnica', 'detail.nav': 'Més projectes', 'detail.back': 'Torna a la pizza', 'detail.prev': 'Anterior', 'detail.next': 'Següent',

    'c.title': 'Contacte', 'c.lead': 'Explica’m què necessites. Els camps amb * són obligatoris.', 'c.close': 'Tanca contacte',
    'c.name': 'Nom', 'c.email': 'Correu', 'c.phone': 'Telèfon', 'c.optional': '(opcional)', 'c.subject': 'Assumpte', 'c.message': 'Missatge', 'c.required': 'obligatori',
    'c.phname': 'El teu nom i cognoms', 'c.phmessage': 'Mínim 20 caràcters',
    'c.s0': 'Tria un assumpte…', 'c.s1': 'Proposta de projecte', 'c.s2': 'Treball en equip', 'c.s3': 'Pràctiques en empresa', 'c.s4': 'Dubte o consulta',
    'c.privacy': 'Accepto que es facin servir aquestes dades per respondre el meu missatge.',
    'c.send': 'Envia el missatge', 'c.progress': '{n} / {total} camps obligatoris', 'c.note': 'Formulari de demostració: no s’envia cap dada.',
    'e.ok': 'Correcte',
    'e.name.valueMissing': 'Escriu el teu nom.', 'e.name.tooShort': 'Mínim 2 lletres.', 'e.name.patternMismatch': 'Comença per una lletra; sense números.',
    'e.email.valueMissing': 'Escriu el teu correu.', 'e.email.typeMismatch': 'Falta la @ o el domini.', 'e.email.patternMismatch': 'Fes servir nom@domini.com, amb punt.',
    'e.phone.patternMismatch': 'De 9 a 12 dígits; el + és opcional.',
    'e.subject.valueMissing': 'Tria un assumpte.',
    'e.message.valueMissing': 'Escriu el teu missatge.', 'e.message.tooShort': 'Mínim 20 caràcters (en portes {n}).', 'e.message.customError': 'Mínim 20 caràcters (en portes {n}).',
    'e.privacy.valueMissing': 'Has d’acceptar per poder enviar.',
    'c.sent': 'Gràcies, {name}! El formulari és correcte (demostració: no s’ha enviat res).'
  }
};

const LANGS = Object.keys(STRINGS);
let lang = 'en';
try { const saved = localStorage.getItem('lang'); if (LANGS.includes(saved)) lang = saved; } catch (_) { /* almacenamiento bloqueado: se queda en inglés */ }

/* Texto de la interfaz; {n}, {name}… se sustituyen por los valores recibidos */
function t(key, vars){
  let s = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
/* Texto de data.js: cadena única u objeto por idioma */
const tx = v => (v && typeof v === 'object' ? v[lang] ?? v.en : v);

/* Traduce todo lo marcado en el HTML */
function translatePage(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach(n => {
    n.dataset.i18nAttr.split(';').forEach(pair => { const [attr, key] = pair.split(':'); n.setAttribute(attr, t(key)); });
  });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.lang === lang));
}

/* Cambia el idioma, lo guarda y avisa al resto de scripts (evento «langchange») */
function setLang(code){
  if (!LANGS.includes(code) || code === lang) return;
  lang = code;
  try { localStorage.setItem('lang', code); } catch (_) { /* sin almacenamiento: dura lo que dure la página */ }
  translatePage();
  document.dispatchEvent(new CustomEvent('langchange'));
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.lang)));
translatePage();
