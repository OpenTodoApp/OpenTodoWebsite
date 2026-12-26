// Spanish (website-languages). Informal "tú", as the app's own Spanish does.
// `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: 'Esta página está en español, y la aplicación también: el idioma se elige en sus ajustes, y la entrada rápida entiende fechas y horas en español. El resto de este sitio y la documentación están en inglés.',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 minutos para ayudar a dar forma a OpenTodo. Anónima, sin cuenta.', link: 'Responder la encuesta (en inglés)', close: 'Ocultar la encuesta' },
  },
  home: {
    title: 'OpenTodo · Una lista de tareas tranquila en tu propio servidor',
    description: 'OpenTodo es una lista de tareas libre y de código abierto que ejecutas en tu propio servidor: Hoy te dice qué importa, {count} funciones sin planes de pago, sin conexión en cada dispositivo, compartida con las personas con las que vives y trabajas, y la IA solo en tus términos.',
    hero: {
      eyebrow: 'Libre y de código abierto · {licence}',
      say: 'Hoy importan tres cosas.',
      late: 'Dos tareas van con retraso,',
      soft: 'el lunes ya está completo y Mia ha respondido a tu pregunta sobre el viaje.',
      caption: 'Así empieza Hoy en OpenTodo: una frase sobre lo que destaca, calculada en tu dispositivo.',
      ledeStrongHtml: 'Una lista de tareas tranquila <span class="accent">para tu día, tu casa y tu equipo.</span>',
      lede: "Gratis y de código abierto. Tu móvil y tu ordenador se mantienen sincronizados a través de un servidor que tienes en casa, o que alquilas desde {price} al mes.",
      tryDemo: 'Probar la demo',
      getStarted: "Empezar",
      alt: 'La vista Hoy de OpenTodo: la frase sobre el día bajo el título y, debajo, las tareas en una línea cada una, con sus fechas, proyectos y etiquetas en columnas alineadas.',
    },
    day: {
      h2: 'Tu día, tus proyectos, una sola pantalla tranquila.',
      rows: [
        { title: 'Hoy te dice qué importa', text: 'Una frase bajo la fecha nombra lo que va con retraso, lo que está completo y quién ha respondido, y cada parte abre lo que nombra. Lo calcula tu dispositivo, sin conexión y sin IA.', prop: 'Hoy, Próximo' },
        { title: 'Escríbelo como lo dirías', text: '«Llamar al fontanero el viernes a las 10 #Casa p1» se convierte en una tarea con su fecha, proyecto y prioridad, en {quickAdd} idiomas.', prop: 'En todas partes' },
        { title: 'Proyectos como lista, tablero o cronología', text: 'Secciones, fechas límite y progreso de un vistazo. Comparte un proyecto y asigna sus tareas a las personas que forman parte de él.', prop: 'Proyectos' },
      ],
      quickAlt: 'El añadido rápido muestra la fecha, el proyecto, la etiqueta y la prioridad que ha reconocido en una línea escrita.',
      quickCaption: 'El añadido rápido muestra lo que ha entendido.',
      boardAlt: 'Un proyecto compartido como tablero, con las columnas Backlog, This week y Review.',
      boardCaption: 'Un proyecto compartido como tablero.',
    },
    themes: { title: "Hazlo tuyo.", text: "Elige un tema de la biblioteca o crea el tuyo en Ajustes › Apariencia.", link: "Ver los temas" },
    yours: {
      rows: [
        { title: 'Gratis, todo', text: 'Sin planes, sin licencias por usuario, sin periodo de prueba: todas las funciones para todas las personas de tu servidor, toda la casa incluida.', link: 'Lo que cuesta' },
        { title: 'En tu servidor', text: 'Un contenedor y una carpeta de datos. Basta una Raspberry Pi o el servidor de alquiler más pequeño.', link: 'Alojarlo tú' },
        { title: 'Funciona sin conexión', text: 'Cada dispositivo guarda una copia completa. Edita en el tren; al volver, los cambios se combinan campo a campo.', link: 'Sin conexión y sincronización' },
        { title: 'Cifrado, si quieres', text: 'Con el cifrado de extremo a extremo, el texto de las tareas se cifra en tus dispositivos antes de llegar al servidor.', link: 'Cifrado' },
        { title: 'La IA en tus términos', text: 'Apagada hasta que tú la enciendas. Tu modelo, también local; el asistente propone cambios que tú apruebas, y cada cambio se puede deshacer. Tus propias herramientas de IA se conectan por MCP o con el plugin de Claude Code con un token de agente.', link: 'Cómo funciona' },
      ],
    },
    how: {
      "h2": "Cómo funciona OpenTodo.",
      "intro": "Cada uno de tus dispositivos guarda una copia completa de tus tareas y funciona sin conexión. Un servidor los mantiene al día y guarda la copia de seguridad. No hay nube de OpenTodo: el servidor es tuyo.",
      "mapLabel": "Tu móvil, tu ordenador y tu navegador guardan cada uno una copia y se sincronizan a través de tu servidor.",
      "devices": [
        {
          "title": "Móvil",
          "text": "Funciona sin conexión"
        },
        {
          "title": "Ordenador",
          "text": "Funciona sin conexión"
        },
        {
          "title": "Navegador",
          "text": "Donde inicies sesión"
        }
      ],
      "sync": "sync",
      "server": {
        "title": "Tu servidor",
        "text": "Mantiene al día cada dispositivo, hace copias de seguridad y guarda las listas que compartes."
      },
      "whereTitle": "Dónde funciona tu servidor",
      "home": {
        "price": "Gratis",
        "title": "En casa",
        "text": "Docker, una Raspberry Pi, un NAS o el ordenador que usas. Unos veinte minutos la primera vez.",
        "cta": "Gestiónalo tú"
      },
      "hosted": {
        "price": "Desde {price} al mes",
        "title": "Alojado para ti",
        "text": "Un proveedor lo gestiona por ti, con HTTPS y actualizaciones incluidas.",
        "cta": "Comparar proveedores"
      },
      "invited": {
        "price": "Gratis para ti",
        "title": "Te han invitado",
        "text": "¿Alguien gestiona un servidor para tu casa o tu equipo? Abre el enlace que te envió y luego instala la app en el móvil, Windows o Mac, o usa el navegador.",
        "cta": "Obtener las apps"
      },
      "faqTitle": "Preguntas frecuentes",
      "faq": [
        {
          "q": "¿De verdad es gratis? ¿Necesito una cuenta?",
          "a": "Sí, todo, de código abierto con licencia AGPL. No hay cuenta ni nube de OpenTodo: inicias sesión en tu propio servidor y puedes <a href=\"/docs/import-export/\">irte con todo</a> cuando quieras."
        },
        {
          "q": "¿Necesito un servidor? ¿Puedo usarlo en un solo ordenador?",
          "a": "Las apps se sincronizan a través de un servidor, y OpenTodo es un único programa pequeño. Puede funcionar en el ordenador que usas, en una Raspberry Pi o un NAS en casa, o en un proveedor desde {price} al mes. <a href=\"/get/run/\">Dónde ejecutarlo</a>"
        },
        {
          "q": "¿Se sincroniza entre mi móvil y mi ordenador?",
          "a": "Sí, a través de tu servidor, sin almacenamiento en la nube que configurar. Una tarea añadida en el móvil aparece en el portátil en segundos si ambos están conectados. <a href=\"/docs/offline-and-sync/\">Sin conexión y sincronización</a>"
        },
        {
          "q": "¿Funciona sin conexión?",
          "a": "Sí. Añade, completa y edita sin cobertura; los cambios se envían cuando vuelves a tener conexión. Algunas cosas necesitan el servidor, como invitar a personas. <a href=\"/docs/offline-and-sync/#working-offline\">Trabajar sin conexión</a>"
        },
        {
          "q": "¿Por qué no se instala ni funciona sin conexión en mi red de casa?",
          "a": "Los navegadores solo instalan una app y la mantienen sin conexión en una dirección segura: https://, o localhost en el ordenador del servidor. Una dirección http:// normal en tu red solo funciona con conexión. Dale al servidor una dirección https, por ejemplo con Tailscale. <a href=\"/docs/self-hosting/docker/#one-address-at-home-and-over-tailscale\">Una dirección en casa y con Tailscale</a>"
        },
        {
          "q": "¿Puedo compartir listas con mi familia o mi equipo?",
          "a": "Sí. Invita a personas a tu servidor, comparte un proyecto y asigna sus tareas; todos usan el mismo servidor. <a href=\"/docs/sharing/\">Compartir</a>"
        }
      ]
    },
    ways: {
      family: { tag: "Nuevo", text: "Una app para la casa y quienes viven en ella, en tu OpenTodo.", link: "Descúbrela" },
      community: { title: 'Hecho por la comunidad', text: 'Apps que crearon para OpenTodo las personas que lo usan.', cta: 'Verlas todas', by: 'de' },
    },
    end: {
      needs: '¿Qué te gustaría poner en orden?',
      news: 'Noticias, versiones y cómo se hace',
      allPosts: 'Todas las entradas',
      star: 'Dale una estrella a OpenTodo en GitHub',
      support: 'Apoya a OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'Aplicaciones',
    description: 'Instala OpenTodo desde el navegador en cualquier móvil u ordenador, o descárgalo del App Store o de Google Play. Se ha solicitado su inclusión en F-Droid.',
    fdroid: 'Inclusión solicitada',
    version: 'Las apps para el móvil dibujan de forma nativa las pantallas que usas cada día, como Hoy y tus listas, y añaden lo que solo una app puede hacer: recordatorios sin servicio push, widgets, el menú compartir, desbloqueo con Face ID o huella, y en el iPhone Siri, Atajos y una app para el Apple Watch. Las demás páginas son la misma app web que instalas desde el navegador. <a href="/docs/ios-app/">La app de iOS</a> · <a href="/docs/android-app/">La app de Android</a>',
    android: 'En Android, descarga la app de Google Play. También está disponible como APK en GitHub; para cambiar de una a otra hay que reinstalar la app. <a href="/docs/android-app/#install-the-app">Instalar la app de Android</a>',
    webTitle: 'La app web',
    webIntro: 'La app completa, instalada desde el navegador en cualquier móvil u ordenador: funciona sin conexión, se sincroniza y se actualiza sola. <a href="/docs/install-app/">Instalar la app</a>',
    webIos: '<strong>iPhone y iPad</strong>: en Safari, toca Compartir y luego Añadir a pantalla de inicio.',
    webAndroid: '<strong>Android</strong>: en Chrome, abre el menú y toca Instalar aplicación.',
    webDesktop: '<strong>Ordenador</strong>: en Chrome o Edge, haz clic en el icono de instalar de la barra de direcciones.',
    webPush: 'Los recordatorios llegan como notificaciones push donde el navegador lo permite. En iPhone y iPad hace falta iOS 16.4 o posterior y la app instalada. <a href="/docs/push-notifications/">Notificaciones push</a>',
    webInstall: 'Instalar la app web',
    storesTitle: 'Apps de las tiendas',
    computerTitle: 'En tu ordenador',
    computerIntro: 'OpenTodo funciona en tu ordenador, y lo usas en el navegador en <code>localhost:8080</code>. Mientras su ventana está abierta, OpenTodo funciona; al cerrarla, OpenTodo se detiene. Tus tareas se guardan en una carpeta <code>data</code> dentro de la carpeta desde la que arranca, así que primero dale al archivo una carpeta propia.',
    computerMac: [
      'Crea una carpeta llamada <code>OpenTodo</code> en tu carpeta de inicio y mueve el archivo dentro.',
      'En Terminal:<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>En un Mac con Intel, el archivo es <code>opentodo-darwin-amd64</code>. Así solo este ordenador puede abrirlo; para dejar entrar a otros dispositivos, quita la línea <code>export</code>.',
      'El archivo no está firmado, así que macOS lo detiene la primera vez. Cierra el aviso, elige <strong>Permitir de todos modos</strong> o <strong>Abrir igualmente</strong>, según lo que aparezca, en Ajustes del Sistema → Privacidad y seguridad, y luego ejecuta otra vez la última línea y confirma.',
    ],
    computerWindows: [
      'Crea una carpeta llamada <code>OpenTodo</code> en tu carpeta de usuario, <code>%USERPROFILE%</code>, y mueve el archivo dentro.',
      'Haz doble clic en el archivo ahí. Si Windows dice que ha protegido tu PC, elige Más información y luego Ejecutar de todas formas.',
      'La primera vez, el Firewall de Windows pregunta si permite el acceso. Elige Cancelar salvo que otros dispositivos deban conectarse; este ordenador puede abrirlo igualmente.',
    ],
    computerOwner: 'Sin <code>OPENTODO_ADDR=127.0.0.1:8080</code>, otros dispositivos de la misma red también pueden abrirlo, incluso en una wifi compartida o pública, y la primera cuenta creada pasa a ser la propietaria, así que crea la tuya enseguida.',
    computerLocal: 'En Windows, para que solo este ordenador llegue a él, inícialo desde PowerShell:<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>En Windows con Arm, el archivo es <code>opentodo-windows-arm64.exe</code>. La línea <code>msg="opentodo listening"</code> muestra entonces <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Servidor y red</a>',
    computerAll: 'Todas las descargas y sumas de verificación',
    more: 'Plugins e integraciones: <a href="/developers/#integrations">Desarrolladores</a> (en inglés)',
  },
};
