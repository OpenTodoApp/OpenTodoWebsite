// French (website-languages). "Vous", as the app's own French does.
// `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: 'Cette page est en français, et l\'application aussi : la langue se choisit dans ses réglages, et la saisie rapide comprend les dates et les heures en français. Le reste de ce site et la documentation sont en anglais.',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 minutes pour aider à façonner OpenTodo. Anonyme, sans compte.', link: 'Répondre au sondage (en anglais)', close: 'Masquer le sondage' },
  },
  home: {
    title: 'OpenTodo · Une liste de tâches sereine, sur votre propre serveur',
    description: 'OpenTodo est une liste de tâches libre et open source que vous faites tourner sur votre propre serveur : Aujourd\'hui vous dit ce qui compte, {count} fonctionnalités sans offre payante, hors ligne sur chaque appareil, partagée avec les personnes avec qui vous vivez et travaillez, et l\'IA seulement à vos conditions.',
    hero: {
      eyebrow: 'Libre et open source · {licence}',
      say: 'Trois choses comptent aujourd’hui.',
      late: 'Deux tâches sont en retard,',
      soft: 'lundi est déjà complet, et Mia a répondu à votre question sur le voyage.',
      caption: 'C\'est ainsi que commence Aujourd\'hui dans OpenTodo : une phrase sur ce qui compte, calculée sur votre appareil.',
      ledeStrongHtml: 'Une liste de tâches sereine <span class="accent">pour votre journée, votre foyer et votre équipe.</span>',
      lede: "Gratuit et open source. Téléphone et ordinateur restent synchronisés via un serveur chez vous, ou loué dès {price} par mois.",
      tryDemo: 'Essayer la démo',
      getStarted: "Commencer",
      alt: 'La vue Aujourd’hui d’OpenTodo : la phrase sur la journée sous le titre, puis les tâches, une par ligne, avec leurs dates, projets et étiquettes en colonnes alignées.',
    },
    day: {
      h2: 'Votre journée, vos projets, un seul écran calme.',
      rows: [
        { title: 'Aujourd’hui dit ce qui compte', text: 'Une phrase sous la date nomme ce qui est en retard, ce qui est complet et qui a répondu, et chaque partie ouvre ce qu’elle nomme. Votre appareil la calcule, hors ligne, sans IA.', prop: 'Aujourd’hui, À venir' },
        { title: 'Tapez-le comme vous le dites', text: '« Appeler le plombier vendredi à 10h #Maison p1 » devient une tâche avec sa date, son projet et sa priorité, en {quickAdd} langues.', prop: 'Partout' },
        { title: 'Des projets en liste, en tableau ou en chronologie', text: 'Sections, échéances et avancement d’un coup d’œil. Partagez un projet et assignez ses tâches aux personnes qui en font partie.', prop: 'Projets' },
      ],
      quickAlt: 'L’ajout rapide affiche la date, le projet, l’étiquette et la priorité qu’il a reconnus dans une ligne saisie.',
      quickCaption: 'L’ajout rapide montre ce qu’il a compris.',
      boardAlt: 'Un projet partagé en tableau, avec les colonnes Backlog, This week et Review.',
      boardCaption: 'Un projet partagé en tableau.',
    },
    themes: { title: "À votre image.", text: "Choisissez un thème dans la bibliothèque, ou créez le vôtre dans Réglages › Apparence.", link: "Voir les thèmes" },
    yours: {
      rows: [
        { title: 'Gratuit, en entier', text: 'Pas de paliers, pas de sièges, pas d’essai : chaque fonctionnalité pour toutes les personnes de votre serveur, toute la maison comprise.', link: 'Ce que ça coûte' },
        { title: 'Sur votre serveur', text: 'Un conteneur et un dossier de données. Un Raspberry Pi ou le plus petit serveur loué suffit.', link: 'Auto-hébergement' },
        { title: 'Fonctionne hors ligne', text: 'Chaque appareil garde une copie complète. Modifiez dans le train ; au retour, les changements se fusionnent champ par champ.', link: 'Hors ligne et synchronisation' },
        { title: 'Chiffré si vous le voulez', text: 'Avec le chiffrement de bout en bout, le texte des tâches est chiffré sur vos appareils avant d’atteindre le serveur.', link: 'Chiffrement' },
        { title: 'L’IA à vos conditions', text: 'Désactivée tant que vous ne l’activez pas. Votre modèle, local aussi ; l’assistant propose des changements que vous approuvez, et chaque changement peut être annulé. Vos propres outils d’IA se connectent via MCP ou le plugin Claude Code avec un jeton d’agent.', link: 'Comment ça marche' },
      ],
    },
    how: {
      "h2": "Comment marche OpenTodo.",
      "intro": "Chaque appareil garde une copie complète de vos tâches et marche hors ligne. Un serveur les tient à jour et garde la sauvegarde. Pas de cloud OpenTodo : le serveur est à vous.",
      "mapLabel": "Votre téléphone, votre ordinateur et votre navigateur gardent chacun une copie et se synchronisent via votre serveur.",
      "devices": [
        {
          "title": "Téléphone",
          "text": "Fonctionne hors ligne"
        },
        {
          "title": "Ordinateur",
          "text": "Fonctionne hors ligne"
        },
        {
          "title": "Navigateur",
          "text": "Partout où vous vous connectez"
        }
      ],
      "sync": "sync",
      "server": {
        "title": "Votre serveur",
        "text": "Tient chaque appareil à jour, sauvegarde et garde les listes que vous partagez."
      },
      "whereTitle": "Où tourne votre serveur",
      "home": {
        "price": "Gratuit",
        "title": "Chez vous",
        "text": "Docker, un Raspberry Pi, un NAS ou l’ordinateur que vous utilisez. Une vingtaine de minutes la première fois.",
        "cta": "L’héberger vous-même"
      },
      "hosted": {
        "price": "Dès {price} par mois",
        "title": "Hébergé pour vous",
        "text": "Un hébergeur le fait tourner pour vous, HTTPS et mises à jour compris.",
        "cta": "Comparer les hébergeurs"
      },
      "invited": {
        "price": "Gratuit pour vous",
        "title": "On vous a invité",
        "text": "Quelqu’un fait tourner un serveur pour votre foyer ou votre équipe ? Ouvrez le lien reçu, puis prenez l’app pour téléphone, Windows ou Mac, ou le navigateur.",
        "cta": "Obtenir les apps"
      },
      "faqTitle": "Questions fréquentes",
      "faq": [
        {
          "q": "C’est vraiment gratuit ? Faut-il un compte ?",
          "a": "Oui, tout, en open source sous licence AGPL. Il n’y a ni compte ni cloud OpenTodo : vous vous connectez à votre propre serveur, et vous pouvez <a href=\"/docs/import-export/\">partir avec tout</a> quand vous voulez."
        },
        {
          "q": "Faut-il un serveur ? Et sur un seul ordinateur ?",
          "a": "Les apps se synchronisent via un serveur, et OpenTodo est un seul petit programme. Il peut tourner sur l’ordinateur que vous utilisez, sur un Raspberry Pi ou un NAS chez vous, ou chez un hébergeur dès {price} par mois. <a href=\"/get/run/\">Où le faire tourner</a>"
        },
        {
          "q": "Se synchronise-t-il entre téléphone et ordinateur ?",
          "a": "Oui, via votre serveur, sans stockage cloud à configurer. Une tâche ajoutée sur le téléphone apparaît sur l’ordinateur en quelques secondes quand les deux sont en ligne. <a href=\"/docs/offline-and-sync/\">Hors ligne et synchronisation</a>"
        },
        {
          "q": "Fonctionne-t-il hors ligne ?",
          "a": "Oui. Ajoutez, cochez et modifiez sans réseau ; les changements partent dès que vous êtes de nouveau en ligne. Quelques actions demandent le serveur, comme inviter quelqu’un. <a href=\"/docs/offline-and-sync/#working-offline\">Travailler hors ligne</a>"
        },
        {
          "q": "Pourquoi ni installation ni hors-ligne sur mon réseau local ?",
          "a": "Les navigateurs n’installent une app et ne la gardent hors ligne que sur une adresse sécurisée : https://, ou localhost sur l’ordinateur du serveur. Une simple adresse http:// sur votre réseau ne marche qu’en ligne. Donnez au serveur une adresse https, par exemple avec Tailscale. <a href=\"/docs/self-hosting/docker/#one-address-at-home-and-over-tailscale\">Une adresse chez soi et via Tailscale</a>"
        },
        {
          "q": "Puis-je partager des listes avec famille ou équipe ?",
          "a": "Oui. Invitez des personnes sur votre serveur, partagez un projet et attribuez ses tâches ; tout le monde utilise le même serveur. <a href=\"/docs/sharing/\">Partage</a>"
        }
      ]
    },
    ways: {
      family: { tag: "Nouveau", text: "Une app pour la maison et celles et ceux qui y vivent, sur votre OpenTodo.", link: "La découvrir" },
      community: { title: 'Fait par la communauté', text: 'Des apps créées pour OpenTodo par celles et ceux qui l’utilisent.', cta: 'Tout voir', by: 'par' },
    },
    end: {
      needs: 'Qu\'aimerais-tu organiser ?',
      news: 'Nouvelles, versions et coulisses',
      allPosts: 'Tous les articles',
      star: 'Mettre une étoile à OpenTodo sur GitHub',
      support: 'Soutenir OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'Applications',
    description: 'Installez OpenTodo depuis votre navigateur sur n’importe quel téléphone ou ordinateur, ou depuis l’App Store ou Google Play. L’inclusion dans F-Droid a été demandée.',
    fdroid: 'Inclusion demandée',
    version: 'Les applications pour téléphone dessinent en natif les écrans que vous utilisez chaque jour, comme Aujourd’hui et vos listes, et ajoutent ce que seule une application sait faire : des rappels sans service push, des widgets, le menu de partage, le déverrouillage par Face ID ou empreinte, et sur iPhone Siri, Raccourcis et une application pour l’Apple Watch. Les autres pages sont la même application web que vous installez depuis le navigateur. <a href="/docs/ios-app/">L’app iOS</a> · <a href="/docs/android-app/">L’app Android</a>',
    android: 'Sur Android, installez l’app depuis Google Play. Elle existe aussi en APK sur GitHub ; passer de l’une à l’autre demande de réinstaller l’app. <a href="/docs/android-app/#install-the-app">Installer l’app Android</a>',
    webTitle: 'L’application web',
    webIntro: 'L’application complète, installée depuis votre navigateur sur n’importe quel téléphone ou ordinateur : elle fonctionne hors ligne, se synchronise et se met à jour toute seule. <a href="/docs/install-app/">Installer l’application</a>',
    webIos: '<strong>iPhone et iPad</strong> : dans Safari, touchez Partager, puis Sur l’écran d’accueil.',
    webAndroid: '<strong>Android</strong> : dans Chrome, ouvrez le menu et touchez Installer l’application.',
    webDesktop: '<strong>Ordinateur</strong> : dans Chrome ou Edge, cliquez sur l’icône d’installation dans la barre d’adresse.',
    webPush: 'Les rappels arrivent en notifications push là où le navigateur le permet. Sur iPhone et iPad, il faut iOS 16.4 ou plus récent et l’application installée. <a href="/docs/push-notifications/">Notifications push</a>',
    webInstall: 'Installer l’application web',
    storesTitle: 'Applications des stores',
    computerTitle: 'Sur votre ordinateur',
    computerIntro: 'OpenTodo tourne sur votre ordinateur, et vous l’utilisez dans votre navigateur à l’adresse <code>localhost:8080</code>. Tant que sa fenêtre est ouverte, OpenTodo tourne ; la fermer arrête OpenTodo. Vos tâches sont gardées dans un dossier <code>data</code>, dans le dossier où il démarre : donnez d’abord au fichier un dossier à lui.',
    computerMac: [
      'Créez un dossier nommé <code>OpenTodo</code> dans votre dossier de départ et placez-y le fichier.',
      'Dans le Terminal :<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>Sur un Mac Intel, le fichier s’appelle <code>opentodo-darwin-amd64</code>. Seul cet ordinateur peut alors l’ouvrir ; pour laisser entrer d’autres appareils, retirez la ligne <code>export</code>.',
      'Le fichier n’est pas signé, donc macOS l’arrête la première fois. Fermez le message, choisissez <strong>Autoriser quand même</strong> ou <strong>Ouvrir quand même</strong>, selon ce qui s’affiche, dans Réglages Système → Confidentialité et sécurité, puis relancez la dernière ligne et confirmez.',
    ],
    computerWindows: [
      'Créez un dossier nommé <code>OpenTodo</code> dans votre dossier utilisateur, <code>%USERPROFILE%</code>, et placez-y le fichier.',
      'Double-cliquez sur le fichier à cet endroit. Si Windows indique avoir protégé votre ordinateur, choisissez Informations complémentaires, puis Exécuter quand même.',
      'La première fois, le Pare-feu Windows demande s’il faut autoriser l’accès. Choisissez Annuler, sauf si d’autres appareils doivent s’y connecter ; cet ordinateur peut quand même l’ouvrir.',
    ],
    computerOwner: 'Sans <code>OPENTODO_ADDR=127.0.0.1:8080</code>, les autres appareils du même réseau peuvent aussi l’ouvrir, y compris sur un Wi-Fi partagé ou public, et le premier compte créé en devient le propriétaire : créez le vôtre tout de suite.',
    computerLocal: 'Sur Windows, pour le réserver à cet ordinateur, lancez-le plutôt depuis PowerShell :<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>Sur Windows Arm, le fichier s’appelle <code>opentodo-windows-arm64.exe</code>. La ligne <code>msg="opentodo listening"</code> affiche alors <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Serveur et réseau</a>',
    computerAll: 'Tous les téléchargements et sommes de contrôle',
    more: 'Plugins et intégrations : <a href="/developers/#integrations">Développeurs</a> (en anglais)',
  },
};
