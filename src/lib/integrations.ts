// The integrations map at /features/integrations/ (integrations-map): every way OpenTodo connects to
// another app or service, which way data goes, what leaves the server and who turns it on. Each
// entry names the docs page of the pinned release that says it, and `since` its first release: an
// entry newer than the bundle is left out, and a shipped entry whose page is missing fails the
// build. Lines are restated from each docs page; change them here when the docs change.
import { docExists } from './bundle';
import { shipped } from './features';

export type Direction = 'in' | 'out' | 'both';
export type Kind = 'built-in' | 'plugin' | 'community';
type Text = { name: string; line: string; leaves: string; on: string; with: string };
export interface Integration extends Text { id: string; dir: Direction; kind: Kind; doc: string; since?: string; de: Text }

const LIST: Integration[] = [
  { id: 'calendar-sync', dir: 'both', kind: 'built-in', doc: '/docs/calendar-sync/', since: '0.14.0', with: 'Google Calendar, Outlook, Microsoft 365, iCloud, Fastmail, Nextcloud',
    name: 'Calendar sync', line: 'Dated tasks become events. Drag the event and the task moves.', leaves: 'Title, notes and times of dated tasks, to the calendar you connect.', on: 'You connect a calendar. Google and Microsoft need the server owner to set up a client first.',
    de: { with: 'Google Kalender, Outlook, Microsoft 365, iCloud, Fastmail, Nextcloud', name: 'Kalender-Sync', line: 'Aufgaben mit Datum werden Termine. Verschiebst du den Termin, wandert die Aufgabe mit.', leaves: 'Titel, Notizen und Zeiten der Aufgaben mit Datum, an den Kalender, den du verbindest.', on: 'Du verbindest einen Kalender. Für Google und Microsoft richtet der Server-Betreiber zuerst einen Client ein.' } },
  { id: 'calendar-feeds', dir: 'both', kind: 'built-in', doc: '/docs/calendar-feeds/', with: 'any iCal or webcal address',
    name: 'Calendar feeds', line: 'Other calendars in Day and Week, and your tasks as a feed for theirs.', leaves: 'Nothing is sent. The server fetches the addresses you add; your own feed is read by whoever has its link.', on: 'The server owner turns feeds on.',
    de: { with: 'jeder iCal- oder webcal-Adresse', name: 'Kalender-Abos', line: 'Andere Kalender in Tag und Woche, und deine Aufgaben als Abo für andere Kalender.', leaves: 'Nichts wird gesendet. Der Server lädt die Adressen, die du hinzufügst; dein eigenes Abo liest, wer den Link hat.', on: 'Der Server-Betreiber schaltet Abos ein.' } },
  { id: 'caldav', dir: 'both', kind: 'built-in', doc: '/docs/caldav/', with: 'Apple Reminders, Thunderbird, DAVx⁵ and Nextcloud Tasks',
    name: 'CalDAV apps', line: 'Your lists in the to-do apps you already have, with one password per device.', leaves: 'Nothing. The apps connect to your server.', on: 'The server owner turns CalDAV on; you create an app password.',
    de: { with: 'Apple Erinnerungen, Thunderbird, DAVx⁵ und Nextcloud Tasks', name: 'CalDAV-Apps', line: 'Deine Listen in den Aufgaben-Apps, die du schon hast, mit einem Passwort pro Gerät.', leaves: 'Nichts. Die Apps verbinden sich mit deinem Server.', on: 'Der Server-Betreiber schaltet CalDAV ein; du erstellst ein App-Passwort.' } },
  { id: 'email', dir: 'in', kind: 'built-in', doc: '/docs/email/', with: 'any mail client',
    name: 'Email to task', line: 'Forward a mail to your own address and it lands in the Inbox.', leaves: 'Nothing. The server reads one mailbox over IMAP.', on: 'The server owner gives it a mailbox; you turn on your address.',
    de: { with: 'jedem Mail-Programm', name: 'E-Mail als Aufgabe', line: 'Leite eine Mail an deine eigene Adresse weiter, und sie landet im Eingang.', leaves: 'Nichts. Der Server liest ein Postfach über IMAP.', on: 'Der Server-Betreiber gibt ihm ein Postfach; du schaltest deine Adresse ein.' } },
  { id: 'capture', dir: 'in', kind: 'built-in', doc: '/docs/capture/', with: 'Chromium, Firefox, the bookmarklet and the share sheet',
    name: 'Browser extension', line: 'Save a page, a selection or a screenshot as a task or a note.', leaves: 'Nothing. The page goes to your server only.', on: 'You install it.',
    de: { with: 'Chromium, Firefox, dem Bookmarklet und dem Teilen-Menü', name: 'Browser-Erweiterung', line: 'Speichere eine Seite, eine Auswahl oder einen Screenshot als Aufgabe oder Notiz.', leaves: 'Nichts. Die Seite geht nur an deinen Server.', on: 'Du installierst sie.' } },
  { id: 'siri', dir: 'both', kind: 'built-in', doc: '/docs/ios-app/', since: '1.22.0', with: 'iPhone, iPad, the Action Button and NFC tags',
    name: 'Siri and Shortcuts', line: 'Ask what is on today, and complete or reschedule a task by voice.', leaves: 'Nothing. Siri reads the list the app last saved.', on: 'Ready in the iPhone app.',
    de: { with: 'iPhone, iPad, der Aktionstaste und NFC-Tags', name: 'Siri und Kurzbefehle', line: 'Frag, was heute ansteht, und erledige oder verschiebe Aufgaben per Sprache.', leaves: 'Nichts. Siri liest die Liste, die die App zuletzt gespeichert hat.', on: 'Bereit in der iPhone-App.' } },
  { id: 'channels', dir: 'out', kind: 'built-in', doc: '/docs/notification-channels/', since: '0.11.0', with: 'ntfy, Pushover, Gotify and Apprise',
    name: 'ntfy, Pushover and Gotify', line: 'Reminders and mentions on any device, even with every app closed.', leaves: 'The notification’s text, to the service you pick.', on: 'You add a channel.',
    de: { with: 'ntfy, Pushover, Gotify und Apprise', name: 'ntfy, Pushover und Gotify', line: 'Erinnerungen und Erwähnungen auf jedem Gerät, auch wenn alle Apps geschlossen sind.', leaves: 'Der Text der Benachrichtigung, an den Dienst, den du wählst.', on: 'Du fügst einen Kanal hinzu.' } },
  { id: 'webhooks', dir: 'out', kind: 'built-in', doc: '/docs/webhooks/', with: 'Home Assistant, n8n, Telegram through n8n, any address',
    name: 'Webhooks', line: 'Signed events when tasks, notes or projects change.', leaves: 'The item that changed, signed, to the address you set.', on: 'You add a webhook.',
    de: { with: 'Home Assistant, n8n, Telegram über n8n, jeder Adresse', name: 'Webhooks', line: 'Signierte Ereignisse, wenn sich Aufgaben, Notizen oder Projekte ändern.', leaves: 'Das geänderte Element, signiert, an die Adresse, die du festlegst.', on: 'Du fügst einen Webhook hinzu.' } },
  { id: 'home-assistant', dir: 'both', kind: 'plugin', doc: '/docs/home-assistant/', with: 'HACS',
    name: 'Home Assistant', line: 'Lists as to-do lists, counts, a calendar, and events for automations.', leaves: 'Nothing. Home Assistant calls your server with a token.', on: 'You install it and paste a token.',
    de: { with: 'HACS', name: 'Home Assistant', line: 'Listen als To-do-Listen, Zähler, ein Kalender und Ereignisse für Automationen.', leaves: 'Nichts. Home Assistant ruft deinen Server mit einem Token auf.', on: 'Du installierst es und fügst ein Token ein.' } },
  { id: 'n8n', dir: 'both', kind: 'plugin', doc: '/docs/n8n/', with: 'the community node n8n-nodes-opentodo',
    name: 'n8n', line: 'An OpenTodo node and a trigger, next to hundreds of services.', leaves: 'Nothing on its own. n8n calls your server with a token.', on: 'You install the node.',
    de: { with: 'dem Community-Knoten n8n-nodes-opentodo', name: 'n8n', line: 'Ein OpenTodo-Knoten und ein Auslöser, neben Hunderten von Diensten.', leaves: 'Von sich aus nichts. n8n ruft deinen Server mit einem Token auf.', on: 'Du installierst den Knoten.' } },
  { id: 'issues', dir: 'in', kind: 'built-in', doc: '/docs/issue-import/', with: 'github.com, gitlab.com or your own GitLab',
    name: 'GitHub and GitLab issues', line: 'Issues assigned to you become tasks, and close when the issue does.', leaves: 'Nothing is written back. The server only reads.', on: 'The server owner allows it; you connect a token.',
    de: { with: 'github.com, gitlab.com oder deinem eigenen GitLab', name: 'GitHub- und GitLab-Issues', line: 'Dir zugewiesene Issues werden Aufgaben und schließen sich mit dem Issue.', leaves: 'Nichts wird zurückgeschrieben. Der Server liest nur.', on: 'Der Server-Betreiber erlaubt es; du verbindest ein Token.' } },
  { id: 'obsidian', dir: 'both', kind: 'plugin', doc: '/docs/obsidian/', since: '0.20.0', with: 'Obsidian’s community plugins, on a phone too',
    name: 'Obsidian', line: 'Send a line of a note as a task, or keep a folder in two-way sync.', leaves: 'Nothing. The plugin talks to your server only.', on: 'You install it.',
    de: { with: 'den Community-Plugins von Obsidian, auch auf dem Handy', name: 'Obsidian', line: 'Sende eine Zeile einer Notiz als Aufgabe, oder halte einen Ordner in beide Richtungen synchron.', leaves: 'Nichts. Das Plugin spricht nur mit deinem Server.', on: 'Du installierst es.' } },
  { id: 'mcp', dir: 'both', kind: 'built-in', doc: '/docs/mcp/', with: 'Claude, ChatGPT and any MCP client',
    name: 'AI apps (MCP)', line: 'Ask what is on your plate. Changes only if you allow them, and each can be undone.', leaves: 'Nothing on its own. The assistant connects to your server.', on: 'The server owner allows AI apps; you allow changes.',
    de: { with: 'Claude, ChatGPT und jedem MCP-Client', name: 'KI-Apps (MCP)', line: 'Frag, was ansteht. Änderungen nur, wenn du sie erlaubst, und jede lässt sich rückgängig machen.', leaves: 'Von sich aus nichts. Der Assistent verbindet sich mit deinem Server.', on: 'Der Server-Betreiber erlaubt KI-Apps; du erlaubst Änderungen.' } },
  { id: 'claude', dir: 'both', kind: 'plugin', doc: '/docs/claude/', since: '0.11.0', with: 'OpenTodo’s plugin marketplace',
    name: 'Claude Code plugin', line: 'Skills that teach Claude to plan your tasks safely.', leaves: 'Nothing on its own.', on: 'You install it.',
    de: { with: 'dem Plugin-Marktplatz von OpenTodo', name: 'Claude-Code-Plugin', line: 'Skills, die Claude beibringen, deine Aufgaben sicher zu planen.', leaves: 'Von sich aus nichts.', on: 'Du installierst es.' } },
  { id: 'a2a', dir: 'out', kind: 'built-in', doc: '/docs/a2a/', with: 'any Agent2Agent 1.0 agent',
    name: 'Agent handoff (A2A)', line: 'Assign a task to an agent account, and its replies come back as comments.', leaves: 'The task you assign, to that agent.', on: 'The server owner allows it; the agent’s owner connects it.',
    de: { with: 'jedem Agenten mit Agent2Agent 1.0', name: 'Übergabe an Agenten (A2A)', line: 'Weise eine Aufgabe einem Agenten-Konto zu, und seine Antworten kommen als Kommentare zurück.', leaves: 'Die zugewiesene Aufgabe, an diesen Agenten.', on: 'Der Server-Betreiber erlaubt es; der Besitzer des Agenten verbindet ihn.' } },
  { id: 'api', dir: 'both', kind: 'built-in', doc: '/developers/docs/api/', with: 'scoped tokens and an OpenAPI description',
    name: 'HTTP API', line: 'Every route documented, and kept stable through 1.x.', leaves: 'Nothing. Clients call your server.', on: 'You create a token.',
    de: { with: 'eingeschränkten Tokens und einer OpenAPI-Beschreibung', name: 'HTTP-API', line: 'Jede Route dokumentiert und in 1.x stabil gehalten.', leaves: 'Nichts. Clients rufen deinen Server auf.', on: 'Du erstellst ein Token.' } },
  { id: 'cli', dir: 'both', kind: 'built-in', doc: '/docs/cli/', with: 'macOS, Windows and Linux',
    name: 'ot command line', line: 'Scripts with JSON output and dry runs, and a Markdown vault in sync.', leaves: 'Nothing. ot calls your server.', on: 'You install ot.',
    de: { with: 'macOS, Windows und Linux', name: 'Kommandozeile ot', line: 'Skripte mit JSON-Ausgabe und Probeläufen, und ein Markdown-Ordner im Sync.', leaves: 'Nichts. ot ruft deinen Server auf.', on: 'Du installierst ot.' } },
  { id: 'launcher', dir: 'both', kind: 'community', doc: '/get/community/vicinae-raycast/', with: 'Raycast and Vicinae, by RayBB',
    name: 'Raycast and Vicinae', line: 'Add and go through tasks from the keyboard launcher.', leaves: 'Nothing. The extension calls your server with a token.', on: 'You install it.',
    de: { with: 'Raycast und Vicinae, von RayBB', name: 'Raycast und Vicinae', line: 'Aufgaben aus dem Tastatur-Launcher anlegen und durchgehen.', leaves: 'Nichts. Die Erweiterung ruft deinen Server mit einem Token auf.', on: 'Du installierst sie.' } },
  { id: 'import', dir: 'in', kind: 'built-in', doc: '/docs/import/', with: 'Todoist, Things, TickTick, Linear, Asana, Trello, Notion and more',
    name: 'Importers', line: 'Projects, dates and labels from another app’s export, in one step.', leaves: 'Nothing. The file stays on your server.', on: 'You import a file.',
    de: { with: 'Todoist, Things, TickTick, Linear, Asana, Trello, Notion und mehr', name: 'Import', line: 'Projekte, Daten und Labels aus dem Export einer anderen App, in einem Schritt.', leaves: 'Nichts. Die Datei bleibt auf deinem Server.', on: 'Du importierst eine Datei.' } },
];

/** The integrations the pinned release has, in the visitor's language; throws when a docs page is missing. */
export function integrationsMap(lang: 'en' | 'de' = 'en'): Integration[] {
  return LIST.filter((i) => {
    if (!shipped(i.since)) return false;
    if (i.doc.startsWith('/get/')) return true;
    if (!docExists(i.doc)) throw new Error(`integrations: "${i.name}" links ${i.doc}, which the pinned bundle does not have; fix the slug or its "since"`);
    return true;
  }).map((i) => (lang === 'de' ? { ...i, ...i.de } : i));
}
