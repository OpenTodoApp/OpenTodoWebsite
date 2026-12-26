// Dutch (website-languages, dutch-site). Informal "je", as the app's own Dutch does, and the
// app's words (Vandaag, Binnenkort, Snelle invoer). Published with the first release whose
// language docs list Nederlands. `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: 'Deze pagina is in het Nederlands, en de app ook: je kiest de taal in de instellingen, en de snelle invoer begrijpt datums en tijden in het Nederlands. De rest van deze website en de documentatie zijn in het Engels.',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 minuten om OpenTodo mee vorm te geven. Anoniem, zonder account.', link: 'Doe mee aan de enquête (in het Engels)', close: 'Enquête verbergen' },
  },
  home: {
    title: 'OpenTodo · Een rustige takenlijst op je eigen server',
    description: 'Een gratis, opensource takenlijst die je zelf host: offline op elk apparaat, synchronisatie via CalDAV, gedeelde lijsten, {count} functies en geen betaalde versie.',
    hero: {
      eyebrow: 'Gratis en opensource · {licence}',
      say: 'Drie dingen doen er vandaag toe.',
      late: 'Twee taken zijn te laat,',
      soft: 'maandag zit al vol, en Mia heeft je vraag over de reis beantwoord.',
      caption: 'Zo begint Vandaag in OpenTodo: één zin over wat opvalt, berekend op je eigen apparaat.',
      ledeStrongHtml: 'Een rustige takenlijst <span class="accent">voor je dag, je huis en je team.</span>',
      lede: "Gratis en open source. Je telefoon en computer blijven gesynchroniseerd via een server die je thuis draait, of huurt vanaf {price} per maand.",
      tryDemo: 'Probeer de demo',
      getStarted: "Aan de slag",
      alt: 'Vandaag in OpenTodo: de zin over de dag onder de titel, daaronder de taken op één regel elk, met hun datum, project en labels in uitgelijnde kolommen.',
    },
    day: {
      h2: 'Je dag, je projecten, één rustig scherm.',
      rows: [
        { title: 'Vandaag zegt wat ertoe doet', text: 'Eén zin onder de datum noemt wat te laat is, wat vol zit en wie heeft geantwoord, en elk deel opent wat het noemt. Je apparaat berekent het zelf, offline en zonder AI.', prop: 'Vandaag, Binnenkort' },
        { title: 'Typ het zoals je het zegt', text: '„Loodgieter bellen vrijdag 10 uur #Thuis p1” wordt een taak met datum, project en prioriteit, in {quickAdd} talen.', prop: 'Overal' },
        { title: 'Projecten als lijst, bord of tijdlijn', text: 'Secties, deadlines en voortgang in één oogopslag. Deel een project en wijs de taken toe aan de mensen erin.', prop: 'Projecten' },
      ],
      quickAlt: 'De snelle invoer toont de datum, het project, het label en de prioriteit die hij in een getypte regel herkende.',
      quickCaption: 'De snelle invoer laat zien wat hij begreep.',
      boardAlt: 'Een gedeeld project als bord met de kolommen Backlog, This week en Review.',
      boardCaption: 'Een gedeeld project als bord.',
    },
    themes: { title: "Maak het van jou.", text: "Kies een thema uit de bibliotheek, of maak je eigen thema in Instellingen › Weergave.", link: "Thema's bekijken" },
    yours: {
      rows: [
        { title: 'Gratis, helemaal', text: 'Geen niveaus, geen licenties per persoon, geen proefperiode: elke functie voor iedereen op je server, het hele huishouden inbegrepen.', link: 'Wat het kost' },
        { title: 'Op je eigen server', text: 'Eén container en één map met gegevens. Een Raspberry Pi of de kleinste gehuurde server is genoeg.', link: 'Zelf hosten' },
        { title: 'Werkt offline', text: 'Elk apparaat heeft een volledige kopie. Bewerk in de trein; wijzigingen worden veld voor veld samengevoegd als je weer online bent.', link: 'Offline en synchronisatie' },
        { title: 'Versleuteld als je wilt', text: 'Met end-to-endversleuteling wordt de tekst van je taken op je apparaten versleuteld voordat hij de server bereikt.', link: 'Versleuteling' },
        { title: 'AI op jouw voorwaarden', text: 'Uit tenzij je het aanzet. Jouw model, ook lokale; de assistent stelt wijzigingen voor die jij goedkeurt, en elke wijziging kun je ongedaan maken. Je eigen AI-hulpmiddelen koppel je via MCP of de plugin voor Claude Code, met een agenttoken.', link: 'Hoe het werkt' },
      ],
    },
    how: {
      "h2": "Zo werkt OpenTodo.",
      "intro": "Elk apparaat bewaart een volledige kopie van je taken en werkt offline. Een server houdt ze gelijk en bewaart de back-up. Er is geen OpenTodo-cloud: de server is van jou.",
      "mapLabel": "Je telefoon, computer en browser hebben elk een kopie en synchroniseren via je server.",
      "devices": [
        {
          "title": "Telefoon",
          "text": "Werkt offline"
        },
        {
          "title": "Computer",
          "text": "Werkt offline"
        },
        {
          "title": "Browser",
          "text": "Overal waar je inlogt"
        }
      ],
      "sync": "sync",
      "server": {
        "title": "Jouw server",
        "text": "Houdt elk apparaat bij, maakt back-ups en bewaart de lijsten die je deelt."
      },
      "whereTitle": "Waar je server draait",
      "home": {
        "price": "Gratis",
        "title": "Thuis",
        "text": "Docker, een Raspberry Pi, een NAS of de computer waar je nu achter zit. De eerste keer ongeveer twintig minuten.",
        "cta": "Zelf draaien"
      },
      "hosted": {
        "price": "Vanaf {price} per maand",
        "title": "Voor je gehost",
        "text": "Een aanbieder draait hem voor je, met HTTPS en updates geregeld.",
        "cta": "Aanbieders vergelijken"
      },
      "invited": {
        "price": "Gratis voor jou",
        "title": "Je bent uitgenodigd",
        "text": "Draait iemand een server voor je huishouden of team? Open de link die je kreeg en neem de app voor je telefoon, Windows of Mac, of gebruik de browser.",
        "cta": "De apps"
      },
      "faqTitle": "Veelgestelde vragen",
      "faq": [
        {
          "q": "Is het echt gratis? Heb ik een account nodig?",
          "a": "Ja, alles, open source onder de AGPL. Er is geen OpenTodo-account en geen OpenTodo-cloud: je logt in op je eigen server, en je kunt altijd <a href=\"/docs/import-export/\">met alles vertrekken</a>."
        },
        {
          "q": "Heb ik een server nodig? Kan het op één computer?",
          "a": "De apps synchroniseren via een server, en OpenTodo is één klein programma. Het draait op de computer die je gebruikt, op een Raspberry Pi of NAS thuis, of bij een aanbieder vanaf {price} per maand. <a href=\"/get/run/\">Waar het kan draaien</a>"
        },
        {
          "q": "Synchroniseert het tussen mijn telefoon en computer?",
          "a": "Ja, via je server, zonder cloudopslag om in te stellen. Een taak die je op je telefoon toevoegt, staat binnen seconden op je laptop als beide online zijn. <a href=\"/docs/offline-and-sync/\">Offline en synchronisatie</a>"
        },
        {
          "q": "Werkt het offline?",
          "a": "Ja. Toevoegen, afvinken en bewerken gaat zonder bereik; wijzigingen gaan mee zodra je weer online bent. Een paar dingen hebben de server nodig, zoals mensen uitnodigen. <a href=\"/docs/offline-and-sync/#working-offline\">Offline werken</a>"
        },
        {
          "q": "Waarom installeert het niet of werkt het niet offline op mijn thuisnetwerk?",
          "a": "Browsers installeren een app en houden hem offline alleen op een veilig adres: https://, of localhost op de computer van de server. Een gewoon http://-adres op je netwerk werkt alleen online. Geef de server een https-adres, bijvoorbeeld met Tailscale. <a href=\"/docs/self-hosting/docker/#one-address-at-home-and-over-tailscale\">Eén adres thuis en via Tailscale</a>"
        },
        {
          "q": "Kan ik lijsten delen met mijn gezin of team?",
          "a": "Ja. Nodig mensen uit op je server, deel een project en wijs de taken toe; iedereen gebruikt dezelfde server. <a href=\"/docs/sharing/\">Delen</a>"
        }
      ]
    },
    ways: {
      family: { tag: "Nieuw", text: "Een app voor het huishouden en iedereen die er woont, op je eigen OpenTodo.", link: "Bekijken" },
      community: { title: 'Gemaakt door de community', text: 'Apps die mensen die OpenTodo gebruiken ervoor hebben gebouwd.', cta: 'Bekijk ze allemaal', by: 'door' },
    },
    end: {
      needs: 'Wat wil je op orde krijgen?',
      news: 'Nieuws, releases en hoe het gemaakt wordt',
      allPosts: 'Alle berichten',
      star: 'Geef OpenTodo een ster op GitHub',
      support: 'Steun OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'Apps voor telefoon en computer',
    description: 'Installeer OpenTodo vanuit je browser op elke telefoon of computer, of haal het uit de App Store of Google Play. Opname in F-Droid is aangevraagd.',
    fdroid: 'Opname aangevraagd',
    version: 'De apps voor je telefoon tekenen de schermen die je elke dag gebruikt native, zoals Vandaag en je lijsten, en voegen toe wat alleen een app kan: herinneringen zonder pushdienst, widgets, het deelmenu, ontgrendelen met Face ID of vingerafdruk, en op de iPhone Siri, Opdrachten en een app voor de Apple Watch. Alle andere pagina’s zijn dezelfde web-app die je vanuit de browser installeert. <a href="/docs/ios-app/">De iOS-app</a> · <a href="/docs/android-app/">De Android-app</a>',
    android: 'Op Android haal je de app uit Google Play. Hij staat ook als APK op GitHub; wisselen tussen de twee betekent de app opnieuw installeren. <a href="/docs/android-app/#install-the-app">De Android-app installeren</a>',
    webTitle: 'De web-app',
    webIntro: 'De volledige app, geïnstalleerd vanuit je browser op elke telefoon of computer: hij werkt offline, synchroniseert en werkt zichzelf bij. <a href="/docs/install-app/">De app installeren</a>',
    webIos: '<strong>iPhone en iPad</strong>: tik in Safari op Deel en daarna op Zet op beginscherm.',
    webAndroid: '<strong>Android</strong>: open in Chrome het menu en tik op App installeren.',
    webDesktop: '<strong>Computer</strong>: klik in Chrome of Edge op het installatiepictogram in de adresbalk.',
    webPush: 'Herinneringen komen binnen als pushmeldingen, overal waar de browser dat toestaat. Op iPhone en iPad is daarvoor iOS 16.4 of later en de geïnstalleerde app nodig. <a href="/docs/push-notifications/">Pushmeldingen</a>',
    webInstall: 'De web-app installeren',
    storesTitle: 'Apps in de stores',
    computerTitle: 'Op je computer',
    computerIntro: 'OpenTodo draait op je computer, en je gebruikt het in je browser op <code>localhost:8080</code>. Zolang het venster open is, draait OpenTodo; sluit je het, dan stopt OpenTodo. Je taken staan in een map <code>data</code> in de map waarin het start, dus geef het bestand eerst een eigen map.',
    computerMac: [
      'Maak in je thuismap een map met de naam <code>OpenTodo</code> en zet het bestand erin.',
      'In Terminal:<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>Op een Mac met Intel heet het bestand <code>opentodo-darwin-amd64</code>. Zo kan alleen deze computer het openen; laat de regel met <code>export</code> weg om andere apparaten toe te laten.',
      'Het bestand is niet ondertekend, dus macOS houdt het de eerste keer tegen. Sluit de melding, kies in Systeeminstellingen → Privacy en beveiliging <strong>Sta toch toe</strong> of <strong>Open toch</strong>, afhankelijk van wat er staat, voer dan de laatste regel opnieuw uit en bevestig.',
    ],
    computerWindows: [
      'Maak in je gebruikersmap, <code>%USERPROFILE%</code>, een map met de naam <code>OpenTodo</code> en zet het bestand erin.',
      'Dubbelklik daar op het bestand. Zegt Windows dat het je pc heeft beschermd, kies dan Meer informatie en daarna Toch uitvoeren.',
      'De eerste keer vraagt Windows Firewall of toegang is toegestaan. Kies Annuleren, tenzij andere apparaten verbinding moeten maken; deze computer kan het nog steeds openen.',
    ],
    computerOwner: 'Zonder <code>OPENTODO_ADDR=127.0.0.1:8080</code> kunnen andere apparaten in hetzelfde netwerk het ook openen, ook op gedeelde of openbare wifi, en het eerste account dat wordt aangemaakt wordt de eigenaar. Maak het jouwe dus meteen aan.',
    computerLocal: 'Om het op Windows bij deze computer te houden, start je het in plaats daarvan vanuit PowerShell:<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>Op Windows met Arm heet het bestand <code>opentodo-windows-arm64.exe</code>. De regel <code>msg="opentodo listening"</code> toont dan <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Server en netwerk</a>',
    computerAll: 'Alle downloads en controlesommen',
    more: 'Plugins en integraties: <a href="/developers/#integrations">Ontwikkelaars</a> (in het Engels)',
  },
};
