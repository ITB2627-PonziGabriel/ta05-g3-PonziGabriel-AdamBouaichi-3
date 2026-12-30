# Informe de pruebas

Qué se ha comprobado en la web, cómo y con qué resultado. Pruebas hechas el 30 de diciembre de 2026 sobre la carpeta [`web/`](../web/).

## Resumen

| Prueba | Cómo se ha hecho | Resultado |
|---|---|---|
| Sin scroll, tamaños obligatorios | Chrome, 6 tamaños × 3 idiomas, 936 estados | 0 con scroll |
| Sin scroll, todo tipo de ventanas | Chrome, 786 tamaños de ventana × 13 pantallas × 3 idiomas, 30 654 medidas | 0 con scroll |
| Sin scroll al cambiar el tamaño de la ventana | Listado de proyectos, 166 cambios seguidos sin recargar | 0 con scroll |
| Sin scroll si la fuente no carga | Chrome con dos fuentes de reserva, 1872 estados | 0 con scroll |
| Sin scroll con JavaScript desactivado | Las 4 páginas en los 6 tamaños | 0 con scroll, y el aviso se ve siempre |
| Sin scroll en otros navegadores | Firefox, 16 tamaños y 1388 estados; WebKit, 17 tamaños y 1490 estados | 0 con scroll |
| Zoom del navegador | Del 125 al 400 % en pantallas de 1366 y 1920 px, 224 estados | 0 con scroll horizontal, 0 con contenido perdido |
| Letra ampliada | Al 150 y al 200 %, en los 6 tamaños, 84 estados | 0 con scroll horizontal, 0 con contenido perdido |
| Funcionamiento | 198 comprobaciones de enlaces, teclado, foco, formulario, filtros e idioma | 0 fallos |
| Pantalla táctil | 14 comprobaciones con toques | 0 fallos |
| Parpadeo al pasar el ratón | 15 botones y tarjetas, con el cursor en el borde inferior | 0 con parpadeo |
| Saltos al cargar (CLS) | Con una conexión lenta: primera visita, 40 medidas; segunda visita en castellano y catalán, 72 medidas | Máximo 0,07 la primera vez y 0 la segunda (es bueno por debajo de 0,1) |
| Accesibilidad | axe-core con las reglas de WCAG 2.2 AA, 22 estados | 0 infracciones |
| HTML y SVG | Validador del W3C | 0 errores, 0 avisos |
| Lighthouse | 4 páginas, en móvil y en escritorio | 100 en accesibilidad, buenas prácticas y SEO |

Las pruebas funcionales se han pasado dos veces: con la web en una subcarpeta, como en GitHub Pages, y abriendo los archivos con `file://`. Con `file://` también se ha abierto en Firefox y en WebKit, sin errores en la consola.

## Sin scroll

Alto de cada página en píxeles. Hay scroll cuando es mayor que el alto de la ventana.

| Página | 1920×1080 | 1366×768 | 1280×720 | 768×1024 | 390×844 | 844×390 |
|---|---:|---:|---:|---:|---:|---:|
| Inicio, antes | 3875 | 3459 | 3385 | 3758 | 4483 | 3743 |
| Listado, antes | 1291 | 1291 | 1281 | 1254 | 1833 | 1205 |
| Proyecto 1, antes | 1080 | 1061 | 1054 | 1666 | 2178 | 1667 |
| Proyecto 2, antes | 1080 | 1061 | 1054 | 1666 | 2100 | 1667 |
| **Las cuatro, ahora** | **1080** | **768** | **720** | **1024** | **844** | **390** |

Estados medidos en cada tamaño e idioma:

- **Inicio:** sin selección y con cada una de las 7 porciones, en sus 3 pestañas.
- **Contacto:** vacío, con errores, con datos mal escritos, con datos correctos y enviado.
- **Listado:** todas las páginas, los 7 filtros, una búsqueda, sin resultados y las 8 vistas rápidas.
- **Proyecto 1 y Proyecto 2:** las 3 pestañas, con distintas imágenes del carrusel.

En cada estado se comprueba también que no haya scroll horizontal, que ningún texto quede cortado y que los bloques no se pisen.

Los 786 tamaños cubren los anchos de 360 a 2560 px y los altos de 342 a 1366 px. Entre ellos están los móviles con las barras del navegador a la vista (375×553, 390×664, 844×342) y los portátiles con zoom de Windows (1280×585).

**Para repetirlo a mano:** abre una página, pulsa `F12`, elige el tamaño con `Ctrl+Mayús+M` y escribe esto en la consola:

```js
document.documentElement.scrollHeight <= innerHeight   // true: no hay scroll
```

