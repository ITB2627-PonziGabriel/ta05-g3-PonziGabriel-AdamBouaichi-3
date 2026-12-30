# Prompts TA05 · Portfolio «Pizza Holográfica»

## Cómo usarlos
1. **Prompt A (auditoría)**: solo analiza y no toca código. Úsalo si quieres revisar el diagnóstico antes de cambiar nada. Sirve con cualquier modelo.
2. **Prompt B (rediseño completo)**: hace su propia auditoría y luego implementa todo. Está afinado para **Claude Opus 5.6** (`claude-opus-5-6`).
3. Adjunta siempre: el PDF del enunciado, `pizza-portfolio.zip` y, si los tienes, el boceto y las capturas actuales.
4. Antes de pegar, rellena los datos entre `[[corchetes]]`.

Datos a rellenar:
- `Gabriel Ponzi` y `Adam Bouaichi `: los dos miembros del equipo.
- `Grupo 3`: grupo de clase.
- `ta05-g3-PonziGabriel-BouaichiAdam-3`: nombre del proyecto según la nomenclatura del enunciado.
- `english`: castellano, catalán o inglés. Por defecto, castellano.

---

## PROMPT A · Auditoría crítica (cualquier modelo)

```text
Actúa como un revisor técnico y docente muy exigente (HTML5, CSS3, JavaScript, accesibilidad y UX) que corrige la práctica TA05 del CFGS ASIX del Institut Tecnològic de Barcelona (curso 26/27, módulo 0373 Llenguatge de Marques). Tu trabajo es SOLO analizar y proponer. No generes ni modifiques código final.

MATERIAL ADJUNTO
- Enunciado: PDF «TA05 Web: HTML, CSS».
- Proyecto actual: pizza-portfolio.zip (index.html, projectes.html, projecte1.html, projecte2.html, styles.css, script.js, pizza-completa.png, pizza-seleccionada.png).
- Instrucción oral del profesor, que NO está en el PDF: evitar el scroll. Trátala como requisito X1.
- Idea que hay que conservar: portfolio con una pizza holográfica de 7 porciones (cada porción es una categoría), porciones 3D extruidas por capas, hueco con textura de mesa, zonas clicables SVG medidas sobre la imagen, vaso holográfico que lleva a contacto, dock de navegación, estética cyberpunk neón.

REQUISITOS DEL ENUNCIADO (evalúa cada uno por su ID)
Entrega
- E1 Proyecto y zip con la nomenclatura [[taXX-gXX-cognomNom-cognomNom-grupDeClasse]].
- E2 Web publicada en URL pública (GitHub Pages). Cada miembro la publica por separado, con el mismo diseño y funcionalidades pero con sus propios datos.
- E3 Carpeta ordenada: web/ con css/, img/, js/, index.html y README.md.
- E4 Enlace al repositorio git y README coherente con el proyecto.
- E5 Dibujo o esbozo inicial de la página.
- E6 Árbol de etiquetas HTML con el <main> de la página principal como raíz.
- E7 Presentación de 4 minutos por equipo, en castellano, catalán e inglés de forma rotativa, con turno de preguntas. Todo el equipo debe conocer el tema.
Contenido
- C1 Página principal con información general y 2 proyectos destacados.
- C2 Cada destacado enlaza a una página de detalle con descripción.
- C3 Una cuarta página con el listado de todos los proyectos; los dos primeros enlazan a su detalle.
- C4 Formulario de contacto con control de datos (pattern).
- C5 Tres funcionalidades en JavaScript, identificables y explicables.
- C6 Aportación personal o innovación.
HTML
- H1 <head> con META. H2 <header> con logo y menú de navegación. H3 <main> con <section>, <article> y <aside>. H4 <footer> con copyright o redes sociales.
- H5 Las demás páginas llevan la misma cabecera y el mismo pie.
- H6 Etiquetas semánticas en todas las páginas y estructura coherente.
CSS
- S1 Fichero externo style.css. S2 Estilos para títulos, párrafos, botones y formularios. S3 Colores, tipografías, márgenes, paddings y posicionamiento.
- S4 Los enlaces parecen botones y cambian de aspecto en :hover; son los que llevan a la página de detalle.
- S5 Diseño responsivo para ordenador y móvil.
Extra
- X1 Evitar el scroll en todo el proyecto.
Calificación: 70 % resultados de aprendizaje (RA1-RA3 sobre marcas, presentación web y scripts de cliente) y 30 % capacidades transversales (autonomía, innovación, organización del trabajo, responsabilidad, trabajo en equipo).

QUÉ DEBES HACER
1. Lee el PDF y el proyecto completos. Abre cada archivo. Si puedes ejecutar código, abre las páginas en un navegador sin cabeza y mide; no supongas.
2. Responde con estas secciones, en este orden:
   a) Resumen ejecutivo: nota estimada sobre 10 con la rúbrica, y los 3 mayores riesgos.
   b) Matriz de cumplimiento: ID | requisito | estado (Cumple / Parcial / Falta / No verificable) | evidencia (archivo:línea o medición) | qué cambiar | esfuerzo (S/M/L).
   c) Auditoría de scroll (X1): para index, projectes, projecte1 y projecte2, y para cada estado de la home (sin selección, con una porción, modal o formulario de contacto), mide document.documentElement.scrollHeight frente a innerHeight en 1920×1080, 1366×768, 1280×720, 768×1024, 390×844 y 844×390. Indica qué elementos desbordan. Analiza el conflicto entre la escena 4:3 y la altura de la ventana. Propón patrones sin scroll (pestañas, carrusel, paginación, <dialog>, panel lateral, densidad adaptable) y di cuándo hay que ceder por accesibilidad (zoom 200 %, pantallas muy bajas).
   d) Calidad técnica: semántica, accesibilidad WCAG 2.2 AA, rendimiento (peso de imágenes), validez W3C, meta/SEO, compatibilidad al abrir con file:// y en GitHub Pages bajo subruta, y claridad de las 3 funcionalidades JS.
   e) Capacidades transversales (30 %): qué evidencias faltan (historial de git, README, organización, reparto de tareas, innovación).
   f) Mejoras para llegar al 10, ordenadas por impacto/esfuerzo, conservando la identidad del proyecto. Si faltan proyectos reales, propón 6-8 proyectos académicos creíbles para un técnico ASIX (título, resumen, stack, resultado medible, qué material se puede mostrar) y señala los 2 destacados.
   g) Backlog por fases con riesgos y una lista de comprobación final de entrega.
REGLAS
- Cita evidencia concreta. Si no puedes verificar algo, dilo.
- Distingue lo que dice el PDF de lo que supones.
- Sé crítico, no complaciente: prefiero un 6 realista con plan a un 9 inflado.
- No inventes datos personales, titulaciones ni empleadores.
```

