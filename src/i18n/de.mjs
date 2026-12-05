// German (website-languages). Informal "du", as the app's own German does.
// `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: 'Diese Seite ist auf Deutsch, und die App ist es auch: Die Sprache stellst du in ihren Einstellungen ein, und die Schnelleingabe versteht Daten und Zeiten auf Deutsch. Der Rest dieser Website und die Dokumentation sind auf Englisch.',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 Minuten, um OpenTodo mitzugestalten. Anonym, ohne Konto.', link: 'Zur Umfrage (auf Englisch)', close: 'Umfrage ausblenden' },
  },
  home: {
    title: 'OpenTodo · Eine ruhige Aufgabenliste auf deinem eigenen Server',
    description: 'OpenTodo ist eine freie, quelloffene Aufgabenliste, die du auf deinem eigenen Server betreibst: Heute sagt dir, was zählt, {count} Funktionen ohne Bezahlstufe, offline auf jedem Gerät, geteilt mit den Menschen, mit denen du lebst und arbeitest, und KI nur zu deinen Bedingungen.',
    hero: {
      eyebrow: 'Frei und quelloffen · {licence}',
      say: 'Drei Dinge zählen heute.',
      late: 'Zwei Aufgaben sind spät dran,',
      soft: 'Montag ist schon voll, und Mia hat auf deine Frage zur Reise geantwortet.',
      caption: 'So beginnt Heute in OpenTodo: ein Satz darüber, was auffällt, berechnet auf deinem Gerät.',
      ledeStrong: 'Eine ruhige Aufgabenliste für deinen Tag, dein Zuhause und dein Team.',
      lede: 'Plane deinen Tag, halte Projekte in Ordnung und teile Listen mit den Menschen, mit denen du lebst und arbeitest.',
      tryDemo: 'Demo ausprobieren',
      getStarted: 'OpenTodo holen',
      alt: 'Die Ansicht Heute in OpenTodo: der Satz über den Tag unter dem Titel, darunter die Aufgaben in je einer Zeile, mit Datum, Projekt und Labels in bündigen Spalten.',
    },
    day: {
      h2: 'Dein Tag, deine Projekte, ein ruhiger Bildschirm.',
      rows: [
        { title: 'Heute sagt, was zählt', text: 'Ein Satz unter dem Datum nennt, was spät dran ist, was voll ist und wer geantwortet hat, und jeder Teil öffnet, was er nennt. Dein Gerät ermittelt das selbst, offline und ohne KI.', prop: 'Heute, Demnächst' },
        { title: 'Tipp es, wie du es sagst', text: '„Klempner anrufen Freitag 10 Uhr #Zuhause p1“ wird eine Aufgabe mit Datum, Projekt und Priorität, in {quickAdd} Sprachen.', prop: 'Überall' },
        { title: 'Projekte als Liste, Board oder Zeitleiste', text: 'Abschnitte, Fristen und Fortschritt auf einen Blick. Teile ein Projekt und weise seine Aufgaben den Menschen darin zu.', prop: 'Projekte' },
      ],
      quickAlt: 'Die Schnelleingabe zeigt Datum, Projekt, Label und Priorität, die sie in einer getippten Zeile erkannt hat.',
      quickCaption: 'Die Schnelleingabe zeigt, was sie verstanden hat.',
      boardAlt: 'Ein geteiltes Projekt als Board mit den Spalten Backlog, This week und Review.',
      boardCaption: 'Ein geteiltes Projekt als Board.',
    },
    themes: { title: "Mach es zu deinem.", text: "Wähle ein Theme aus der Bibliothek oder gestalte dein eigenes unter Einstellungen › Darstellung.", link: "Themes ansehen" },
    yours: {
      h2: 'Deins, auf Dauer.',
      intro: 'Kein OpenTodo-Konto und keine OpenTodo-Cloud. Ein Server für alle, mit denen du <a href="/docs/sharing/">Listen teilst</a>, und du kannst jederzeit <a href="/docs/import-export/">mit allem gehen</a>.',
      rows: [
        { title: 'Kostenlos, alles davon', text: 'Keine Stufen, keine Plätze, keine Testphase: jede Funktion für alle auf deinem Server, der ganze Haushalt eingeschlossen.', link: 'Was es kostet' },
        { title: 'Auf deinem Server', text: 'Ein Container und ein Datenordner. Ein Raspberry Pi oder der kleinste Mietserver reicht.', link: 'Selbst betreiben' },
        { title: 'Funktioniert offline', text: 'Jedes Gerät hat eine vollständige Kopie. Bearbeite im Zug; zurück im Netz werden die Änderungen Feld für Feld zusammengeführt.', link: 'Offline und Sync' },
        { title: 'Verschlüsselt, wenn du willst', text: 'Mit Ende-zu-Ende-Verschlüsselung wird der Text deiner Aufgaben auf deinen Geräten verschlüsselt, bevor er den Server erreicht.', link: 'Verschlüsselung' },
        { title: 'KI zu deinen Bedingungen', text: 'Aus, bis du sie einschaltest. Dein Modell, auch ein lokales; der Assistent schlägt Änderungen vor, die du bestätigst, und jede Änderung lässt sich rückgängig machen. Deine eigenen KI-Werkzeuge verbinden sich über MCP oder das Claude-Code-Plugin mit einem Agenten-Token.', link: 'So funktioniert es' },
      ],
    },
    ways: {
      h2: 'Nutzen oder betreiben.',
      intro: 'OpenTodo hat keine eigene Cloud, hier gibt es also nichts, wofür du dich anmelden müsstest. Du kannst später wechseln; deine Daten kommen mit.',
      use: { title: 'Nutzen', text: 'Auf Handy und Computer: App Store, Google Play, Windows, Mac oder der Browser. Jemand betreibt einen Server für dich? Öffne den Einladungslink, den du bekommen hast.', cta: 'Apps holen' },
      run: { title: 'Betreiben', text: 'Dein eigener Server mit Docker, auf einem Raspberry Pi oder einem NAS, beim ersten Mal in etwa zwanzig Minuten, oder ein Anbieter, der ihn für dich betreibt.', cta: 'Server betreiben' },
      community: { title: 'Von der Community gemacht', text: 'Apps, die Menschen für OpenTodo gebaut haben, die es selbst nutzen.', cta: 'Alle ansehen', by: 'von' },
    },
    end: {
      news: 'Neuigkeiten, Releases und wie es entsteht',
      allPosts: 'Alle Beiträge',
      star: 'OpenTodo auf GitHub einen Stern geben',
      support: 'OpenTodo unterstützen',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'OpenTodo-Apps',
    description: 'Installiere OpenTodo aus dem Browser auf jedem Smartphone oder Computer, oder hol es dir aus dem App Store oder von Google Play. Die Aufnahme in F-Droid ist beantragt.',
    fdroid: 'Aufnahme beantragt',
    version: 'Diese erste Version der App zeigt die Web-App in einer nativen Hülle, einer Web-Ansicht. Sie hat noch nicht die Qualität, die wir wollen: Sie fühlt sich nicht nativ an und hat Macken. Wir bauen eine neue, vollständig native Version mit React Native, die voraussichtlich in ein bis zwei Wochen fertig ist. Bis dahin funktioniert diese App, und die im Browser installierte Web-App ist eine gute Alternative. <a href="/de/get/">Web-App installieren</a>',
    android: 'Unter Android holst du dir die App von Google Play. Es gibt sie auch als APK auf GitHub; wer zwischen beiden wechselt, installiert die App neu. <a href="/docs/android-app/#install-the-app">Android-App installieren</a>',
    webTitle: 'Die Web-App',
    webIntro: 'Bis die nativen Apps fertig sind, empfehlen wir diesen Weg auf Smartphones und Computern. Es ist die vollständige App, aus dem Browser installiert: Sie funktioniert offline, synchronisiert und aktualisiert sich selbst. <a href="/docs/install-app/">Die App installieren</a>',
    webIos: '<strong>iPhone und iPad</strong>: In Safari auf Teilen tippen, dann Zum Home-Bildschirm.',
    webAndroid: '<strong>Android</strong>: In Chrome das Menü öffnen und App installieren tippen.',
    webDesktop: '<strong>Computer</strong>: In Chrome oder Edge auf das Installationssymbol in der Adressleiste klicken.',
    webPush: 'Erinnerungen kommen als Push-Benachrichtigungen, wo der Browser es erlaubt. Auf iPhone und iPad braucht das iOS 16.4 oder neuer und die installierte App. <a href="/docs/push-notifications/">Push-Benachrichtigungen</a>',
    webInstall: 'Web-App installieren',
    storesTitle: 'Apps aus den Stores',
    computerTitle: 'Auf deinem Computer',
    computerIntro: 'OpenTodo läuft auf deinem Computer, und du nutzt es im Browser unter <code>localhost:8080</code>. Solange sein Fenster offen ist, läuft OpenTodo; schließt du es, stoppt OpenTodo. Deine Aufgaben liegen in einem Ordner <code>data</code> in dem Ordner, in dem es startet. Gib der Datei deshalb zuerst einen eigenen Ordner.',
    computerMac: [
      'Lege in deinem Benutzerordner einen Ordner <code>OpenTodo</code> an und bewege die Datei hinein.',
      'Im Terminal:<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>Auf einem Mac mit Intel heißt die Datei <code>opentodo-darwin-amd64</code>. So erreicht nur dieser Computer OpenTodo; sollen andere Geräte es öffnen können, lass die Zeile mit <code>export</code> weg.',
      'Die Datei ist nicht signiert, deshalb stoppt macOS sie beim ersten Mal. Schließe die Meldung, wähle unter Systemeinstellungen → Datenschutz &amp; Sicherheit <strong>Dennoch erlauben</strong> oder <strong>Dennoch öffnen</strong>, je nachdem, was dort steht, führe dann die letzte Zeile erneut aus und bestätige.',
    ],
    computerWindows: [
      'Lege in deinem Benutzerordner, <code>%USERPROFILE%</code>, einen Ordner <code>OpenTodo</code> an und verschiebe die Datei hinein.',
      'Doppelklicke die Datei dort. Meldet Windows, dass es den PC geschützt hat, wähle Weitere Informationen, dann Trotzdem ausführen.',
      'Beim ersten Mal fragt die Windows-Firewall, ob sie den Zugriff zulassen soll. Wähle Abbrechen, außer andere Geräte sollen sich verbinden; dieser Computer kann es trotzdem öffnen.',
    ],
    computerOwner: 'Ohne <code>OPENTODO_ADDR=127.0.0.1:8080</code> können auch andere Geräte im selben Netzwerk es öffnen, auch in einem geteilten oder öffentlichen WLAN, und das erste angelegte Konto wird zum Eigentümer. Lege deines also gleich an.',
    computerLocal: 'Damit unter Windows nur dieser Computer es erreicht, starte es stattdessen in PowerShell:<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>Auf Windows mit Arm heißt die Datei <code>opentodo-windows-arm64.exe</code>. Die Zeile <code>msg="opentodo listening"</code> zeigt dann <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Server und Netzwerk</a>',
    computerAll: 'Alle Downloads und Prüfsummen',
    more: 'Plugins und Integrationen: <a href="/developers/#integrations">Entwickler</a> (auf Englisch)',
  },
};
