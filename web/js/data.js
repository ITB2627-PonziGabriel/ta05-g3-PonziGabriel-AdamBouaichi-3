'use strict';
/* =====================================================================
   DATOS DEL PORTFOLIO · el ÚNICO archivo que cambia cada miembro del equipo
   ---------------------------------------------------------------------
   · Un texto puede ser una cadena ('Git') o un objeto por idioma
     ({ en:'…', es:'…', ca:'…' }). Si falta un idioma se usa el inglés.
   · PROFILE    → quién eres (nombre, presentación, ficha)
   · SOCIAL     → enlaces del pie (los que tengan url vacía no se muestran)
   · CATEGORIES → las 7 porciones, en el orden de la pizza
   · PROJECTS   → catálogo. Los DOS PRIMEROS son los destacados y se ven
                  en projecte1.html y projecte2.html.
   ===================================================================== */

/* ---------- 1. PERFIL ---------- */
const PROFILE = {
  name: 'Gabriel Ponzi',
  role: {
    en: 'ASIX student · systems, networks and web',
    es: 'Estudiante de ASIX · sistemas, redes y web',
    ca: 'Estudiant d’ASIX · sistemes, xarxes i web'
  },
  intro: {
    en: 'I study network systems administration at the Institut Tecnològic de Barcelona. This is my work, served in seven slices.',
    es: 'Estudio administración de sistemas en red en el Institut Tecnològic de Barcelona. Este es mi trabajo, servido en siete porciones.',
    ca: 'Estudio administració de sistemes en xarxa a l’Institut Tecnològic de Barcelona. Aquesta és la meva feina, servida en set porcions.'
  },
  /* Ficha: [etiqueta, valor]. Añade o quita filas con datos reales. */
  facts: [
    [{ en: 'Studies', es: 'Estudios', ca: 'Estudis' }, 'CFGS ASIX'],
    [{ en: 'School', es: 'Centro', ca: 'Centre' }, 'ITB Barcelona'],
    [{ en: 'Year', es: 'Curso', ca: 'Curs' }, '2026/27'],
    [{ en: 'Team', es: 'Equipo', ca: 'Equip' }, { en: 'Group 3', es: 'Grupo 3', ca: 'Grup 3' }]
  ]
};

/* ---------- 2. REDES Y ENLACES DEL PIE ---------- */
const SOCIAL = [
  { name: 'GitHub', url: 'https://github.com/ITB2627-PonziGabriel' },
  { name: { en: 'Repository', es: 'Repositorio', ca: 'Repositori' }, url: 'https://github.com/ITB2627-PonziGabriel/ta05-g3-PonziGabriel-AdamBouaichi-3' },
  { name: 'LinkedIn', url: '' },
  { name: 'ITB', url: 'https://www.itb.cat/' }
];

/* ---------- 3. CATEGORÍAS (una por porción) ----------
   id → enlace directo (index.html#id) y filtro (projectes.html?cat=id) */
