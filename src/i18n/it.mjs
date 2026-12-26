// Italian (website-languages). Informal "tu", as the app's own Italian does.
// `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: 'Questa pagina è in italiano, e anche l\'app lo è: la lingua si sceglie nelle sue impostazioni, e l\'inserimento rapido capisce date e orari in italiano. Il resto di questo sito e la documentazione sono in inglese.',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 minuti per aiutare a dare forma a OpenTodo. Anonimo, senza account.', link: 'Rispondi al sondaggio (in inglese)', close: 'Nascondi il sondaggio' },
  },
  home: {
    title: 'OpenTodo · Una lista di cose da fare tranquilla, sul tuo server',
    description: 'OpenTodo è una lista di cose da fare libera e open source che fai girare sul tuo server: Oggi ti dice cosa conta, {count} funzioni senza piani a pagamento, offline su ogni dispositivo, condivisa con le persone con cui vivi e lavori, e l\'IA solo alle tue condizioni.',
    hero: {
      eyebrow: 'Libero e open source · {licence}',
      say: 'Oggi contano tre cose.',
      late: 'Due attività sono in ritardo,',
      soft: 'lunedì è già pieno e Mia ha risposto alla tua domanda sul viaggio.',
      caption: 'Così si apre Oggi in OpenTodo: una frase su ciò che conta, calcolata sul tuo dispositivo.',
      ledeStrongHtml: 'Una lista di attività tranquilla <span class="accent">per la tua giornata, la tua casa e il tuo team.</span>',
      lede: "Gratis e open source. Telefono e computer restano sincronizzati tramite un server che tieni a casa, o che affitti da {price} al mese.",
      tryDemo: 'Prova la demo',
      getStarted: "Inizia",
      alt: 'La vista Oggi di OpenTodo: la frase sulla giornata sotto il titolo, poi le attività, una per riga, con date, progetti ed etichette in colonne allineate.',
    },
    day: {
      h2: 'La tua giornata, i tuoi progetti, una schermata tranquilla.',
      rows: [
        { title: 'Oggi ti dice cosa conta', text: 'Una frase sotto la data dice cosa è in ritardo, cosa è al completo e chi ha risposto, e ogni parte apre ciò che nomina. La calcola il tuo dispositivo, anche offline, senza IA.', prop: 'Oggi, In programma' },
        { title: 'Scrivilo come lo diresti', text: '«Chiamare l\'idraulico venerdì alle 10 #Casa p1» diventa un\'attività con data, progetto e priorità, in {quickAdd} lingue.', prop: 'Ovunque' },
        { title: 'Progetti come elenco, bacheca o cronologia', text: 'Sezioni, scadenze e avanzamento a colpo d\'occhio. Condividi un progetto e assegna le attività alle persone che ne fanno parte.', prop: 'Progetti' },
      ],
      quickAlt: 'L\'aggiunta rapida che elenca la data, il progetto, l\'etichetta e la priorità che ha riconosciuto in una riga scritta.',
      quickCaption: 'L\'aggiunta rapida mostra cosa ha capito.',
      boardAlt: 'Un progetto condiviso come bacheca, con le colonne Backlog, This week e Review.',
      boardCaption: 'Un progetto condiviso come bacheca.',
    },
    themes: { title: "Fallo tuo.", text: "Scegli un tema dalla libreria, o crea il tuo in Impostazioni › Aspetto.", link: "Sfoglia i temi" },
    yours: {
      rows: [
        { title: 'Gratis, tutto quanto', text: 'Niente piani, niente posti, niente prova: ogni funzione per chiunque sia sul tuo server, tutta la famiglia compresa.', link: 'Quanto costa' },
        { title: 'Sul tuo server', text: 'Un container e una cartella di dati. Basta un Raspberry Pi o il più piccolo server a noleggio.', link: 'Installazione' },
        { title: 'Funziona offline', text: 'Ogni dispositivo tiene una copia completa. Modifica in treno; al ritorno le modifiche si uniscono campo per campo.', link: 'Offline e sincronizzazione' },
        { title: 'Cifrato, se vuoi', text: 'Con la cifratura end-to-end il testo delle attività viene cifrato sui tuoi dispositivi prima di arrivare al server.', link: 'Cifratura' },
        { title: 'L\'IA alle tue condizioni', text: 'Spenta finché non la accendi tu. Il tuo modello, anche in locale; l\'assistente propone modifiche che approvi tu, e ogni modifica si può annullare. I tuoi strumenti di IA si collegano tramite MCP o il plugin per Claude Code con un token da agente.', link: 'Come funziona' },
      ],
    },
    how: {
      "h2": "Come funziona OpenTodo.",
      "intro": "Ogni tuo dispositivo tiene una copia completa delle attività e funziona offline. Un server li tiene allineati e conserva il backup. Non c’è un cloud OpenTodo: il server è tuo.",
      "mapLabel": "Telefono, computer e browser tengono ciascuno una copia e si sincronizzano tramite il tuo server.",
      "devices": [
        {
          "title": "Telefono",
          "text": "Funziona offline"
        },
        {
          "title": "Computer",
          "text": "Funziona offline"
        },
        {
          "title": "Browser",
          "text": "Ovunque accedi"
        }
      ],
      "sync": "sync",
      "server": {
        "title": "Il tuo server",
        "text": "Tiene aggiornati tutti i dispositivi, fa i backup e custodisce le liste che condividi."
      },
      "whereTitle": "Dove gira il tuo server",
      "home": {
        "price": "Gratis",
        "title": "A casa",
        "text": "Docker, un Raspberry Pi, un NAS o il computer che stai usando. Circa venti minuti la prima volta.",
        "cta": "Gestiscilo tu"
      },
      "hosted": {
        "price": "Da {price} al mese",
        "title": "Gestito per te",
        "text": "Un servizio lo fa girare per te, con HTTPS e aggiornamenti già pensati.",
        "cta": "Confronta i servizi"
      },
      "invited": {
        "price": "Gratis per te",
        "title": "Ti hanno invitato",
        "text": "Qualcuno gestisce un server per la tua casa o il tuo team? Apri il link che ti ha mandato, poi scarica l’app per telefono, Windows o Mac, o usa il browser.",
        "cta": "Scarica le app"
      },
      "faqTitle": "Domande comuni",
      "faq": [
        {
          "q": "È davvero gratis? Serve un account?",
          "a": "Sì, tutto quanto, open source con licenza AGPL. Non c’è un account né un cloud OpenTodo: accedi al tuo server, e puoi <a href=\"/docs/import-export/\">andartene con tutto</a> quando vuoi."
        },
        {
          "q": "Serve un server? Posso usarlo su un solo computer?",
          "a": "Le app si sincronizzano tramite un server, e OpenTodo è un solo piccolo programma. Può girare sul computer che stai usando, su un Raspberry Pi o un NAS a casa, o presso un servizio da {price} al mese. <a href=\"/get/run/\">Dove farlo girare</a>"
        },
        {
          "q": "Si sincronizza tra telefono e computer?",
          "a": "Sì, tramite il tuo server, senza nessun cloud da configurare. Un’attività aggiunta sul telefono compare sul portatile in pochi secondi, se sono entrambi online. <a href=\"/docs/offline-and-sync/\">Offline e sincronizzazione</a>"
        },
        {
          "q": "Funziona offline?",
          "a": "Sì. Aggiungi, completa e modifica senza rete; le modifiche partono appena torni online. Poche cose hanno bisogno del server, come invitare persone. <a href=\"/docs/offline-and-sync/#working-offline\">Lavorare offline</a>"
        },
        {
          "q": "Perché sulla rete di casa non si installa e non va offline?",
          "a": "I browser installano un’app e la tengono offline solo su un indirizzo sicuro: https://, oppure localhost sul computer del server. Un semplice indirizzo http:// nella tua rete funziona solo online. Dai al server un indirizzo https, per esempio con Tailscale. <a href=\"/docs/self-hosting/docker/#one-address-at-home-and-over-tailscale\">Un indirizzo a casa e con Tailscale</a>"
        },
        {
          "q": "Posso condividere le liste con la famiglia o il team?",
          "a": "Sì. Invita le persone sul tuo server, condividi un progetto e assegna le sue attività; tutti usano lo stesso server. <a href=\"/docs/sharing/\">Condivisione</a>"
        }
      ]
    },
    ways: {
      family: { tag: "Nuovo", text: "Un'app per la casa e per chi ci vive, sul tuo OpenTodo.", link: "Scoprila" },
      community: { title: 'Fatto dalla community', text: 'App create per OpenTodo da chi lo usa ogni giorno.', cta: 'Vedile tutte', by: 'di' },
    },
    end: {
      needs: 'Che cosa vorresti sistemare?',
      news: 'Novità, versioni e come è fatto',
      allPosts: 'Tutti gli articoli',
      star: 'Metti una stella a OpenTodo su GitHub',
      support: 'Sostieni OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'App',
    description: 'Installa OpenTodo dal browser su qualsiasi telefono o computer, oppure scaricalo dall’App Store o da Google Play. L’inclusione in F-Droid è stata richiesta.',
    fdroid: 'Inclusione richiesta',
    version: 'Le app per il telefono disegnano in modo nativo le schermate che usi ogni giorno, come Oggi e le tue liste, e aggiungono ciò che solo un’app sa fare: promemoria senza servizio push, widget, il menu di condivisione, lo sblocco con Face ID o impronta, e su iPhone Siri, Comandi rapidi e un’app per Apple Watch. Le altre pagine sono la stessa app web che installi dal browser. <a href="/docs/ios-app/">L’app iOS</a> · <a href="/docs/android-app/">L’app Android</a>',
    android: 'Su Android, scarica l’app da Google Play. È disponibile anche come APK su GitHub; per passare dall’una all’altra bisogna reinstallare l’app. <a href="/docs/android-app/#install-the-app">Installa l’app Android</a>',
    webTitle: 'L’app web',
    webIntro: 'L’app completa, installata dal browser su qualsiasi telefono o computer: funziona offline, si sincronizza e si aggiorna da sola. <a href="/docs/install-app/">Installare l’app</a>',
    webIos: '<strong>iPhone e iPad</strong>: in Safari tocca Condividi, poi Aggiungi alla schermata Home.',
    webAndroid: '<strong>Android</strong>: in Chrome apri il menu e tocca Installa app.',
    webDesktop: '<strong>Computer</strong>: in Chrome o Edge fai clic sull’icona di installazione nella barra degli indirizzi.',
    webPush: 'I promemoria arrivano come notifiche push dove il browser lo permette. Su iPhone e iPad servono iOS 16.4 o successivo e l’app installata. <a href="/docs/push-notifications/">Notifiche push</a>',
    webInstall: 'Installa l’app web',
    storesTitle: 'App negli store',
    computerTitle: 'Sul tuo computer',
    computerIntro: 'OpenTodo gira sul tuo computer, e lo usi nel browser all’indirizzo <code>localhost:8080</code>. Finché la sua finestra è aperta, OpenTodo è in esecuzione; chiuderla ferma OpenTodo. Le tue attività restano in una cartella <code>data</code> dentro la cartella da cui parte, quindi prima dai al file una cartella tutta sua.',
    computerMac: [
      'Crea una cartella chiamata <code>OpenTodo</code> nella tua cartella Inizio e spostaci dentro il file.',
      'Nel Terminale:<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>Su un Mac con Intel il file è <code>opentodo-darwin-amd64</code>. Così solo questo computer può aprirlo; per far entrare altri dispositivi, togli la riga <code>export</code>.',
      'Il file non è firmato, quindi macOS lo blocca la prima volta. Chiudi il messaggio, scegli <strong>Consenti comunque</strong> o <strong>Apri comunque</strong>, quello che compare, in Impostazioni di Sistema → Privacy e sicurezza, poi esegui di nuovo l’ultima riga e conferma.',
    ],
    computerWindows: [
      'Crea una cartella chiamata <code>OpenTodo</code> nella tua cartella utente, <code>%USERPROFILE%</code>, e spostaci dentro il file.',
      'Fai doppio clic sul file lì. Se Windows dice di aver protetto il PC, scegli Ulteriori informazioni, poi Esegui comunque.',
      'La prima volta, Windows Firewall chiede se consentire l’accesso. Scegli Annulla, a meno che altri dispositivi non debbano collegarsi; questo computer può aprirlo comunque.',
    ],
    computerOwner: 'Senza <code>OPENTODO_ADDR=127.0.0.1:8080</code>, anche gli altri dispositivi della stessa rete possono aprirlo, anche su un Wi-Fi condiviso o pubblico, e il primo account creato ne diventa il proprietario: crea subito il tuo.',
    computerLocal: 'Su Windows, per tenerlo solo su questo computer, avvialo invece da PowerShell:<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>Su Windows con Arm il file è <code>opentodo-windows-arm64.exe</code>. La riga <code>msg="opentodo listening"</code> mostra allora <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Server e rete</a>',
    computerAll: 'Tutti i download e i checksum',
    more: 'Plugin e integrazioni: <a href="/developers/#integrations">Sviluppatori</a> (in inglese)',
  },
};
