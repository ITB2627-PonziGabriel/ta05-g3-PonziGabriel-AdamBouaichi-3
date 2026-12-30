# Guion de la presentación · 4 minutos

Portfolio «Pizza Holográfica» · TA05 · Grupo 3 · Gabriel Ponzi y Adam Bouaichi

El mismo guion está en [castellano](#castellano), [catalán](#català) e [inglés](#english). Los tiempos, el reparto y lo que se hace en pantalla son iguales en los tres.

## Antes de empezar

- Abrid la web publicada en una pestaña y `web/index.html` con doble clic en otra. Si falla Internet, seguid con la segunda.
- Ventana maximizada y zoom del navegador al 100 %.
- Poned la web en el idioma de la presentación (EN, ES o CA, arriba a la derecha).
- Tened abierto `web/js/data.js` en VS Code para el bloque 7.

## Reparto y tiempos

| N.º | Tiempo | Habla | En pantalla |
|---|---|---|---|
| 1 | 0:00 – 0:20 | Gabriel | Inicio, sin tocar nada |
| 2 | 0:20 – 1:05 | Gabriel | Clic en la porción 3 · tecla `5` · tecla `→` · tecla `Esc` |
| 3 | 1:05 – 1:40 | Adam | Clic en el vaso · escribir `ana@correo` · corregir a `ana@correo.cat` · `Esc` |
| 4 | 1:40 – 2:10 | Adam | Menú Proyectos · filtro `05` · buscar `ansible` · señalar la dirección |
| 5 | 2:10 – 2:40 | Adam | Menú Proyecto 1 · pestaña Resultados |
| 6 | 2:40 – 3:20 | Gabriel | Inicio · `F12` y `Ctrl+Mayús+M` para verlo como un móvil |
| 7 | 3:20 – 3:45 | Adam | Cambiar de idioma · enseñar `data.js` |
| 8 | 3:45 – 3:55 | Gabriel | Inicio |

Gabriel habla unos 2 minutos y Adam otros 2.

---

## Castellano

**1 · Gabriel.** Hola, somos Gabriel y Adam, del grupo 3. Este es nuestro portfolio: una pizza holográfica. Cada porción es un área de trabajo y el vaso abre el contacto. Teníamos una condición difícil: ninguna página puede tener scroll.

**2 · Gabriel.** La primera funcionalidad en JavaScript es la pizza. Hago clic en una porción: se levanta en 3D, deja un hueco en la mesa y el panel enseña su contenido. Encima de la imagen hay polígonos SVG invisibles que detectan el clic. El volumen es real: son veintiocho copias de la porción en canvas, una sobre otra en el eje Z. También funciona con el teclado: el 5 abre la quinta porción, las flechas pasan a la siguiente y Escape la devuelve. Y la dirección cambia, así que puedo compartir el enlace a una porción.

**3 · Adam.** La segunda funcionalidad es la validación del formulario. Toco el vaso y se abre un diálogo. Las reglas están en el HTML: campos obligatorios y patrones, que son expresiones regulares. Si escribo un correo sin punto, el aviso sale mientras escribo. Lo corrijo y se pone en verde. JavaScript no repite las reglas: pregunta al navegador si el campo es válido, enseña el mensaje y cuenta los campos obligatorios correctos.

**4 · Adam.** La tercera son los filtros del listado. Elijo Automatización y quedan dos proyectos. Busco «ansible» y queda uno: el contador se actualiza al momento. El filtro se guarda en la dirección, así que si recargo la página o la comparto, sigue igual. Y si no caben todas las tarjetas, se reparten en páginas en lugar de hacer scroll.

**5 · Adam.** Los dos primeros proyectos tienen su propia página. A la izquierda, un carrusel; a la derecha, pestañas y una ficha técnica. El HTML es semántico: section, figure, aside y una tabla de verdad para los resultados. Aquí se ve el cambio: el inicio medía casi cuatro mil píxeles de alto y ahora mide exactamente lo mismo que la ventana.

**6 · Gabriel.** ¿Cómo evitamos el scroll? La página es una rejilla: cabecera, contenido y pie, con la altura exacta de la ventana. La pizza no se calcula según el ancho, sino según el alto libre. Lo que es largo va en pestañas, páginas o diálogos. Si cambio a un móvil, la pizza sube y el contenido queda debajo, también sin scroll. Solo dejamos scroll natural en ventanas muy pequeñas o en un móvil con la letra muy grande, para que cualquiera pueda leerlo.

**7 · Adam.** El diseño es común, pero los datos de cada uno están en un solo archivo, data.js. Por eso la web de Gabriel y la mía comparten el código y solo cambian los datos. Está en inglés, castellano y catalán, y se puede usar entera con el teclado.

**8 · Gabriel.** En resumen: tres funcionalidades, cuatro páginas y nada de scroll. Gracias. ¿Alguna pregunta?

---

## Català

**1 · Gabriel.** Hola, som el Gabriel i l’Adam, del grup 3. Aquest és el nostre portfoli: una pizza hologràfica. Cada porció és una àrea de treball i el got obre el contacte. Teníem una condició difícil: cap pàgina pot tenir scroll.

**2 · Gabriel.** La primera funcionalitat en JavaScript és la pizza. Faig clic en una porció: s’aixeca en 3D, deixa un forat a la taula i el panell n’ensenya el contingut. Damunt de la imatge hi ha polígons SVG invisibles que detecten el clic. El volum és real: són vint-i-vuit còpies de la porció en canvas, una sobre l’altra a l’eix Z. També funciona amb el teclat: el 5 obre la cinquena porció, les fletxes passen a la següent i Escape la torna al seu lloc. I l’adreça canvia, així que puc compartir l’enllaç a una porció.

**3 · Adam.** La segona funcionalitat és la validació del formulari. Toco el got i s’obre un diàleg. Les regles són a l’HTML: camps obligatoris i patrons, que són expressions regulars. Si escric un correu sense punt, l’avís surt mentre escric. El corregeixo i es posa en verd. JavaScript no repeteix les regles: pregunta al navegador si el camp és vàlid, ensenya el missatge i compta els camps obligatoris correctes.

**4 · Adam.** La tercera són els filtres del llistat. Trio Automatització i queden dos projectes. Busco «ansible» i en queda un: el comptador s’actualitza al moment. El filtre es desa a l’adreça, així que si recarrego la pàgina o la comparteixo, continua igual. I si no hi caben totes les targetes, es reparteixen en pàgines en lloc de fer scroll.

**5 · Adam.** Els dos primers projectes tenen la seva pròpia pàgina. A l’esquerra, un carrusel; a la dreta, pestanyes i una fitxa tècnica. L’HTML és semàntic: section, figure, aside i una taula de debò per als resultats. Aquí es veu el canvi: l’inici feia gairebé quatre mil píxels d’alçada i ara fa exactament el mateix que la finestra.

**6 · Gabriel.** Com evitem el scroll? La pàgina és una graella: capçalera, contingut i peu, amb l’alçada exacta de la finestra. La pizza no es calcula segons l’amplada, sinó segons l’alçada lliure. El que és llarg va en pestanyes, pàgines o diàlegs. Si canvio a un mòbil, la pizza puja i el contingut queda a sota, també sense scroll. Només deixem scroll natural en finestres molt petites o en un mòbil amb la lletra molt gran, perquè tothom ho pugui llegir.

**7 · Adam.** El disseny és comú, però les dades de cadascú són en un sol fitxer, data.js. Per això el web del Gabriel i el meu comparteixen el codi i només canvien les dades. És en anglès, castellà i català, i es pot fer servir sencer amb el teclat.

**8 · Gabriel.** En resum: tres funcionalitats, quatre pàgines i gens de scroll. Gràcies. Alguna pregunta?

---

## English

**1 · Gabriel.** Hi, we are Gabriel and Adam, from group 3. This is our portfolio: a holographic pizza. Each slice is an area of work, and the glass opens the contact form. We had one difficult condition: no page can scroll.

**2 · Gabriel.** Our first JavaScript feature is the pizza. I click a slice: it lifts up in 3D, leaves a gap on the table, and the panel shows its content. Invisible SVG polygons on top of the picture detect the click. The thickness is real: there are twenty-eight canvas copies of the slice, stacked along the Z axis. It also works with the keyboard: five opens the fifth slice, the arrows move to the next one, and Escape puts it back. The address changes too, so I can share a link to one slice.

**3 · Adam.** The second feature is form validation. I click the glass and a dialog opens. The rules are in the HTML: required fields and patterns, which are regular expressions. If I type an email without a dot, the warning appears while I type. I fix it and it turns green. JavaScript does not repeat the rules: it asks the browser if the field is valid, shows the message, and counts the required fields that are correct.

**4 · Adam.** The third feature is the project filters. I choose Automation and two projects are left. I search for “ansible” and only one is left: the counter updates at once. The filter is saved in the address, so if I reload or share the page, it stays the same. And if the cards do not fit, they are split into pages instead of scrolling.

**5 · Adam.** The first two projects have their own page. On the left there is a carousel; on the right, tabs and a tech sheet. The HTML is semantic: section, figure, aside, and a real table for the results. You can see the change here: the home page was almost four thousand pixels tall, and now it is exactly as tall as the window.

**6 · Gabriel.** How do we avoid scrolling? The page is a grid: header, content and footer, exactly as tall as the window. We size the pizza from the free height, not from the width. Long content goes into tabs, pages or dialogs. If I switch to a phone, the pizza moves up and the content sits below it, still without scrolling. We only allow normal scrolling in very small windows or on a phone with very large text, so everyone can read it.

**7 · Adam.** We share the design, but each person’s data is in a single file, data.js. So Gabriel’s site and mine share the code, and only the data changes. The site is in English, Spanish and Catalan, and you can use all of it with the keyboard.

**8 · Gabriel.** To sum up: three features, four pages and no scrolling. Thank you. Any questions?

---

## Preguntas probables

Los dos tenéis que poder contestarlas todas.

| Pregunta | Respuesta corta |
|---|---|
| ¿Qué significa el `pattern` del correo? | Uno o más caracteres válidos, una `@`, uno o más grupos que acaban en punto y un final de dos letras o más. `javi@guapo` no pasa; `javi@guapo.es`, sí. |
| ¿Adónde llega el mensaje del formulario? | A ningún sitio: es una demostración y la página lo dice. Para enviarlo de verdad hace falta un servidor. |
| ¿Dónde están las tres funcionalidades? | Cada archivo empieza con su nombre: `pizza.js` (1), `contact.js` (2) y `projects.js` (3). |
| ¿Dónde usáis `section`, `article` y `aside`? | En el `main` del inicio: dos `section` (escena y panel), los `article` de la información, los destacados y la porción, y el `aside` del perfil. Está dibujado en `docs/arbre-etiquetes.svg`. |
| ¿Por qué `100dvh` y no `100vh`? | En el móvil, `vh` cuenta también las barras del navegador. `dvh` mide solo lo que se ve. |
| ¿Escondéis contenido con `overflow: hidden`? | No. Si algo no cupiera, saldría el scroll normal del navegador. |
| ¿Por qué `defer` y no módulos? | Los módulos no funcionan al abrir el archivo con doble clic. Con `defer`, los scripts esperan al HTML y se ejecutan en orden. |
| ¿Por qué el contacto es un `dialog`? | El navegador ya bloquea el fondo y lo cierra con Escape, y no añade altura a la página. |
| ¿Qué pasa sin JavaScript? | Se ven la pizza y los textos en inglés, con un aviso en el pie. Para elegir porciones, ver el listado o abrir el contacto hace falta activarlo. |
| ¿Son reales los proyectos? | El primero es esta web, con resultados medidos. Los demás son prácticas de laboratorio con un objetivo que hay que comprobar, y así están marcados. |
| ¿Habéis usado IA? | Las imágenes de la pizza están generadas con ChatGPT. El rediseño, parte del código y la documentación se hicieron con ayuda de Claude. Lo indica el README. |

### Palabras clave

| Castellano | Català | English |
|---|---|---|
| porción | porció | slice |
| hueco | forat | gap |
| capa | capa | layer |
| pestaña | pestanya | tab |
| pie de página | peu de pàgina | footer |
| campo obligatorio | camp obligatori | required field |
| expresión regular | expressió regular | regular expression |
| ancho / alto | amplada / alçada | width / height |
