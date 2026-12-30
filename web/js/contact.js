'use strict';
/* =====================================================================
   FUNCIONALIDAD 2 · Validación del formulario de contacto
   ---------------------------------------------------------------------
   · Las reglas están en el HTML: required, minlength y pattern
     (expresiones regulares). El navegador decide si un campo es válido.
   · Este archivo solo lee esa decisión (campo.validity), la pinta en
     tiempo real y cuenta los campos obligatorios correctos.
   · El formulario vive en un <dialog>: showModal() bloquea el resto de la
     página, Esc lo cierra y el foco vuelve al elemento que lo abrió.
   Funciones: errorText() · paint() · updateProgress() · openContact()
   ===================================================================== */
const contactDialog = $('contact');

(function contactForm(){
  const form = $('contactForm'), status = $('c-status'), bar = $('c-bar'), progress = $('c-progress'), count = $('c-count'), message = $('c-message');
  const FIELDS = [...form.querySelectorAll('input, select, textarea')];
  const REQUIRED = FIELDS.filter(f => f.required);
  const touched = new Set();                                   // campos por los que ya ha pasado el usuario
  let sentTo = null;

  /* Mensaje según el primer error que detecta el navegador */
  function errorText(f){
    const type = ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooShort', 'customError'].find(k => f.validity[k]);
    return type ? t('e.' + f.name + '.' + type, { n: f.value.trim().length }) : f.validationMessage;
  }

  /* minlength cuenta también los espacios: 20 espacios no son un mensaje */
  function checkMessage(){
    const len = message.value.trim().length;
    message.setCustomValidity(message.value !== '' && len < message.minLength ? t('e.message.tooShort', { n: len }) : '');
  }

  /* Pinta un campo: verde (correcto), rojo (error) o neutro */
  function paint(f, force){
    const wrap = f.closest('.field'), msg = wrap.querySelector('.msg');
    const empty = f.type === 'checkbox' ? !f.checked : f.value === '';
    wrap.classList.remove('ok', 'bad'); f.removeAttribute('aria-invalid'); msg.textContent = '';
    if (!force && !touched.has(f) && empty) return;            // vacío y sin tocar: neutro
    if (!f.validity.valid){
      wrap.classList.add('bad'); f.setAttribute('aria-invalid', 'true'); msg.textContent = errorText(f);
    } else if (!empty){
      wrap.classList.add('ok'); msg.textContent = '✓ ' + t('e.ok');
    }
  }

  function updateProgress(){
    const ok = REQUIRED.filter(f => f.validity.valid).length;
    bar.style.width = ok / REQUIRED.length * 100 + '%';
    progress.textContent = t('c.progress', { n: ok, total: REQUIRED.length });
    count.textContent = message.value.length + ' / ' + message.maxLength;
  }
  function refresh(){ checkMessage(); FIELDS.forEach(f => paint(f)); updateProgress(); status.textContent = sentTo ? '✓ ' + t('c.sent', { name: sentTo }) : ''; }

  FIELDS.forEach(f => {
    f.addEventListener('input', () => { sentTo = null; status.textContent = ''; checkMessage(); paint(f); updateProgress(); });
    f.addEventListener('blur', () => { if (contactDialog.open && f.value !== ''){ touched.add(f); paint(f); } });
  });

  /* Envío con errores: el navegador lanza «invalid» en cada campo incorrecto.
     Se oculta su burbuja, se muestran los mensajes en línea y se enfoca el primero. */
  let focused = false;
  $('c-send').addEventListener('click', () => { focused = false; });
  form.addEventListener('invalid', e => {
    e.preventDefault(); touched.add(e.target); paint(e.target, true);
    if (!focused){ focused = true; e.target.focus(); }
  }, true);

  /* Envío correcto: es una demostración, no hay servidor */
  form.addEventListener('submit', e => {
    e.preventDefault();
    sentTo = $('c-name').value.trim().split(/\s+/)[0];
    form.reset(); touched.clear(); refresh();
  });

  /* Cierre: botón, clic en el fondo o Esc (nativo) */
  $('c-close').addEventListener('click', () => contactDialog.close());
  contactDialog.addEventListener('click', e => { if (e.target === contactDialog) contactDialog.close(); });
  contactDialog.addEventListener('close', () => { sentTo = null; touched.clear(); refresh(); });

  document.addEventListener('langchange', refresh);
  refresh();
})();

trapFocus(contactDialog);

function openContact(){
  if (contactDialog.open) return;
  contactDialog.showModal();
  $('c-name').focus();
}