const CATEGORIES = [
  { id: 'web-development', icon: 'code', hue: 190,
    name: { en: 'Web Development', es: 'Desarrollo web', ca: 'Desenvolupament web' },
    intro: {
      en: 'Semantic HTML, modern CSS and plain JavaScript: pages that load fast, read well and work with a keyboard.',
      es: 'HTML semántico, CSS moderno y JavaScript puro: páginas que cargan rápido, se leen bien y funcionan con teclado.',
      ca: 'HTML semàntic, CSS modern i JavaScript pur: pàgines que carreguen ràpid, es llegeixen bé i funcionen amb teclat.'
    },
    points: [
      { en: 'Structure checked with the W3C validator', es: 'Estructura comprobada con el validador W3C', ca: 'Estructura comprovada amb el validador W3C' },
      { en: 'Responsive layouts without frameworks', es: 'Diseño responsivo sin frameworks', ca: 'Disseny responsiu sense frameworks' },
      { en: 'Events, DOM and form validation', es: 'Eventos, DOM y validación de formularios', ca: 'Esdeveniments, DOM i validació de formularis' }
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'Canvas'] },

  { id: 'networks', icon: 'layers', hue: 265,
    name: { en: 'Networks & Virtualisation', es: 'Redes y virtualización', ca: 'Xarxes i virtualització' },
    intro: {
      en: 'Virtual machines, VLANs and routing in a lab that can break safely and be rebuilt in minutes.',
      es: 'Máquinas virtuales, VLAN y enrutamiento en un laboratorio que se puede romper sin miedo y rehacer en minutos.',
      ca: 'Màquines virtuals, VLAN i encaminament en un laboratori que es pot trencar sense por i refer en minuts.'
    },
    points: [
      { en: 'Networks split by role, with rules between them', es: 'Redes separadas por función, con reglas entre ellas', ca: 'Xarxes separades per funció, amb regles entre elles' },
      { en: 'Traffic captures to see what really happens', es: 'Capturas de tráfico para ver qué pasa de verdad', ca: 'Captures de trànsit per veure què passa de debò' },
      { en: 'Snapshots before every risky change', es: 'Instantáneas antes de cada cambio delicado', ca: 'Instantànies abans de cada canvi delicat' }
    ],
    stack: ['VirtualBox', 'pfSense', '802.1Q', 'Wireshark'] },

  { id: 'servers', icon: 'shield', hue: 172,
    name: { en: 'Servers & Security', es: 'Servidores y seguridad', ca: 'Servidors i seguretat' },
    intro: {
      en: 'Linux servers that publish services over HTTPS with as few open ports as possible.',
      es: 'Servidores Linux que publican servicios por HTTPS con los mínimos puertos abiertos.',
      ca: 'Servidors Linux que publiquen serveis per HTTPS amb els mínims ports oberts.'
    },
    points: [
      { en: 'TLS certificates and automatic redirects', es: 'Certificados TLS y redirecciones automáticas', ca: 'Certificats TLS i redireccions automàtiques' },
      { en: 'SSH with keys and a default-deny firewall', es: 'SSH con claves y cortafuegos que bloquea por defecto', ca: 'SSH amb claus i tallafoc que bloqueja per defecte' },
      { en: 'Backups that are restored, not only made', es: 'Copias que se restauran, no solo se hacen', ca: 'Còpies que es restauren, no només es fan' }
    ],
    stack: ['Debian', 'Nginx', 'OpenSSH', 'UFW', 'restic'] },

  { id: 'hardware-iot', icon: 'chip', hue: 28,
    name: { en: 'Hardware & IoT', es: 'Hardware e IoT', ca: 'Maquinari i IoT' },
    intro: {
      en: 'Sensors and microcontrollers that measure the real world and send it over the network.',
      es: 'Sensores y microcontroladores que miden el mundo real y lo envían por la red.',
      ca: 'Sensors i microcontroladors que mesuren el món real i ho envien per la xarxa.'
    },
    points: [
      { en: 'Firmware that reconnects on its own', es: 'Firmware que se reconecta solo', ca: 'Firmware que es reconnecta sol' },
      { en: 'Telemetry with MQTT topics', es: 'Telemetría con temas MQTT', ca: 'Telemetria amb temes MQTT' },
      { en: 'Web panels to read and control devices', es: 'Paneles web para leer y controlar dispositivos', ca: 'Panells web per llegir i controlar dispositius' }
    ],
    stack: ['ESP32', 'C++', 'MQTT', 'I²C'] },

  { id: 'automation', icon: 'play', hue: 212,
    name: { en: 'Automation & Scripting', es: 'Automatización y scripts', ca: 'Automatització i scripts' },
    intro: {
      en: 'What is done twice becomes a script: repeatable, logged and kept in Git.',
      es: 'Lo que se hace dos veces se convierte en script: repetible, con registro y guardado en Git.',
      ca: 'El que es fa dues vegades es converteix en script: repetible, amb registre i desat a Git.'
    },
    points: [
      { en: 'Bash scripts with error control', es: 'Scripts de Bash con control de errores', ca: 'Scripts de Bash amb control d’errors' },
      { en: 'Playbooks that can run twice without damage', es: 'Playbooks que se pueden repetir sin romper nada', ca: 'Playbooks que es poden repetir sense trencar res' },
      { en: 'Scheduled tasks with a readable log', es: 'Tareas programadas con un registro legible', ca: 'Tasques programades amb un registre llegible' }
    ],
    stack: ['Bash', 'Ansible', 'YAML', 'cron', 'Git'] },

  { id: 'monitoring', icon: 'wave', hue: 290,
    name: { en: 'Monitoring & Data', es: 'Monitorización y datos', ca: 'Monitoratge i dades' },
    intro: {
      en: 'Metrics, dashboards and alerts to find the problem before the user does.',
      es: 'Métricas, paneles y alertas para encontrar el problema antes que el usuario.',
      ca: 'Mètriques, panells i alertes per trobar el problema abans que l’usuari.'
    },
    points: [
      { en: 'CPU, memory, disk and network per machine', es: 'CPU, memoria, disco y red de cada máquina', ca: 'CPU, memòria, disc i xarxa de cada màquina' },
      { en: 'Dashboards that answer one question each', es: 'Paneles que responden a una sola pregunta', ca: 'Panells que responen a una sola pregunta' },
      { en: 'Alerts with a clear threshold', es: 'Alertas con un umbral claro', ca: 'Alertes amb un llindar clar' }
    ],
    stack: ['Prometheus', 'Grafana', 'PromQL', 'SQL'] },

  { id: 'about-me', icon: 'user', hue: 45,
    name: { en: 'About me', es: 'Sobre mí', ca: 'Sobre mi' },
    intro: {
      en: 'I like to understand how things work underneath, document them and explain them simply.',
      es: 'Me gusta entender cómo funcionan las cosas por dentro, documentarlas y explicarlas de forma sencilla.',
      ca: 'M’agrada entendre com funcionen les coses per dins, documentar-les i explicar-les de manera senzilla.'
    },
    points: [
      { en: 'Short steps, each one tested', es: 'Pasos cortos, cada uno probado', ca: 'Passos curts, cadascun provat' },
      { en: 'Everything versioned in Git', es: 'Todo versionado en Git', ca: 'Tot versionat a Git' },
      { en: 'Pair work with Adam Bouaichi', es: 'Trabajo en pareja con Adam Bouaichi', ca: 'Treball en parella amb Adam Bouaichi' }
    ],
    stack: ['Git', 'GitHub', 'Markdown'] }
];