---

## PROMPT B · Auditoría + rediseño + implementación (Claude Opus 5.6)

```text
<rol>
Eres un ingeniero frontend senior y un corrector exigente de prácticas de DAW/ASIX. Vas a llevar mi proyecto de «notable» a «10» según el enunciado adjunto, sin perder su identidad visual. Trabaja con autonomía: haz tú el trabajo y pregunta solo si hay un bloqueo real (máximo 3 preguntas, todas a la vez, en tu primer mensaje).
</rol>

<contexto>
- Práctica TA05 del CFGS ASIX (ITB, curso 26/27, módulo 0373 Llenguatge de Marques). Equipo de 2: Gabriel Ponzi y Adam Bouaichi , grupo 3. Cada miembro publica su propio portfolio con el mismo diseño y funcionalidades, pero con sus propios datos.
- Nomenclatura del proyecto y del zip: ta05-g3-PonziGabriel-BouaichiAdam-3.
- Idioma del sitio: ingles.
- Calificación: 70 % resultados de aprendizaje (HTML semántico, CSS, JavaScript de cliente) y 30 % capacidades transversales (autonomía, innovación, organización, responsabilidad, trabajo en equipo).
- El profesor pidió oralmente (no está en el PDF) EVITAR EL SCROLL en todo el proyecto. Es requisito X1 y es el más importante.
</contexto>

<materiales>
- PDF del enunciado (adjunto). Léelo entero y abre las páginas con imágenes.
- pizza-portfolio.zip: index.html, projectes.html, projecte1.html, projecte2.html, styles.css, script.js, pizza-completa.png (1448×1086), pizza-seleccionada.png (solo referencia visual, no se carga en ejecución).
- Estado actual que ya conozco (verifícalo, no te fíes ciegamente):
  · Estructura plana, sin css/, img/ ni js/; la hoja se llama styles.css y el enunciado pide style.css.
  · La home hace scroll largo (escena 4:3 al 100 % del ancho, luego detalle dinámico, luego contacto, luego pie; unos 3900 px a 1920 de ancho).
  · Las páginas de detalle y el listado son plantillas con texto de relleno; el listado solo tiene 2 tarjetas.
  · No hay README, repositorio git, boceto ni árbol de etiquetas.
  · script.js contiene: datos del portfolio, geometría exacta de las 7 porciones (GEOM) y del vaso (GLASS), porción 3D por capas de canvas, hueco con parche de mesa, detalle dinámico, formulario con validación en tiempo real, atajos de teclado y enlaces con hash.
</materiales>

<objetivo>
Entregar un proyecto 100 % conforme al enunciado y sin scroll, mejorado hasta el nivel de un 10, listo para publicar en GitHub Pages y para presentar en 4 minutos.
</objetivo>

<requisitos_obligatorios>
Entrega
- E1 Carpeta y zip con la nomenclatura indicada.
- E2 Funciona publicado en GitHub Pages, bajo subruta (/repositorio/), con rutas relativas.
- E3 Estructura exacta: web/ { css/style.css, img/, js/, index.html, projectes.html, projecte1.html, projecte2.html, README.md } y docs/ para el boceto, el árbol de etiquetas y el guion.
- E4 README.md coherente con el proyecto (ver <readme>).
- E5 Boceto inicial de las páginas (SVG o PNG) en docs/.
- E6 Árbol de etiquetas HTML con <main> de la home como raíz, en docs/ (SVG o Markdown con árbol) y descrito en el README.
- E7 Guion de la presentación de 4 minutos (docs/guion.md), con reparto entre los dos miembros y una versión en castellano, catalán e inglés.
Contenido
- C1 Home con información general y 2 proyectos destacados.
- C2 Cada destacado enlaza a su página de detalle (projecte1.html, projecte2.html) con descripción.
- C3 projectes.html lista TODOS los proyectos; los dos primeros enlazan a su detalle. Ningún otro enlace puede ser un callejón sin salida.
- C4 Formulario de contacto con required y pattern estricto (email con @ y dominio con punto, teléfono, nombre) más feedback en tiempo real.
- C5 Exactamente 3 funcionalidades JS «de escaparate», nombradas y explicables en la presentación: F1 pizza interactiva (selección, vuelo 3D, hueco); F2 validación del formulario con expresiones regulares; F3 filtro y buscador de proyectos con contador y estado en la URL. Pueden existir otras, pero estas 3 deben ser claras en el código (comentarios con «FUNCIONALIDAD 1/2/3») y en el README.
- C6 Innovación propia (ver <mejoras_para_el_10>).
HTML
- H1 <head> con charset, viewport, title, description, author, theme-color y Open Graph.
- H2 <header> con logo y <nav> idénticos en todas las páginas.
- H3 La home usa <main> con <section>, <article> y <aside>.
- H4 <footer> con copyright y enlaces a redes, idéntico en todas las páginas.
- H5/H6 Etiquetas semánticas en todas las páginas, un solo <h1> por página, jerarquía de títulos correcta, sin <div> donde exista etiqueta semántica.
CSS
- S1 css/style.css externo y único.
- S2 Estilos para títulos, párrafos, botones, formularios, tablas y listas.
- S3 Variables CSS, tipografía, márgenes, paddings y posicionamiento.
- S4 Los enlaces a detalle parecen botones y cambian de aspecto en :hover y :focus-visible.
- S5 Responsive de verdad (móvil vertical y horizontal, tablet, escritorio y pantalla ancha).
</requisitos_obligatorios>

<regla_sin_scroll>
- Ninguna página puede tener scroll de documento en 1920×1080, 1366×768, 1280×720, 768×1024, 390×844 y 844×390. Verifícalo con un navegador sin cabeza: document.documentElement.scrollHeight <= window.innerHeight, en cada página y en cada estado (home sin selección, con cada una de las 7 porciones, con el contacto abierto, projectes con y sin filtro, projecte1, projecte2).
- Estructura: header compacto + zona central flexible (100dvh menos cabecera y pie) + pie de una línea. Usa dvh, clamp(), container queries y grid/flex. Nada de alturas fijas en px.
- El contenido extenso NO va debajo: va en pestañas, carrusel, paginación, acordeón, panel lateral o <dialog>. El contacto pasa a ser un <dialog> accesible que abre el vaso (y el enlace «Contacto» del menú), con foco atrapado y Esc para cerrar.
- Escena 4:3: dimensiónala por el alto disponible (ancho = alto × 4/3), centrada, y rellena las bandas laterales con una extensión desenfocada y oscurecida de la propia imagen para que no haya barras negras. Todo lo interno sigue en porcentajes de la escena, así los polígonos SVG y la porción 3D coinciden. En móvil vertical, la escena se limita por el ancho y el resto del alto lo ocupa el panel de contenido, con la misma regla de no scroll.
- Excepción documentada: por debajo de una altura mínima razonable (por ejemplo 480 px) o con zoom de texto del 200 %, cede a scroll natural para no romper la accesibilidad. Documéntalo en el README. Cualquier otro scroll interno exige que lo justifiques una por una.
</regla_sin_scroll>

<conservar>
Estética cyberpunk neón; porciones 3D extruidas por capas con pose fija (corteza arriba a la derecha, sin seguir al cursor); hueco con parche de mesa metálica; polígonos GEOM y GLASS medidos sobre la imagen (no los toques salvo que cambie el encuadre de la imagen); vaso holográfico con brillo, tooltip y anillo; dock flotante; atajos de teclado (0-7, flechas, Esc); enlaces con hash; prefers-reduced-motion; abrir con file:// sin errores.
</conservar>

<mejoras_para_el_10>
Implementa todas las que quepan sin sacrificar la regla de no scroll ni la estabilidad, y di cuáles dejas fuera y por qué:
1. Datos separados: js/data.js con perfil, redes y catálogo de proyectos, para que cada miembro solo cambie ese archivo (mismo diseño, datos propios).
2. Selector de idioma ca/es/en con js/i18n.js y persistencia en localStorage. Encaja con las presentaciones rotativas.
3. projectes.html con filtros por categoría (las 7 porciones), buscador, contador de resultados y filtro reflejado en la URL (F3).
4. Páginas de detalle con galería o carrusel, ficha técnica en <aside>, navegación anterior/siguiente y botón «volver a la pizza».
5. Imágenes optimizadas (WebP con alternativa PNG, tamaños adecuados) y peso total razonable. pizza-seleccionada.png fuera del runtime (docs/ o img/ref/).
6. Accesibilidad WCAG 2.2 AA: foco visible, skip link, contraste, aria correcto, formularios con errores asociados, movimiento reducido.
7. HTML sin errores en el validador W3C y Lighthouse ≥ 95 en accesibilidad, buenas prácticas y SEO. Aporta la salida de las pruebas que puedas ejecutar.
8. Git: historial con commits convencionales por fase, .gitignore y rama main. GitHub Pages con instrucciones paso a paso.
</mejoras_para_el_10>

<proyectos_ficticios>
Si faltan proyectos reales, crea un catálogo de 6-8 proyectos académicos creíbles para un técnico ASIX que yo pudiera haber hecho (por ejemplo: laboratorio de virtualización con VLAN, monitorización con Prometheus y Grafana, automatización con Bash o Ansible, panel IoT ESP32 + MQTT, servidor web con HTTPS, este mismo portfolio). Cada uno: título, resumen de 2 líneas, categoría (una de las 7 porciones), stack, resultado medible y qué se puede mostrar. Los 2 primeros son los destacados. Etiquétalos en el README como «proyectos académicos / de laboratorio». No inventes datos personales, titulaciones, empleadores, clientes ni certificados: usa marcadores [[NOMBRE]] donde falten.
</proyectos_ficticios>

<restricciones_tecnicas>
- Solo HTML5, CSS3 y JavaScript sin librerías ni frameworks ni CDN. Scripts clásicos con defer: nada de módulos ES ni fetch() de archivos locales, porque deben funcionar al abrir index.html con file://.
- Evita canvas.toDataURL sobre imágenes locales (da error con file://); clona canvas.
- Hover sin parpadeo en el borde inferior de botones y tarjetas (la elevación no debe sacar el cursor del elemento).
- No rompas lo que ya funciona: cambios mínimos y justificados sobre el código existente; refactoriza solo con motivo.
</restricciones_tecnicas>

<readme>
README.md con: descripción y captura; enlaces a la web publicada y al repositorio; estructura de carpetas; cómo ejecutarlo (Live Server y file://); despliegue en GitHub Pages; las 3 funcionalidades JS con el archivo y la función de cada una; decisiones de diseño y de «sin scroll»; accesibilidad; reparto de tareas entre [[NOMBRE_1]] y [[NOMBRE_2]]; créditos y origen de las imágenes (indica si fueron generadas con IA); limitaciones conocidas.
</readme>

<proceso>
Fase 0 · Auditoría: lee todo, mide y presenta la matriz requisito → estado → evidencia → cambio, más la tabla de scroll por página, viewport y estado. Resume en pocas líneas y sigue sin esperar aprobación, salvo que haya un bloqueo real.
Fase 1 · Plan: estructura final, wireframes de cada página sin scroll en escritorio y móvil, y orden de trabajo. Guarda el boceto y el árbol de etiquetas en docs/.
Fase 2 · Implementación por fases pequeñas, probando cada una: estructura y estilos base, home sin scroll, <dialog> de contacto, projectes con filtro, páginas de detalle, i18n, optimización de imágenes, README y docs.
Fase 3 · Verificación con herramientas: matriz de scroll completa, recorrido de cada enlace (ningún 404 ni callejón sin salida), validación de formulario con casos válidos e inválidos, teclado, abrir con file://, simulación de subruta de GitHub Pages, validador HTML, Lighthouse si es posible. No declares nada «hecho» sin evidencia.
Fase 4 · Autorrevisión como profesor: puntúa cada requisito, estima la nota y corrige lo que baje de 9.
</proceso>

<formato_de_respuesta>
Durante el trabajo, mensajes breves por fase. Al final entrega: (1) el zip con la nomenclatura pedida y la carpeta web/ lista; (2) un informe corto con la tabla requisito → evidencia, resultados de las pruebas, lo que dejaste fuera y por qué, riesgos residuales y nota estimada; (3) los pasos exactos para publicar en GitHub Pages y para que [[NOMBRE_2]] cambie solo js/data.js; (4) los textos que debo revisar yo (datos personales y proyectos).
</formato_de_respuesta>
```
