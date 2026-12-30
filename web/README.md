# Portfolio «Pizza Holográfica»

Un portfolio personal en el que cada porción de una pizza holográfica es un área de trabajo. Son cuatro páginas hechas con HTML, CSS y JavaScript, sin librerías y **sin scroll**.

![Inicio con la porción 4 levantada de la pizza y su contenido al lado](img/projects/p1-slice.webp)

- **Web publicada:** <https://itb2627-ponzigabriel.github.io/ta05-g3-PonziGabriel-AdamBouaichi-3/web/>
- **Repositorio:** <https://github.com/ITB2627-PonziGabriel/ta05-g3-PonziGabriel-AdamBouaichi-3>
- **Práctica:** TA05 Web · módulo 0373 Llenguatge de Marques · CFGS ASIX · Institut Tecnològic de Barcelona · curso 26/27
- **Equipo (grupo 3):** Gabriel Ponzi y Adam Bouaichi. Cada miembro publica la misma web con sus propios datos.

**Contenido:** [Cómo ejecutarlo](#cómo-ejecutarlo) · [Estructura](#estructura) · [Las 3 funcionalidades](#las-3-funcionalidades-en-javascript) · [HTML y árbol de etiquetas](#html-y-árbol-de-etiquetas) · [Diseño sin scroll](#diseño-sin-scroll) · [Accesibilidad](#accesibilidad) · [Proyectos](#proyectos) · [Cambiar los datos](#cambiar-los-datos-de-cada-miembro) · [Publicar](#publicar-en-github-pages) · [Reparto](#reparto-de-tareas) · [Pruebas](#pruebas) · [Créditos](#créditos-e-imágenes) · [Limitaciones](#limitaciones-conocidas)

## Cómo ejecutarlo

No hay que instalar ni compilar nada.

- **Con doble clic:** abre `web/index.html` en el navegador. Funciona sin conexión.
- **Con Live Server:** abre la carpeta del proyecto en VS Code, haz clic derecho en `web/index.html` y elige *Open with Live Server*.

## Estructura

```text
ta05-g3-PonziGabriel-BouaichiAdam-3/
├── index.html                redirige a web/, para poder usar la dirección corta
├── README.md                 enlaza a este archivo
├── web/
│   ├── index.html            inicio: pizza, información general y 2 destacados
│   ├── projectes.html        todos los proyectos, con buscador y filtros
│   ├── projecte1.html        detalle del primer destacado
│   ├── projecte2.html        detalle del segundo destacado
│   ├── README.md
│   ├── css/style.css         la única hoja de estilos (la fuente está en css/fonts/)
│   ├── img/                  escena de la pizza, icono y capturas de los proyectos
│   └── js/
│       ├── data.js           datos de cada miembro: el único archivo que cambia
│       ├── i18n.js           textos de la interfaz en inglés, castellano y catalán
│       ├── ui.js             piezas comunes: pestañas, diálogos, cabecera y pie
│       ├── pizza.js          FUNCIONALIDAD 1
│       ├── contact.js        FUNCIONALIDAD 2
│       ├── projects.js       FUNCIONALIDAD 3
│       └── detail.js         páginas de detalle: carrusel, pestañas y tabla
└── docs/
    ├── esbos.svg             boceto de las páginas, en escritorio y móvil
    ├── arbre-etiquetes.svg   árbol de etiquetas (también en .md)
    ├── guion.md              guion de la presentación, en tres idiomas
    ├── informe-pruebas.md    requisitos, pruebas y resultados
    └── ref/                  imágenes originales; la web no las carga
```

## Las 3 funcionalidades en JavaScript

| Funcionalidad | Archivo | Funciones principales | Cómo probarla |
|---|---|---|---|
| **1 · Pizza interactiva** | [`js/pizza.js`](js/pizza.js) | `select()`, `buildStack()`, `frames()`, `restore()` | Clic en una porción o en el vaso. Teclas `1` a `7`, `0`, flechas y `Esc` |
| **2 · Validación del formulario** | [`js/contact.js`](js/contact.js) | `errorText()`, `paint()`, `updateProgress()`, `openContact()` | Escribe `javi@guapo` en el correo y después `javi@guapo.es` |
| **3 · Filtro y buscador** | [`js/projects.js`](js/projects.js) | `matches()`, `fitPage()`, `render()`, `readURL()`, `writeURL()` | Elige el filtro `05`, busca `ansible` y recarga la página |

**1 · Pizza interactiva.** Encima de la imagen hay ocho polígonos SVG invisibles: siete porciones y el vaso. Al elegir una porción, `buildStack()` recorta la imagen en varias copias de `canvas` y las apila en el eje Z, y así la porción tiene grosor de verdad. `frames()` calcula el vuelo, en la mesa queda el hueco y el panel cambia de contenido. La dirección también cambia (`index.html#servers`), de modo que se puede enlazar una porción concreta.

**2 · Validación del formulario.** Las reglas están en el HTML, con `required`, `minlength` y `pattern`. JavaScript pregunta al navegador si el campo es válido, muestra el aviso mientras se escribe y cuenta los campos obligatorios correctos.

| Campo | Expresión regular | Qué exige |
|---|---|---|
| Nombre | `[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’· \-]{1,59}` | Empieza por letra y no lleva números |
| Correo | `[A-Za-z0-9._%+\-]+@([A-Za-z0-9\-]+\.)+[A-Za-z]{2,}` | Una `@` y un dominio con punto |
| Teléfono (opcional) | `(\+[0-9]{1,3} ?)?([0-9] ?){8,11}[0-9]` | De 9 a 12 cifras, con prefijo si se quiere |

**3 · Filtro y buscador.** Se puede filtrar por porción y buscar por texto a la vez, sin tener en cuenta mayúsculas ni acentos. Un contador dice cuántos proyectos quedan. El estado se guarda en la dirección (`?cat=automation&q=ansible`), así que se mantiene al recargar o compartir. Si no caben todas las tarjetas, `fitPage()` las reparte en páginas.

## HTML y árbol de etiquetas

Todas las páginas tienen la misma cabecera (`header` con logo y `nav`), un solo `h1` y el mismo pie (`footer` con copyright y enlaces). El `main` del inicio se divide así:

```text
main
├── section   la escena
│   ├── header   h1 con el nombre y una indicación
│   ├── div      capas de la pizza: imagen, huecos, porción 3D y zonas clicables
│   └── nav      botones 00 a 07
├── section   el panel de información
│   ├── article  información general
│   │   ├── article  proyecto destacado 1, con enlace a projecte1.html
│   │   └── article  proyecto destacado 2, con enlace a projecte2.html
│   └── article  la porción elegida, con sus pestañas
└── aside     el perfil: h2, párrafo y lista de datos (dl)
```

El árbol completo, con todas las etiquetas y el motivo de cada una, está en [`docs/arbre-etiquetes.svg`](../docs/arbre-etiquetes.svg) y en [`docs/arbre-etiquetes.md`](../docs/arbre-etiquetes.md). El boceto está en [`docs/esbos.svg`](../docs/esbos.svg).

Solo hay `div` donde ninguna etiqueta semántica encaja: las capas de la escena 3D, las rejillas que colocan tarjetas y campos, y los grupos de pestañas, que llevan su `role`.

## Diseño sin scroll

Cabecera, contenido y pie suman siempre el alto de la ventana.

- **La página es una rejilla** de tres filas, `auto 1fr auto`, con `min-height: 100dvh`. No hay ningún `overflow: hidden` que esconda contenido.
- **La pizza se mide por el alto libre.** Su ancho es ese alto × 4/3, así que la imagen, los polígonos y la porción 3D siempre coinciden. Las bandas de los lados se rellenan con la misma imagen desenfocada.
- **Lo que es largo no va debajo.** Va en pestañas, en un carrusel, en páginas o en un `dialog`.
- **Las pestañas no cambian de tamaño.** Todas ocupan la misma celda, que mide lo que la más alta.

| Pantalla | Alto del inicio antes | Alto del inicio ahora |
|---|---:|---:|
| 1920×1080 | 3875 px | 1080 px |
| 1366×768 | 3459 px | 768 px |
| 1280×720 | 3385 px | 720 px |
| 768×1024 | 3758 px | 1024 px |
| 390×844 | 4483 px | 844 px |
| 844×390 | 3743 px | 390 px |

Para comprobarlo en cualquier página, abre la consola (`F12`) y escribe:

```js
document.documentElement.scrollHeight <= innerHeight   // true: no hay scroll
```

**La excepción.** Hay ventanas más pequeñas que un móvil: menos de 360 px de ancho, menos de 340 px de alto o menos de 680×560 px. En ellas, y en un móvil con la letra muy ampliada, el contenido no cabe sin recortarlo. Entonces aparece el scroll vertical normal de la página, nunca el horizontal. Es a propósito: quien necesita letra grande tiene que poder leerlo todo.

**Scroll interno.** Solo existe uno posible: `dialog.modal` lleva `overflow: auto` para esa misma excepción. En los seis tamaños de la tabla no llega a aparecer.

### Otras decisiones

- **Aspecto:** neón sobre negro. El cian marca los enlaces y el naranja, los avisos y lo que está activo. La fuente es Rajdhani.
- **Botones:** los enlaces a cada proyecto parecen botones, y al pasar por encima se rellenan y se elevan. Una franja invisible debajo evita que parpadeen en el borde.
- **Imágenes ligeras:** la escena está en WebP, con una copia en PNG para navegadores antiguos. El móvil recibe una versión de 1000 px que pesa casi la mitad.
- **Carga sin saltos:** el HTML ya trae los textos en inglés, y la fuente de reserva ocupa lo mismo que Rajdhani. Cuando llegan la fuente y JavaScript, el contenido apenas se mueve: el CLS más alto medido es 0,07, y por debajo de 0,1 se considera bueno.
- **Adaptación:** en vertical, la escena va arriba y el contenido debajo. En móvil horizontal, la escena va a la izquierda. Los cortes se miden en `em`, así que también responden a quien agranda la letra.

## Accesibilidad

El objetivo es WCAG 2.2 nivel AA.

- Todo se puede usar con teclado, con el foco siempre visible y un enlace para saltar al contenido.
- Los atajos `0` a `7` y las flechas se pueden desactivar con el botón del teclado que está junto a los números.
- Los errores del formulario están asociados a su campo con `aria-describedby` y `aria-invalid`.
- Al abrir un diálogo, el foco entra en él; al cerrarlo con `Esc`, vuelve al botón que lo abrió.
- Los cambios de contenido se anuncian a los lectores de pantalla.
- Se respeta la opción de reducir el movimiento y el alto contraste del sistema.
- Al cambiar de idioma, cambia también el atributo `lang` de la página.
- Con el zoom hasta el 400 % o la letra hasta el 200 %, no hay scroll horizontal ni se pierde contenido.

## Proyectos

Son **proyectos académicos / de laboratorio**. No hay clientes ni empresas. El primero es esta web y su resultado está medido. En los demás, la web muestra un **objetivo** que hay que comprobar, no un resultado conseguido.

| N.º | Proyecto | Porción | Tipo |
|---|---|---|---|
| 1 | Pizza holográfica (destacado) | Desarrollo web | Académico, medido |
| 2 | Panel IoT en tiempo real (destacado) | Hardware e IoT | Laboratorio, con objetivo |
| 3 | Laboratorio de VLAN | Redes y virtualización | Laboratorio, con objetivo |
| 4 | Servidor web con HTTPS | Servidores y seguridad | Laboratorio, con objetivo |
| 5 | Servidores con Ansible | Automatización y scripts | Laboratorio, con objetivo |
| 6 | Prometheus y Grafana | Monitorización y datos | Laboratorio, con objetivo |
| 7 | Copias de seguridad 3-2-1 | Automatización y scripts | Laboratorio, con objetivo |
| 8 | Wiki de apuntes | Sobre mí | Laboratorio, con objetivo |

## Cambiar los datos de cada miembro

El diseño y el código son comunes. Cada miembro edita solo [`js/data.js`](js/data.js):

| Constante | Qué contiene |
|---|---|
| `PROFILE` | Nombre, presentación y ficha personal |
| `SOCIAL` | Enlaces del pie. Los que tienen `url: ''` no se muestran |
| `CATEGORIES` | Las 7 porciones: nombre, icono, color, texto y tecnologías |
| `PROJECTS` | Todos los proyectos. Los dos primeros son los destacados |

Un texto puede ser una frase (`'Git'`) o tener una versión por idioma (`{ en: '…', es: '…', ca: '…' }`). Si falta un idioma, se usa el inglés.

Cuando un proyecto de laboratorio esté comprobado, pon su medida real en `result` y cambia `measured` a `true`. La web dejará de decir «Objetivo medible» y dirá «Resultado medido».

## Publicar en GitHub Pages

1. Sube los cambios a la rama `main` con `git push`.
2. En GitHub, entra en **Settings → Pages**.
3. En *Source*, elige **Deploy from a branch**. En *Branch*, elige **main** y **/ (root)**, y pulsa **Save**.
4. Espera uno o dos minutos y abre `https://USUARIO.github.io/REPOSITORIO/web/`.

Todas las rutas son relativas, así que la web funciona dentro de `/REPOSITORIO/` sin cambiar nada. El archivo `.nojekyll` hace que GitHub publique los archivos tal como están.

## Reparto de tareas

| Gabriel Ponzi | Adam Bouaichi |
|---|---|
| Inicio y pizza 3D (funcionalidad 1) | Formulario de contacto (funcionalidad 2) |
| Rejilla sin scroll y adaptación a cada pantalla | Listado, filtro y buscador (funcionalidad 3) |
| Accesibilidad y pruebas | Páginas de detalle y traducciones |

Entre los dos: el boceto, el árbol de etiquetas, los contenidos, la documentación y la presentación.

## Pruebas

| Prueba | Resultado |
|---|---|
| Scroll en los 6 tamaños de la tabla y 3 idiomas (Chrome) | 936 estados medidos, 0 con scroll |
| Scroll en 786 tamaños de ventana, de móvil a 2560 px, y 3 idiomas | 30 654 medidas, 0 con scroll |
| Scroll en Firefox (16 tamaños) y en WebKit (17 tamaños) | 2878 estados medidos, 0 con scroll |
| Zoom del 125 al 400 % y letra al 150 y al 200 % | 308 estados, 0 con scroll horizontal o contenido perdido |
| Enlaces, teclado, foco, formulario, filtros e idioma | 198 comprobaciones, 0 fallos |
| Validador HTML del W3C | 0 errores y 0 avisos en las 4 páginas |
| Accesibilidad con axe (WCAG 2.2 AA) | 0 infracciones |
| Lighthouse: accesibilidad, buenas prácticas y SEO | 100 / 100 / 100 en las 4 páginas |

El detalle, y la relación entre cada requisito y su prueba, están en [`docs/informe-pruebas.md`](../docs/informe-pruebas.md).

## Créditos e imágenes

- **Imagen de la pizza y del vaso** (`img/pizza-completa`, y `backdrop.webp`, que sale de ella): **generada con IA**, con ChatGPT. También `docs/ref/pizza-seleccionada.png`, que sirvió de referencia. Los originales de `docs/ref/` conservan la firma digital que lo indica.
- **Capturas del proyecto 1:** son de esta misma web.
- **Imágenes del proyecto 2:** una maqueta y dos esquemas dibujados en SVG. Los datos de la maqueta son de ejemplo.
- **Iconos y logo:** SVG propios.
- **Fuente:** [Rajdhani](https://fonts.google.com/specimen/Rajdhani), de Indian Type Foundry, con licencia SIL Open Font License 1.1 ([`css/fonts/OFL.txt`](css/fonts/OFL.txt)). Los archivos solo llevan los caracteres latinos, para que pesen menos.
- **Ayuda de IA:** el rediseño, parte del código, las pruebas y la documentación se hicieron con la ayuda de Claude (Anthropic).

## Limitaciones conocidas

- El formulario es una demostración: comprueba los datos, pero no los envía. Para enviarlos hace falta un servidor.
- Sin JavaScript se ven la pizza y los textos en inglés, con un aviso en el pie. Para elegir porciones, ver el listado o abrir el contacto hace falta activarlo.
- En móvil y en ventanas pequeñas no se muestra el bloque «Perfil». Los mismos datos están en la porción 7.
- No se ha probado en Safari sobre un Mac o un iPhone. Sí en WebKit, su motor, pero en una versión para Windows que no dibuja en 3D.
- La imagen que se muestra al compartir el enlace (`og:image`) usa una ruta relativa, y algunas redes sociales piden la dirección completa.
- El validador de CSS usado no reconoce las *container queries* y las marca como error, aunque los navegadores actuales las admiten.