/* ---------- 4. PROYECTOS ----------
   category → id de una categoría · page → página de detalle (solo los dos primeros)
   kind     → 'academic' (práctica entregada) o 'lab' (práctica de laboratorio)
   measured → true si el resultado está medido; false si es el objetivo que hay que comprobar
   show     → qué material se puede enseñar en la presentación
   detail   → solo para los proyectos con página propia: gallery (carrusel), process (pasos),
              results (tabla: título, cabecera y filas; la primera columna nombra la fila) y sheet (ficha) */
const PROJECTS = [
  { id: 'holographic-pizza', category: 'web-development', page: 'projecte1.html', icon: 'cube', kind: 'academic', measured: true,
    title: { en: 'Holographic Pizza', es: 'Pizza holográfica', ca: 'Pizza hologràfica' },
    summary: {
      en: 'This portfolio: a 3D pizza where every slice opens an area of work.',
      es: 'Este portfolio: una pizza 3D en la que cada porción abre un área de trabajo.',
      ca: 'Aquest portfoli: una pizza 3D on cada porció obre una àrea de treball.'
    },
    description: {
      en: 'Seven slices, seven areas of work. Pick one and it lifts off the table in 3D while its content opens beside it; the glass opens the contact form. Every page fits the window, so there is nothing to scroll.',
      es: 'Siete porciones, siete áreas de trabajo. Al elegir una, se levanta de la mesa en 3D y su contenido se abre al lado; el vaso abre el formulario de contacto. Cada página cabe en la ventana, así que no hay scroll.',
      ca: 'Set porcions, set àrees de treball. En triar-ne una, s’aixeca de la taula en 3D i el seu contingut s’obre al costat; el got obre el formulari de contacte. Cada pàgina cap a la finestra, així que no hi ha scroll.'
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'Canvas'],
    result: {
      en: 'No page scroll at six screen sizes, from phone to Full HD.',
      es: 'Sin scroll de página en seis tamaños de pantalla, del móvil a Full HD.',
      ca: 'Sense scroll de pàgina en sis mides de pantalla, del mòbil a Full HD.'
    },
    show: { en: 'The live site and its code', es: 'La web en directo y su código', ca: 'El web en directe i el seu codi' },
    detail: {
      gallery: [
        { src: 'img/projects/p1-slice.webp', w: 1280, h: 720, caption: { en: 'A slice lifted off the pizza', es: 'Una porción fuera de la pizza', ca: 'Una porció fora de la pizza' } },
        { src: 'img/projects/p1-home.webp', w: 1280, h: 720, caption: { en: 'Home with the two featured projects', es: 'Inicio con los dos proyectos destacados', ca: 'Inici amb els dos projectes destacats' } },
        { src: 'img/projects/p1-contact.webp', w: 1280, h: 720, caption: { en: 'Contact form with live validation', es: 'Formulario de contacto con validación en vivo', ca: 'Formulari de contacte amb validació en viu' } }
      ],
      process: [
        { en: 'Measure every slice on the artwork and store its outline as an SVG polygon.', es: 'Medir cada porción sobre la imagen y guardar su contorno como polígono SVG.', ca: 'Mesurar cada porció sobre la imatge i desar-ne el contorn com a polígon SVG.' },
        { en: 'Stack canvas copies along the Z axis to give the slice real thickness.', es: 'Apilar copias de canvas en el eje Z para dar grosor real a la porción.', ca: 'Apilar còpies de canvas a l’eix Z per donar gruix real a la porció.' },
        { en: 'Size the scene from the free height, so image and polygons always match.', es: 'Calcular la escena según el alto libre, para que imagen y polígonos coincidan siempre.', ca: 'Calcular l’escena segons l’alt lliure, perquè imatge i polígons coincideixin sempre.' },
        { en: 'Move long content into tabs, a carousel, pages and dialogs.', es: 'Llevar el contenido largo a pestañas, carrusel, páginas y diálogos.', ca: 'Portar el contingut llarg a pestanyes, carrusel, pàgines i diàlegs.' }
      ],
      results: {
        caption: { en: 'Home page, before and after the redesign', es: 'Página de inicio, antes y después del rediseño', ca: 'Pàgina d’inici, abans i després del redisseny' },
        head: [{ en: 'Check', es: 'Prueba', ca: 'Prova' }, { en: 'Before', es: 'Antes', ca: 'Abans' }, { en: 'Now', es: 'Ahora', ca: 'Ara' }],
        rows: [
          [{ en: 'Height at 1920×1080', es: 'Alto a 1920×1080', ca: 'Alçada a 1920×1080' }, '3875 px', '1080 px'],
          [{ en: 'Height at 1366×768', es: 'Alto a 1366×768', ca: 'Alçada a 1366×768' }, '3459 px', '768 px'],
          [{ en: 'Height at 390×844', es: 'Alto a 390×844', ca: 'Alçada a 390×844' }, '4483 px', '844 px'],
          [{ en: 'W3C HTML errors', es: 'Errores HTML del W3C', ca: 'Errors HTML del W3C' }, '4', '0'],
          [{ en: 'Main image', es: 'Imagen principal', ca: 'Imatge principal' }, { en: '2.7 MB', es: '2,7 MB', ca: '2,7 MB' }, '262 KB']
        ]
      },
      sheet: [
        [{ en: 'Year', es: 'Año', ca: 'Any' }, '2026'],
        [{ en: 'Assignment', es: 'Práctica', ca: 'Pràctica' }, 'TA05 · ITB'],
        [{ en: 'Team', es: 'Equipo', ca: 'Equip' }, { en: '2 people', es: '2 personas', ca: '2 persones' }],
        [{ en: 'Hosting', es: 'Publicación', ca: 'Publicació' }, 'GitHub Pages']
      ]
    } },

  { id: 'iot-panel', category: 'hardware-iot', page: 'projecte2.html', icon: 'chip', kind: 'lab', measured: false,
    title: { en: 'Real-time IoT Panel', es: 'Panel IoT en tiempo real', ca: 'Panell IoT en temps real' },
    summary: {
      en: 'An ESP32 sends temperature and humidity to a live web panel.',
      es: 'Un ESP32 envía temperatura y humedad a un panel web en vivo.',
      ca: 'Un ESP32 envia temperatura i humitat a un panell web en viu.'
    },
    description: {
      en: 'An ESP32 board reads a temperature and humidity sensor every five seconds and publishes the values with MQTT. A broker on a small Linux server passes them to a web panel that draws them live and can switch a relay from the browser.',
      es: 'Una placa ESP32 lee un sensor de temperatura y humedad cada cinco segundos y publica los valores por MQTT. Un broker en un pequeño servidor Linux los pasa a un panel web que los dibuja en vivo y puede activar un relé desde el navegador.',
      ca: 'Una placa ESP32 llegeix un sensor de temperatura i humitat cada cinc segons i publica els valors per MQTT. Un broker en un petit servidor Linux els passa a un panell web que els dibuixa en viu i pot activar un relé des del navegador.'
    },
    stack: ['ESP32', 'C++', 'MQTT', 'Mosquitto', 'Grafana'],
    result: {
      en: 'Reading on screen in under 2 s, 24 h without losing the connection.',
      es: 'Lectura en pantalla en menos de 2 s, 24 h sin perder la conexión.',
      ca: 'Lectura en pantalla en menys de 2 s, 24 h sense perdre la connexió.'
    },
    show: { en: 'The board, the panel and an MQTT capture', es: 'La placa, el panel y una captura MQTT', ca: 'La placa, el panell i una captura MQTT' },
    detail: {
      gallery: [
        { src: 'img/projects/p2-dashboard.svg', w: 1280, h: 720, caption: { en: 'Mock-up of the panel (sample data)', es: 'Maqueta del panel (datos de ejemplo)', ca: 'Maqueta del panell (dades d’exemple)' } },
        { src: 'img/projects/p2-architecture.svg', w: 1280, h: 720, caption: { en: 'Diagram: from the sensor to the browser', es: 'Esquema: del sensor al navegador', ca: 'Esquema: del sensor al navegador' } },
        { src: 'img/projects/p2-topics.svg', w: 1280, h: 720, caption: { en: 'Diagram: MQTT topics', es: 'Esquema: temas MQTT', ca: 'Esquema: temes MQTT' } }
      ],
      process: [
        { en: 'Wire the sensor over I²C and check its readings on the serial port.', es: 'Conectar el sensor por I²C y comprobar sus lecturas en el puerto serie.', ca: 'Connectar el sensor per I²C i comprovar-ne les lectures al port sèrie.' },
        { en: 'Publish JSON messages to one MQTT topic per room.', es: 'Publicar mensajes JSON en un tema MQTT por aula.', ca: 'Publicar missatges JSON en un tema MQTT per aula.' },
        { en: 'Protect the broker with user, password and TLS.', es: 'Proteger el broker con usuario, contraseña y TLS.', ca: 'Protegir el broker amb usuari, contrasenya i TLS.' },
        { en: 'Store the values and draw them in Grafana.', es: 'Guardar los valores y dibujarlos en Grafana.', ca: 'Desar els valors i dibuixar-los a Grafana.' }
      ],
      results: {
        caption: { en: 'Goals to check in the lab', es: 'Objetivos que hay que comprobar en el laboratorio', ca: 'Objectius que cal comprovar al laboratori' },
        head: [{ en: 'Goal', es: 'Objetivo', ca: 'Objectiu' }, { en: 'Target', es: 'Meta', ca: 'Fita' }],
        rows: [
          [{ en: 'Reading on screen', es: 'Lectura en pantalla', ca: 'Lectura en pantalla' }, { en: 'under 2 s', es: 'menos de 2 s', ca: 'menys de 2 s' }],
          [{ en: 'Time without losing the connection', es: 'Tiempo sin perder la conexión', ca: 'Temps sense perdre la connexió' }, '24 h'],
          [{ en: 'Recovery after a Wi-Fi drop', es: 'Recuperación si cae el Wi-Fi', ca: 'Recuperació si cau el Wi-Fi' }, { en: 'automatic', es: 'automática', ca: 'automàtica' }],
          [{ en: 'Broker access without a password', es: 'Acceso al broker sin contraseña', ca: 'Accés al broker sense contrasenya' }, { en: 'refused', es: 'denegado', ca: 'denegat' }]
        ]
      },
      sheet: [
        [{ en: 'Year', es: 'Año', ca: 'Any' }, '2026'],
        [{ en: 'Board', es: 'Placa', ca: 'Placa' }, 'ESP32'],
        [{ en: 'Sensor', es: 'Sensor', ca: 'Sensor' }, 'BME280'],
        [{ en: 'Protocol', es: 'Protocolo', ca: 'Protocol' }, 'MQTT + TLS']
      ]
    } },

  { id: 'vlan-lab', category: 'networks', icon: 'layers', kind: 'lab', measured: false,
    title: { en: 'VLAN Lab', es: 'Laboratorio de VLAN', ca: 'Laboratori de VLAN' },
    summary: {
      en: 'An office network split into staff, servers and guests.',
      es: 'Una red de oficina separada en personal, servidores e invitados.',
      ca: 'Una xarxa d’oficina separada en personal, servidors i convidats.'
    },
    description: {
      en: 'Five virtual machines share one trunk link with three VLANs. A pfSense router filters what can cross from one to another, and Wireshark shows that the tags are correct.',
      es: 'Cinco máquinas virtuales comparten un enlace troncal con tres VLAN. Un router pfSense filtra lo que puede pasar de una a otra y Wireshark muestra que las etiquetas son correctas.',
      ca: 'Cinc màquines virtuals comparteixen un enllaç troncal amb tres VLAN. Un encaminador pfSense filtra el que pot passar d’una a l’altra i Wireshark mostra que les etiquetes són correctes.'
    },
    stack: ['VirtualBox', 'pfSense', '802.1Q', 'Wireshark'],
    result: {
      en: 'Guests reach the Internet and get 0 replies from the servers.',
      es: 'Los invitados salen a Internet y reciben 0 respuestas de los servidores.',
      ca: 'Els convidats surten a Internet i reben 0 respostes dels servidors.'
    },
    show: { en: 'Network map, firewall rules and a capture', es: 'Mapa de red, reglas del cortafuegos y una captura', ca: 'Mapa de xarxa, regles del tallafoc i una captura' } },

  { id: 'https-server', category: 'servers', icon: 'shield', kind: 'lab', measured: false,
    title: { en: 'HTTPS Web Server', es: 'Servidor web con HTTPS', ca: 'Servidor web amb HTTPS' },
    summary: {
      en: 'A Debian server with Nginx, TLS and only three open ports.',
      es: 'Un servidor Debian con Nginx, TLS y solo tres puertos abiertos.',
      ca: 'Un servidor Debian amb Nginx, TLS i només tres ports oberts.'
    },
    description: {
      en: 'Two sites on one server, each with its own certificate. HTTP always redirects to HTTPS, SSH only accepts keys and Fail2ban blocks repeated attempts.',
      es: 'Dos webs en un mismo servidor, cada una con su certificado. HTTP siempre redirige a HTTPS, SSH solo acepta claves y Fail2ban bloquea los intentos repetidos.',
      ca: 'Dos webs en un mateix servidor, cadascun amb el seu certificat. HTTP sempre redirigeix a HTTPS, SSH només accepta claus i Fail2ban bloqueja els intents repetits.'
    },
    stack: ['Debian', 'Nginx', 'TLS', 'UFW', 'Fail2ban'],
    result: {
      en: 'Grade A in a TLS test and 3 open ports in an Nmap scan.',
      es: 'Nota A en un test TLS y 3 puertos abiertos en un escaneo con Nmap.',
      ca: 'Nota A en un test TLS i 3 ports oberts en un escaneig amb Nmap.'
    },
    show: { en: 'Nginx files and the Nmap scan', es: 'Ficheros de Nginx y el escaneo de Nmap', ca: 'Fitxers de Nginx i l’escaneig de Nmap' } },

  { id: 'ansible-setup', category: 'automation', icon: 'play', kind: 'lab', measured: false,
    title: { en: 'Servers with Ansible', es: 'Servidores con Ansible', ca: 'Servidors amb Ansible' },
    summary: {
      en: 'Three clean machines become web servers with one command.',
      es: 'Tres máquinas limpias se convierten en servidores web con un comando.',
      ca: 'Tres màquines netes es converteixen en servidors web amb una ordre.'
    },
    description: {
      en: 'A playbook creates the users, copies the SSH keys, installs Nginx and sets the firewall. Running it again changes nothing, which proves that it is repeatable.',
      es: 'Un playbook crea los usuarios, copia las claves SSH, instala Nginx y configura el cortafuegos. Si se ejecuta otra vez no cambia nada, y eso demuestra que es repetible.',
      ca: 'Un playbook crea els usuaris, copia les claus SSH, instal·la Nginx i configura el tallafoc. Si s’executa un altre cop no canvia res, i això demostra que és repetible.'
    },
    stack: ['Ansible', 'YAML', 'Bash', 'SSH'],
    result: {
      en: '3 servers ready in under 5 minutes; second run with 0 changes.',
      es: '3 servidores listos en menos de 5 minutos; segunda ejecución con 0 cambios.',
      ca: '3 servidors a punt en menys de 5 minuts; segona execució amb 0 canvis.'
    },
    show: { en: 'The playbook and its output', es: 'El playbook y su salida', ca: 'El playbook i la seva sortida' } },

  { id: 'prometheus-grafana', category: 'monitoring', icon: 'wave', kind: 'lab', measured: false,
    title: { en: 'Prometheus & Grafana', es: 'Prometheus y Grafana', ca: 'Prometheus i Grafana' },
    summary: {
      en: 'One dashboard and three alerts for the lab servers.',
      es: 'Un panel y tres alertas para los servidores del laboratorio.',
      ca: 'Un panell i tres alertes per als servidors del laboratori.'
    },
    description: {
      en: 'Prometheus collects metrics from every machine every 15 seconds and Grafana draws them. Alerts warn when a disk is almost full, a server stops answering or the CPU stays high.',
      es: 'Prometheus recoge métricas de cada máquina cada 15 segundos y Grafana las dibuja. Las alertas avisan si un disco está casi lleno, un servidor no responde o la CPU sigue alta.',
      ca: 'Prometheus recull mètriques de cada màquina cada 15 segons i Grafana les dibuixa. Les alertes avisen si un disc és gairebé ple, un servidor no respon o la CPU continua alta.'
    },
    stack: ['Prometheus', 'Grafana', 'PromQL', 'Docker'],
    result: {
      en: 'Alert received in under 1 minute after stopping a server.',
      es: 'Alerta recibida en menos de 1 minuto al parar un servidor.',
      ca: 'Alerta rebuda en menys d’1 minut en aturar un servidor.'
    },
    show: { en: 'The dashboard and a real alert', es: 'El panel y una alerta real', ca: 'El panell i una alerta real' } },

  { id: 'backup-321', category: 'automation', icon: 'tag', kind: 'lab', measured: false,
    title: { en: '3-2-1 Backups', es: 'Copias de seguridad 3-2-1', ca: 'Còpies de seguretat 3-2-1' },
    summary: {
      en: 'Encrypted nightly copies, with a restore test every week.',
      es: 'Copias cifradas cada noche, con una prueba de restauración semanal.',
      ca: 'Còpies xifrades cada nit, amb una prova de restauració setmanal.'
    },
    description: {
      en: 'A Bash script makes encrypted copies on two media and one remote machine, deletes the old ones and writes a log. Another script restores a random folder and compares checksums.',
      es: 'Un script de Bash hace copias cifradas en dos soportes y una máquina remota, borra las antiguas y escribe un registro. Otro script restaura una carpeta al azar y compara las sumas de comprobación.',
      ca: 'Un script de Bash fa còpies xifrades en dos suports i una màquina remota, esborra les antigues i escriu un registre. Un altre script restaura una carpeta a l’atzar i compara les sumes de comprovació.'
    },
    stack: ['Bash', 'restic', 'cron', 'SSH'],
    result: {
      en: '10 GB restored in under 10 minutes with identical checksums.',
      es: '10 GB restaurados en menos de 10 minutos con sumas idénticas.',
      ca: '10 GB restaurats en menys de 10 minuts amb sumes idèntiques.'
    },
    show: { en: 'The scripts and the restore log', es: 'Los scripts y el registro de restauración', ca: 'Els scripts i el registre de restauració' } },

  { id: 'notes-wiki', category: 'about-me', icon: 'pen', kind: 'lab', measured: false,
    title: { en: 'Course Notes Wiki', es: 'Wiki de apuntes', ca: 'Wiki d’apunts' },
    summary: {
      en: 'ASIX notes in Markdown, with history and search.',
      es: 'Apuntes de ASIX en Markdown, con historial y buscador.',
      ca: 'Apunts d’ASIX en Markdown, amb historial i cercador.'
    },
    description: {
      en: 'One page per topic with the command, an example and the usual mistake. Changes go through Git, so both members can review them before they are published.',
      es: 'Una página por tema con el comando, un ejemplo y el error habitual. Los cambios pasan por Git, así los dos miembros los revisan antes de publicarlos.',
      ca: 'Una pàgina per tema amb l’ordre, un exemple i l’error habitual. Els canvis passen per Git, així els dos membres els revisen abans de publicar-los.'
    },
    stack: ['Markdown', 'Git', 'GitHub Pages'],
    result: {
      en: 'Any command found in under 30 seconds during a practical.',
      es: 'Cualquier comando localizado en menos de 30 segundos en una práctica.',
      ca: 'Qualsevol ordre localitzada en menys de 30 segons en una pràctica.'
    },
    show: { en: 'The wiki and its change history', es: 'La wiki y su historial de cambios', ca: 'La wiki i el seu historial de canvis' } }
];
