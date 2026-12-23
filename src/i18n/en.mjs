// The English home page's strings (website-home-languages D1): the reference shape every
// translated home page follows. Placeholders: {licence}, {count}, {groups}. A string with
// inline links carries them as HTML, links within this site only.
export default {
  common: {
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 minutes to help shape OpenTodo. Anonymous, no account.', link: 'Take the survey', close: 'Hide the survey' },
  },
  home: {
    title: 'OpenTodo · The open-source task manager you host yourself',
    description: 'A free, open-source task manager you host yourself: offline-first on every device, CalDAV sync, shared lists, {count} features and no paid tier.',
    hero: {
      eyebrow: 'Free and open source · {licence}',
      say: 'Three things matter today.',
      late: 'Two tasks are late,',
      soft: 'Monday is already full, and Mia answered your question about the trip.',
      caption: 'That\'s how Today starts in OpenTodo: one sentence on what stands out, worked out on your device.',
      ledeStrongHtml: 'A calm task list <span class="accent">for your day, your home and your team.</span>',
      lede: 'Plan your day, keep projects in order and share lists with the people you live and work with.',
      tryDemo: 'Try the demo',
      getStarted: 'Get OpenTodo',
      alt: 'OpenTodo\'s Today: the sentence about the day under the title, then the tasks in one line each with their dates, projects and labels in aligned columns.',
    },
    day: {
      h2: 'Your day, your projects, one quiet screen.',
      rows: [
        { title: 'Today says what matters', text: 'One sentence under the date names what is late, what is full and who replied, and each part opens what it names. Your device works it out, offline, with no AI.', prop: 'Today, Upcoming' },
        { title: 'Type it the way you say it', text: '“Book the plumber friday 10am #Home p1” becomes a task with its date, project and priority, in {quickAdd} languages.', prop: 'Everywhere' },
        { title: 'Projects as a list, a board or a timeline', text: 'Sections, deadlines and progress at a glance. Share a project and assign its tasks to the people in it.', prop: 'Projects' },
      ],
      quickAlt: 'Quick add listing the date, project, label and priority it understood in a typed line.',
      quickCaption: 'Quick add shows what it understood.',
      boardAlt: 'A shared project as a board with Backlog, This week and Review columns.',
      boardCaption: 'A shared project as a board.',
    },
    themes: { title: "Make it yours.", text: "Pick a theme from the library, or make your own in Settings › Appearance.", link: "Browse themes" },
    yours: {
      h2: 'Yours, for good.',
      intro: 'No OpenTodo account and no OpenTodo cloud. One server for everyone you <a href="/docs/sharing/">share lists with</a>, and you can <a href="/docs/import-export/">leave with everything</a> whenever you like.',
      rows: [
        { title: 'Free, all of it', text: 'No tiers, no seats, no trial: every feature for everyone on your server, the whole household included.', link: 'What it costs' },
        { title: 'On your server', text: 'One container and one folder of data. A Raspberry Pi or the smallest rented server is enough.', link: 'Self-hosting' },
        { title: 'Works offline', text: 'Every device keeps a full copy. Edit on the train; changes merge field by field when you are back.', link: 'Offline and sync' },
        { title: 'Encrypted if you want', text: 'With end-to-end encryption, task text is encrypted on your devices before it reaches the server.', link: 'Encryption' },
        { title: 'AI on your terms', text: 'Off unless you turn it on. Your model, local ones too; the assistant proposes changes you approve, and every change can be undone. Your own AI tools connect through MCP or the Claude Code plugin under an agent token.', link: 'How it works' },
      ],
    },
    ways: {
      h2: 'Use it, or run it.',
      intro: 'OpenTodo has no cloud of its own, so there is nothing to sign up for here. Move between them later; your data comes with you.',
      use: { title: 'Use it', text: 'On your phone and computer: the App Store, Google Play, Windows, Mac or the browser. Someone runs a server for you? Open the invitation link they sent.', cta: 'Get the apps' },
      run: { title: 'Run it', text: 'Your own server on Docker, a Raspberry Pi or a NAS, in about twenty minutes the first time, or a host that runs it for you.', cta: 'Run a server' },
      family: { tag: "New", text: "A home app for the people you live with, on your own OpenTodo.", link: "See it" },
      community: { title: 'Made by the community', text: 'Apps that people who use OpenTodo built for it.', cta: 'See them all', by: 'by' },
    },
    end: {
      news: 'News, releases and how it\'s built',
      allPosts: 'All posts',
      star: 'Star OpenTodo on GitHub',
      support: 'Support OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'Apps',
    description: 'Install OpenTodo from your browser on any phone or computer, or get it from the App Store or Google Play. F-Droid inclusion has been requested.',
    fdroid: 'Inclusion requested',
    version: 'The phone apps draw the screens you use every day natively, such as Today and your lists, and add what only an app can do: reminders without a push service, widgets, the share sheet, Face ID or fingerprint unlock, and on iPhone Siri, Shortcuts and an Apple Watch app. Every other page is the same web app you install from the browser. <a href="/docs/ios-app/">The iOS app</a> · <a href="/docs/android-app/">The Android app</a>',
    android: 'On Android, get the app from Google Play. It is also an APK on GitHub; switching between the two means reinstalling the app. <a href="/docs/android-app/#install-the-app">Install the Android app</a>',
    webTitle: 'The web app',
    webIntro: 'The full app, installed from your browser on any phone or computer: it works offline, syncs, and updates itself. <a href="/docs/install-app/">Installing the app</a>',
    webIos: '<strong>iPhone and iPad</strong>: in Safari, tap Share, then Add to Home Screen.',
    webAndroid: '<strong>Android</strong>: in Chrome, open the menu and tap Install app.',
    webDesktop: '<strong>Computer</strong>: in Chrome or Edge, click the install icon in the address bar.',
    webPush: 'Reminders arrive as push notifications wherever the browser allows it. On iPhone and iPad that needs iOS 16.4 or later and the installed app. <a href="/docs/push-notifications/">Push notifications</a>',
    webInstall: 'Install the web app',
    storesTitle: 'Store apps',
    computerTitle: 'On your computer',
    computerIntro: 'OpenTodo runs on your computer, and you use it in your browser at <code>localhost:8080</code>. While its window is open, OpenTodo runs; closing it stops OpenTodo. Your tasks are kept in a <code>data</code> folder inside the folder it starts in, so give the file a folder of its own first.',
    computerMac: [
      'Make a folder named <code>OpenTodo</code> in your home folder and move the file into it.',
      'In Terminal:<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>On an Intel Mac, the file is <code>opentodo-darwin-amd64</code>. Only this computer can open it; to let other devices in, leave out the <code>export</code> line.',
      'The file isn’t signed, so macOS stops it the first time. Close the message, choose <strong>Allow Anyway</strong> or <strong>Open Anyway</strong>, whichever it shows, in System Settings → Privacy &amp; Security, then run the last line again and confirm.',
    ],
    computerWindows: [
      'Make a folder named <code>OpenTodo</code> in your user folder, <code>%USERPROFILE%</code>, and move the file into it.',
      'Double-click the file there. If Windows says it protected your PC, choose More info, then Run anyway.',
      'The first time, Windows Firewall asks whether to allow access. Choose Cancel unless other devices should connect; this computer can still open it.',
    ],
    computerOwner: 'Without <code>OPENTODO_ADDR=127.0.0.1:8080</code>, other devices on the same network can open it too, including on shared or public Wi-Fi, and the first account created becomes the owner, so create yours right away.',
    computerLocal: 'On Windows, to keep it to this computer only, start it from PowerShell instead:<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>On Windows on Arm, the file is <code>opentodo-windows-arm64.exe</code>. The line <code>msg="opentodo listening"</code> then shows <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Server and network</a>',
    computerAll: 'All downloads and checksums',
    more: 'Plugins and integrations: <a href="/developers/#integrations">Developers</a>',
  },
};
