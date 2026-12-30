# Árbol de etiquetas HTML · `<main>` de la página principal

Raíz: el `<main>` de [`web/index.html`](../web/index.html), tal como está en el archivo. No aparece lo que añade JavaScript ni las formas internas de los iconos SVG.
Versión en dibujo: [`arbre-etiquetes.svg`](arbre-etiquetes.svg).

![Árbol de etiquetas del main](arbre-etiquetes.svg)

```text
main#main
├── section.stage-area   ← escena de la pizza
│   ├── header.stage-head
│   │   ├── h1
│   │   └── p
│   ├── div#stage   ← capas de la escena 3D
│   │   ├── picture
│   │   │   ├── source
│   │   │   ├── source
│   │   │   └── img#bg
│   │   ├── svg#holes   ← huecos que dejan las porciones
│   │   ├── div.scene3d
│   │   │   ├── div.shadow3d
│   │   │   └── div#fly
│   │   │       └── div.bob
│   │   │           └── div#stack
│   │   ├── div.aura
│   │   │   ├── div.glow
│   │   │   ├── div.beam
│   │   │   ├── div.ring
│   │   │   └── div.ring
│   │   ├── div.glass-ring
│   │   │   ├── i
│   │   │   ├── i
│   │   │   └── i
│   │   ├── svg#hits [group]   ← 7 porciones + vaso (zonas clicables)
│   │   ├── span#tip
│   │   ├── p#loader
│   │   │   ├── span
│   │   │   └── i
│   │   └── p#err [alert]
│   └── nav#dock   ← botones 00-07
│       ├── button#btnRestore
│       └── button#btnKeys
│           └── svg
├── section.panel   ← panel de información
│   ├── p#info-status [status]
│   ├── article#general   ← información general
│   │   ├── header
│   │   │   ├── p.eyebrow
│   │   │   ├── h2
│   │   │   └── p.lead
│   │   ├── h2.sub
│   │   ├── article.featured   ← proyecto destacado → enlaza a su detalle
│   │   │   ├── img
│   │   │   ├── h3
│   │   │   ├── p
│   │   │   └── a.btn-neon
│   │   ├── article.featured   ← proyecto destacado → enlaza a su detalle
│   │   │   ├── img
│   │   │   ├── h3
│   │   │   ├── p
│   │   │   └── a.btn-neon
│   │   └── footer.acts
│   │       ├── a.btn-neon
│   │       └── button#start
│   └── article#cat   ← categoría de la porción elegida
│       ├── header.cat-head
│       │   ├── button#catPrev
│       │   ├── hgroup
│       │   │   ├── p#cat-n
│       │   │   └── h2#cat-title
│       │   └── button#catNext
│       ├── div#cat-tabs
│       │   ├── div.tablist [tablist]
│       │   │   ├── button#t-over [tab]
│       │   │   ├── button#t-proj [tab]
│       │   │   └── button#t-stack [tab]
│       │   ├── div#p-over [tabpanel]
│       │   │   ├── p#cat-intro
│       │   │   └── ul#cat-points
│       │   ├── div#p-proj [tabpanel]
│       │   │   └── div#cat-projects
│       │   └── div#p-stack [tabpanel]
│       │       ├── p
│       │       ├── div#cat-stack
│       │       └── dl#cat-facts
│       └── footer.acts
│           ├── a#cat-link
│           └── button#catBack
└── aside.panel   ← perfil: estudios, centro, curso y equipo
    ├── h2#profile-title
    ├── p
    └── dl#facts
        ├── dt
        ├── dd
        ├── dt
        ├── dd
        ├── dt
        ├── dd
        ├── dt
        └── dd
```

## Por qué esta estructura

| Etiqueta | Dónde | Motivo |
|---|---|---|
| `<section>` | Escena de la pizza y panel de información | Son los dos bloques temáticos de la página. |
| `<article>` | Información general, cada destacado y la categoría | Cada uno se entiende por sí solo, fuera de la página. |
| `<aside>` | Perfil | Información complementaria: si se quita, la página sigue teniendo sentido. |
| `<nav>` | Dock 00-07 | Es navegación dentro de la página (además del `<nav>` de la cabecera). |
| `<header>` / `<footer>` | Dentro de cada bloque | Título y acciones de ese bloque, no de toda la página. |
| `<div>` | Capas de la escena 3D y pestañas | Solo agrupan para dibujar o llevan un `role` ARIA; no hay etiqueta semántica equivalente. |

El formulario de contacto está fuera de `<main>`, en un `<dialog>` al final del `<body>`.
