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
      ledeStrongHtml: 'Eine ruhige Aufgabenliste <span class="accent">für deinen Tag, dein Zuhause und dein Team.</span>',
      lede: "Kostenlos und Open Source. Handy und Computer bleiben synchron über einen Server, den du zu Hause betreibst oder ab {price} im Monat mietest.",
      tryDemo: 'Demo ausprobieren',
      getStarted: "Loslegen",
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
      rows: [
        { title: 'Kostenlos, alles davon', text: 'Keine Stufen, keine Plätze, keine Testphase: jede Funktion für alle auf deinem Server, der ganze Haushalt eingeschlossen.', link: 'Was es kostet' },
        { title: 'Auf deinem Server', text: 'Ein Container und ein Datenordner. Ein Raspberry Pi oder der kleinste Mietserver reicht.', link: 'Selbst betreiben' },
        { title: 'Funktioniert offline', text: 'Jedes Gerät hat eine vollständige Kopie. Bearbeite im Zug; zurück im Netz werden die Änderungen Feld für Feld zusammengeführt.', link: 'Offline und Sync' },
        { title: 'Verschlüsselt, wenn du willst', text: 'Mit Ende-zu-Ende-Verschlüsselung wird der Text deiner Aufgaben auf deinen Geräten verschlüsselt, bevor er den Server erreicht.', link: 'Verschlüsselung' },
        { title: 'KI zu deinen Bedingungen', text: 'Aus, bis du sie einschaltest. Dein Modell, auch ein lokales; der Assistent schlägt Änderungen vor, die du bestätigst, und jede Änderung lässt sich rückgängig machen. Deine eigenen KI-Werkzeuge verbinden sich über MCP oder das Claude-Code-Plugin mit einem Agenten-Token.', link: 'So funktioniert es' },
      ],
    },
    how: {
      "h2": "So funktioniert OpenTodo.",
      "intro": "Jedes Gerät hat eine vollständige Kopie deiner Aufgaben und funktioniert offline. Ein Server hält sie auf Stand und bewahrt das Backup. Es gibt keine OpenTodo-Cloud: Der Server gehört dir.",
      "mapLabel": "Handy, Computer und Browser haben je eine Kopie und synchronisieren über deinen Server.",
      "devices": [
        {
          "title": "Handy",
          "text": "Funktioniert offline"
        },
        {
          "title": "Computer",
          "text": "Funktioniert offline"
        },
        {
          "title": "Browser",
          "text": "Überall, wo du dich anmeldest"
        }
      ],
      "sync": "Sync",
      "server": {
        "title": "Dein Server",
        "text": "Hält jedes Gerät aktuell, macht Backups und bewahrt die Listen, die du teilst."
      },
      "whereTitle": "Wo dein Server läuft",
      "home": {
        "price": "Kostenlos",
        "title": "Zu Hause",
        "text": "Docker, ein Raspberry Pi, ein NAS oder der Computer, an dem du sitzt. Beim ersten Mal etwa zwanzig Minuten.",
        "cta": "Selbst betreiben"
      },
      "hosted": {
        "price": "Ab {price} im Monat",
        "title": "Für dich betrieben",
        "text": "Ein Anbieter betreibt ihn für dich, mit HTTPS und Updates.",
        "cta": "Anbieter vergleichen"
      },
      "invited": {
        "price": "Kostenlos für dich",
        "title": "Du wurdest eingeladen",
        "text": "Jemand betreibt einen Server für deinen Haushalt oder dein Team? Öffne den Link, den du bekommen hast, und hol dir die App für Handy, Windows oder Mac, oder nutze den Browser.",
        "cta": "Apps holen"
      },
      "faqTitle": "Häufige Fragen",
      "faq": [
        {
          "q": "Ist es wirklich kostenlos? Brauche ich ein Konto?",
          "a": "Ja, alles davon, Open Source unter der AGPL. Es gibt kein OpenTodo-Konto und keine OpenTodo-Cloud: Du meldest dich bei deinem eigenen Server an und kannst jederzeit <a href=\"/docs/import-export/\">mit allem gehen</a>."
        },
        {
          "q": "Brauche ich einen Server? Geht es auf einem Computer?",
          "a": "Die Apps synchronisieren über einen Server, und OpenTodo ist ein einziges kleines Programm. Es läuft auf dem Computer, den du gerade nutzt, auf einem Raspberry Pi oder NAS zu Hause oder bei einem Anbieter ab {price} im Monat. <a href=\"/get/run/\">Wo es laufen kann</a>"
        },
        {
          "q": "Synchronisiert es zwischen Handy und Computer?",
          "a": "Ja, über deinen Server, ohne Cloud-Speicher, den du einrichten müsstest. Eine Aufgabe vom Handy erscheint in Sekunden auf dem Laptop, wenn beide online sind. <a href=\"/docs/offline-and-sync/\">Offline und Sync</a>"
        },
        {
          "q": "Funktioniert es offline?",
          "a": "Ja. Aufgaben anlegen, abhaken und bearbeiten geht ohne Netz; die Änderungen gehen raus, sobald du wieder online bist. Ein paar Dinge brauchen den Server, etwa Leute einladen. <a href=\"/docs/offline-and-sync/#working-offline\">Offline arbeiten</a>"
        },
        {
          "q": "Warum klappen Installation und Offline im Heimnetz nicht?",
          "a": "Browser installieren eine App und halten sie nur unter einer sicheren Adresse offline bereit: https:// oder localhost auf dem Computer des Servers. Eine einfache http://-Adresse im Heimnetz funktioniert nur online. Gib dem Server eine https-Adresse, zum Beispiel mit Tailscale. <a href=\"/docs/self-hosting/docker/#one-address-at-home-and-over-tailscale\">Eine Adresse zu Hause und über Tailscale</a>"
        },
        {
          "q": "Kann ich Listen mit Familie oder Team teilen?",
          "a": "Ja. Lade Leute auf deinen Server ein, teile ein Projekt und weise seine Aufgaben zu; alle nutzen denselben Server. <a href=\"/docs/sharing/\">Teilen</a>"
        }
      ]
    },
    ways: {
      family: { tag: "Neu", text: "Eine App für den Haushalt und alle, die darin leben, auf deinem OpenTodo.", link: "Ansehen" },
      community: { title: 'Von der Community gemacht', text: 'Apps, die Menschen für OpenTodo gebaut haben, die es selbst nutzen.', cta: 'Alle ansehen', by: 'von' },
    },
    end: {
      needs: 'Was möchtest du in den Griff bekommen?',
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
    version: 'Die Apps für das Smartphone zeichnen die Bildschirme, die du jeden Tag nutzt, nativ, etwa Heute und deine Listen, und bringen, was nur eine App kann: Erinnerungen ohne Push-Dienst, Widgets, das Teilen-Menü, Entsperren mit Face ID oder Fingerabdruck, und auf dem iPhone Siri, Kurzbefehle und eine App für die Apple Watch. Alle anderen Seiten sind dieselbe Web-App, die du aus dem Browser installierst. <a href="/docs/ios-app/">Die iOS-App</a> · <a href="/docs/android-app/">Die Android-App</a>',
    android: 'Unter Android holst du dir die App von Google Play. Es gibt sie auch als APK auf GitHub; wer zwischen beiden wechselt, installiert die App neu. <a href="/docs/android-app/#install-the-app">Android-App installieren</a>',
    webTitle: 'Die Web-App',
    webIntro: 'Die vollständige App, aus dem Browser auf jedem Smartphone oder Computer installiert: Sie funktioniert offline, synchronisiert und aktualisiert sich selbst. <a href="/docs/install-app/">Die App installieren</a>',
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
