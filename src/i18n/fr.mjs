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
      ledeStrong: 'Une liste de tâches sereine pour votre journée, votre foyer et votre équipe.',
      lede: 'Planifiez votre journée, gardez vos projets en ordre et partagez des listes avec les personnes avec qui vous vivez et travaillez.',
      tryDemo: 'Essayer la démo',
      getStarted: 'Obtenir OpenTodo',
      alt: 'La vue Aujourd’hui d’OpenTodo : la phrase sur la journée sous le titre, puis les tâches, une par ligne, avec leurs dates, projets et étiquettes en colonnes alignées.',
    },
    day: {
      h2: 'Votre journée, vos projets, un seul écran calme.',
      rows: [
        { title: 'Aujourd’hui dit ce qui compte', text: 'Une phrase sous la date nomme ce qui est en retard, ce qui est complet et qui a répondu, et chaque partie ouvre ce qu’elle nomme. Votre appareil la calcule lui-même, hors ligne, sans IA.', prop: 'Aujourd’hui, À venir' },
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
      h2: 'À vous, pour de bon.',
      intro: 'Pas de compte OpenTodo ni de cloud OpenTodo. Un seul serveur pour toutes les personnes avec qui vous <a href="/docs/sharing/">partagez des listes</a>, et vous pouvez <a href="/docs/import-export/">partir avec tout</a> quand vous le souhaitez.',
      rows: [
        { title: 'Gratuit, en entier', text: 'Pas de paliers, pas de sièges, pas d’essai : chaque fonctionnalité pour toutes les personnes de votre serveur, toute la maison comprise.', link: 'Ce que ça coûte' },
        { title: 'Sur votre serveur', text: 'Un conteneur et un dossier de données. Un Raspberry Pi ou le plus petit serveur loué suffit.', link: 'Auto-hébergement' },
        { title: 'Fonctionne hors ligne', text: 'Chaque appareil garde une copie complète. Modifiez dans le train ; au retour, les changements se fusionnent champ par champ.', link: 'Hors ligne et synchronisation' },
        { title: 'Chiffré si vous le voulez', text: 'Avec le chiffrement de bout en bout, le texte des tâches est chiffré sur vos appareils avant d’atteindre le serveur.', link: 'Chiffrement' },
        { title: 'L’IA à vos conditions', text: 'Désactivée tant que vous ne l’activez pas. Votre modèle, local aussi ; l’assistant propose des changements que vous approuvez, et chaque changement peut être annulé. Vos propres outils d’IA se connectent via MCP ou le plugin Claude Code avec un jeton d’agent.', link: 'Comment ça marche' },
      ],
    },
    ways: {
      h2: 'L’utiliser, ou l’héberger.',
      intro: 'OpenTodo n’a pas de cloud à lui : il n’y a donc rien à quoi s’inscrire ici. Vous pourrez changer plus tard ; vos données vous suivent.',
      use: { title: 'L’utiliser', text: 'Sur votre téléphone et votre ordinateur : App Store, Google Play, Windows, Mac ou le navigateur. Quelqu’un héberge un serveur pour vous ? Ouvrez le lien d’invitation reçu.', cta: 'Obtenir les apps' },
      run: { title: 'L’héberger', text: 'Votre propre serveur avec Docker, sur un Raspberry Pi ou un NAS, en une vingtaine de minutes la première fois, ou un hébergeur qui s’en charge pour vous.', cta: 'Héberger un serveur' },
      community: { title: 'Fait par la communauté', text: 'Des apps créées pour OpenTodo par celles et ceux qui l’utilisent.', cta: 'Tout voir', by: 'par' },
    },
    end: {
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
    version: 'Cette première version de l’app affiche l’application web dans une coque native, une vue web. Sa qualité n’est pas celle que nous voulons : elle ne donne pas l’impression d’une app native, et elle a des défauts. Nous préparons une nouvelle version entièrement native avec React Native, sans doute prête d’ici une à deux semaines. D’ici là, cette app fonctionne, et l’application web installée depuis votre navigateur est une bonne alternative. <a href="/get/">Installer l’application web</a>',
    android: 'Sur Android, installez l’app depuis Google Play. Elle existe aussi en APK sur GitHub ; passer de l’une à l’autre demande de réinstaller l’app. <a href="/docs/android-app/#install-the-app">Installer l’app Android</a>',
    webTitle: 'L’application web',
    webIntro: 'En attendant les applications natives, c’est ce que nous recommandons sur téléphone et ordinateur. C’est l’application complète, installée depuis le navigateur : elle fonctionne hors ligne, se synchronise et se met à jour toute seule. <a href="/docs/install-app/">Installer l’application</a>',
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
