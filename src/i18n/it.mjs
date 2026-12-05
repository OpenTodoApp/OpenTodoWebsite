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
      ledeStrong: 'Una lista di attività tranquilla per la tua giornata, la tua casa e il tuo team.',
      lede: 'Pianifica la giornata, tieni in ordine i progetti e condividi le liste con le persone con cui vivi e lavori.',
      tryDemo: 'Prova la demo',
      getStarted: 'Ottieni OpenTodo',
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
      h2: 'Tuo, per sempre.',
      intro: 'Nessun account OpenTodo e nessun cloud OpenTodo. Un solo server per tutte le persone con cui <a href="/docs/sharing/">condividi le liste</a>, e puoi <a href="/docs/import-export/">andartene con tutto</a> quando vuoi.',
      rows: [
        { title: 'Gratis, tutto quanto', text: 'Niente piani, niente posti, niente prova: ogni funzione per chiunque sia sul tuo server, tutta la famiglia compresa.', link: 'Quanto costa' },
        { title: 'Sul tuo server', text: 'Un container e una cartella di dati. Basta un Raspberry Pi o il più piccolo server a noleggio.', link: 'Installazione' },
        { title: 'Funziona offline', text: 'Ogni dispositivo tiene una copia completa. Modifica in treno; al ritorno le modifiche si uniscono campo per campo.', link: 'Offline e sincronizzazione' },
        { title: 'Cifrato, se vuoi', text: 'Con la cifratura end-to-end il testo delle attività viene cifrato sui tuoi dispositivi prima di arrivare al server.', link: 'Cifratura' },
        { title: 'L\'IA alle tue condizioni', text: 'Spenta finché non la accendi tu. Il tuo modello, anche in locale; l\'assistente propone modifiche che approvi tu, e ogni modifica si può annullare. I tuoi strumenti di IA si collegano tramite MCP o il plugin per Claude Code con un token da agente.', link: 'Come funziona' },
      ],
    },
    ways: {
      h2: 'Usalo, o gestiscilo.',
      intro: 'OpenTodo non ha un cloud suo, quindi qui non c\'è niente a cui iscriversi. Più avanti puoi cambiare; i tuoi dati vengono con te.',
      use: { title: 'Usalo', text: 'Su telefono e computer: App Store, Google Play, Windows, Mac o il browser. Qualcuno gestisce un server per te? Apri il link di invito che ti ha mandato.', cta: 'Scarica le app' },
      run: { title: 'Gestiscilo', text: 'Il tuo server con Docker, su un Raspberry Pi o un NAS, in circa venti minuti la prima volta, oppure un servizio che lo gestisce per te.', cta: 'Gestisci un server' },
      community: { title: 'Fatto dalla community', text: 'App create per OpenTodo da chi lo usa ogni giorno.', cta: 'Vedile tutte', by: 'di' },
    },
    end: {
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
    version: 'Questa prima versione dell’app mostra l’app web dentro un guscio nativo, una web view. La qualità non è quella che vogliamo: non sembra un’app nativa e ha dei difetti. Stiamo costruendo una nuova versione completamente nativa con React Native, probabilmente pronta tra una o due settimane. Fino ad allora questa app funziona, e l’app web installata dal browser è una buona alternativa. <a href="/get/">Installa l’app web</a>',
    android: 'Su Android, scarica l’app da Google Play. È disponibile anche come APK su GitHub; per passare dall’una all’altra bisogna reinstallare l’app. <a href="/docs/android-app/#install-the-app">Installa l’app Android</a>',
    webTitle: 'L’app web',
    webIntro: 'Finché le app native non sono pronte, è il modo che consigliamo su telefoni e computer. È l’app completa, installata dal browser: funziona offline, si sincronizza e si aggiorna da sola. <a href="/docs/install-app/">Installare l’app</a>',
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
