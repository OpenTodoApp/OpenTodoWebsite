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
      ledeStrong: 'Una lista de tareas tranquila para tu día, tu casa y tu equipo.',
      lede: 'Planifica tu día, mantén tus proyectos en orden y comparte listas con las personas con las que vives y trabajas.',
      tryDemo: 'Probar la demo',
      getStarted: 'Consigue OpenTodo',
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
      h2: 'Tuyo, para siempre.',
      intro: 'Sin cuenta de OpenTodo y sin nube de OpenTodo. Un solo servidor para todas las personas con las que <a href="/docs/sharing/">compartes listas</a>, y puedes <a href="/docs/import-export/">irte con todo</a> cuando quieras.',
      rows: [
        { title: 'Gratis, todo', text: 'Sin planes, sin licencias por usuario, sin periodo de prueba: todas las funciones para todas las personas de tu servidor, toda la casa incluida.', link: 'Lo que cuesta' },
        { title: 'En tu servidor', text: 'Un contenedor y una carpeta de datos. Basta una Raspberry Pi o el servidor de alquiler más pequeño.', link: 'Alojarlo tú' },
        { title: 'Funciona sin conexión', text: 'Cada dispositivo guarda una copia completa. Edita en el tren; al volver, los cambios se combinan campo a campo.', link: 'Sin conexión y sincronización' },
        { title: 'Cifrado, si quieres', text: 'Con el cifrado de extremo a extremo, el texto de las tareas se cifra en tus dispositivos antes de llegar al servidor.', link: 'Cifrado' },
        { title: 'La IA en tus términos', text: 'Apagada hasta que tú la enciendas. Tu modelo, también local; el asistente propone cambios que tú apruebas, y cada cambio se puede deshacer. Tus propias herramientas de IA se conectan por MCP o con el plugin de Claude Code con un token de agente.', link: 'Cómo funciona' },
      ],
    },
    ways: {
      h2: 'Úsalo, o alójalo.',
      intro: 'OpenTodo no tiene una nube propia, así que aquí no hay nada en lo que registrarse. Más adelante puedes cambiar; tus datos van contigo.',
      use: { title: 'Úsalo', text: 'En tu móvil y tu ordenador: App Store, Google Play, Windows, Mac o el navegador. ¿Alguien tiene un servidor para ti? Abre el enlace de invitación que te envió.', cta: 'Consigue las apps' },
      run: { title: 'Alójalo', text: 'Tu propio servidor con Docker, en una Raspberry Pi o un NAS, en unos veinte minutos la primera vez, o un proveedor que lo aloja por ti.', cta: 'Aloja un servidor' },
      community: { title: 'Hecho por la comunidad', text: 'Apps que crearon para OpenTodo las personas que lo usan.', cta: 'Verlas todas', by: 'de' },
    },
    end: {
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
    version: 'Esta primera versión de la app muestra la app web dentro de un contenedor nativo, una vista web. Su calidad no es la que queremos: no se siente nativa y tiene fallos. Estamos creando una nueva versión totalmente nativa con React Native, que probablemente estará lista en una o dos semanas. Hasta entonces, esta app funciona, y la app web instalada desde tu navegador es una buena alternativa. <a href="/get/">Instalar la app web</a>',
    android: 'En Android, descarga la app de Google Play. También está disponible como APK en GitHub; para cambiar de una a otra hay que reinstalar la app. <a href="/docs/android-app/#install-the-app">Instalar la app de Android</a>',
    webTitle: 'La app web',
    webIntro: 'Hasta que las apps nativas estén listas, es la forma que recomendamos en móviles y ordenadores. Es la app completa, instalada desde el navegador: funciona sin conexión, se sincroniza y se actualiza sola. <a href="/docs/install-app/">Instalar la app</a>',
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