**La excepción.** El scroll vertical normal aparece en ventanas más pequeñas que un móvil (menos de 360 px de ancho, menos de 340 px de alto o menos de 680×560 px) y en el móvil con la letra ampliada. Se ha comprobado que en esos casos no hay scroll horizontal ni se pierde contenido. En un ordenador, de 1280×720 en adelante, la letra al 200 % también cabe sin scroll.

## Requisitos del enunciado

| Requisito | Dónde se ve |
|---|---|
| Inicio con información general y 2 proyectos destacados | [`index.html`](../web/index.html), `article#general` |
| Cada destacado enlaza a su página de detalle | Botones «View project», a [`projecte1.html`](../web/projecte1.html) y [`projecte2.html`](../web/projecte2.html) |
| Página con todos los proyectos | [`projectes.html`](../web/projectes.html): 8 proyectos. Los dos primeros van a su detalle y el resto abre una vista rápida |
| `head` completo | Las 4 páginas: `charset`, `viewport`, `title`, `description`, `author`, `theme-color` y Open Graph |
| Cabecera con logo y `nav`, y pie con copyright y redes | Las 4 páginas, con el mismo código |
| `main` con `section`, `article` y `aside` | `index.html`; dibujado en [`arbre-etiquetes.svg`](arbre-etiquetes.svg) |
| Un solo `h1` y títulos en orden | Las 4 páginas |
| Un único CSS externo | [`css/style.css`](../web/css/style.css) |
| Estilos de títulos, párrafos, botones, formularios, tablas y listas | `style.css`, secciones 3 a 13. Hay tablas en la pestaña de resultados de cada detalle |
| Enlaces a detalle con aspecto de botón | Clase `.btn-neon`: cambia con `:hover` y con `:focus-visible` |
| Formulario con `required` y `pattern` | `index.html`, `form#contactForm` |
| 3 funcionalidades en JavaScript | [`pizza.js`](../web/js/pizza.js), [`contact.js`](../web/js/contact.js) y [`projects.js`](../web/js/projects.js) |
| Boceto, árbol de etiquetas y README | [`esbos.svg`](esbos.svg), [`arbre-etiquetes.md`](arbre-etiquetes.md) y [`README.md`](../web/README.md) |

## Formulario

Cada valor se ha escrito en el campo, letra a letra, y se ha mirado si el aviso era el correcto.

| Campo | Se acepta | Se rechaza |
|---|---|---|
| Nombre | `Ada`, `Núria O'Neill-Puig`, `Marcel·lí Pérez` | `A`, `4da`, `Ada3`, solo espacios |
| Correo | `javi@guapo.es`, `a.b+c@itb.cat`, `x@sub.domini.cat` | `javi`, `javi@guapo`, `javi@guapo.`, `javi@guapo..es`, `@guapo.es`, `ja vi@guapo.es`, `javi@guapo.e` |
| Teléfono | vacío, `600123456`, `+34 600 123 456`, `93 123 45 67` | `12345`, `abc`, `600-123-456` |
| Mensaje | 20 caracteres o más | `corto`, solo espacios |

Al enviar el formulario vacío salen 5 errores y el foco va al primero. Con todo correcto, el contador llega a 5 de 5 y sale el mensaje de confirmación.

## Enlaces y teclado

- Se han recorrido los 18 enlaces internos desde el inicio. Ninguno da error y ninguna página se queda sin salida.
- La web no pide nada a otros servidores: ni fuentes, ni librerías, ni imágenes.
- `1` a `7` abren cada porción, `0` abre el contacto, las flechas pasan de una a otra y `Esc` la devuelve. Al escribir en el formulario, los atajos no actúan.
- Dentro de un diálogo, `Tab` no sale de él. Al cerrarlo, el foco vuelve al botón que lo abrió.

## Validador del W3C

- **HTML:** 0 errores y 0 avisos en las 4 páginas. Antes había 4 errores.
- **CSS:** 7 mensajes, y ninguno es un error real. El validador aún no conoce las *container queries* (`container-type`, `@container` y la unidad `cqw`), que admiten todos los navegadores actuales.

## Lighthouse

Puntuación de rendimiento, accesibilidad, buenas prácticas y SEO:

| Página | Móvil | Escritorio |
|---|---|---|
| Inicio | 95 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Listado | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Proyecto 1 | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Proyecto 2 | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

El móvil es más lento porque Lighthouse simula una conexión 4G lenta y un procesador modesto. El rendimiento varía unos puntos de una medida a otra.

## Lo que no se ha probado

- **Safari en un Mac o un iPhone.** WebKit, su motor, se ha probado en una versión para Windows que no dibuja en 3D. Falta ver el vuelo de la porción en un dispositivo de Apple.
- **Un lector de pantalla real.** Se han comprobado los roles, los nombres y los avisos, pero no se ha escuchado con NVDA ni con VoiceOver.
- **La web publicada.** Se ha simulado la subcarpeta de GitHub Pages. Después de publicarla hay que abrirla una vez y comprobar los enlaces.
