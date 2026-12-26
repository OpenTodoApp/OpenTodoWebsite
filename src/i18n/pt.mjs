// Portuguese (website-languages), European, as the app's own Portuguese examples are.
// `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: 'Esta página está em português, e a aplicação também: a língua escolhe-se nas definições, e a introdução rápida percebe datas e horas em português. O resto deste site e a documentação estão em inglês.',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '5 minutos para ajudar a moldar o OpenTodo. Anónimo, sem conta.', link: 'Responder ao inquérito (em inglês)', close: 'Ocultar o inquérito' },
  },
  home: {
    title: 'OpenTodo · Uma lista de tarefas tranquila no teu próprio servidor',
    description: 'O OpenTodo é uma lista de tarefas livre e de código aberto que corres no teu próprio servidor: Hoje diz-te o que importa, {count} funcionalidades sem planos pagos, offline em todos os dispositivos, partilhada com as pessoas com quem vives e trabalhas, e IA só nos teus termos.',
    hero: {
      eyebrow: 'Livre e de código aberto · {licence}',
      say: 'Três coisas importam hoje.',
      late: 'Duas tarefas estão atrasadas,',
      soft: 'segunda-feira já está cheia e a Mia respondeu à tua pergunta sobre a viagem.',
      caption: 'É assim que começa o Hoje no OpenTodo: uma frase sobre o que se destaca, calculada no teu dispositivo.',
      ledeStrongHtml: 'Uma lista de tarefas tranquila <span class="accent">para o teu dia, a tua casa e a tua equipa.</span>',
      lede: "Gratuito e de código aberto. O telemóvel e o computador ficam sincronizados através de um servidor que tens em casa, ou que alugas a partir de {price} por mês.",
      tryDemo: 'Experimentar a demo',
      getStarted: "Começar",
      alt: 'A vista Hoje do OpenTodo: a frase sobre o dia por baixo do título e, a seguir, as tarefas numa linha cada, com as datas, os projetos e as etiquetas em colunas alinhadas.',
    },
    day: {
      h2: 'O teu dia, os teus projetos, um só ecrã tranquilo.',
      rows: [
        { title: 'Hoje diz o que importa', text: 'Uma frase por baixo da data diz o que está atrasado, o que está cheio e quem respondeu, e cada parte abre o que nomeia. É o teu dispositivo que a calcula, offline e sem IA.', prop: 'Hoje, Em breve' },
        { title: 'Escreve como o dirias', text: '«Ligar ao canalizador sexta às 10 #Casa p1» vira uma tarefa com data, projeto e prioridade, em {quickAdd} línguas.', prop: 'Em todo o lado' },
        { title: 'Projetos em lista, quadro ou cronologia', text: 'Secções, prazos e progresso num relance. Partilha um projeto e atribui as tarefas às pessoas que fazem parte dele.', prop: 'Projetos' },
      ],
      quickAlt: 'A adição rápida mostra a data, o projeto, a etiqueta e a prioridade que reconheceu numa linha escrita.',
      quickCaption: 'A adição rápida mostra o que percebeu.',
      boardAlt: 'Um projeto partilhado como quadro, com as colunas Backlog, This week e Review.',
      boardCaption: 'Um projeto partilhado como quadro.',
    },
    themes: { title: "Do seu jeito.", text: "Escolha um tema da biblioteca ou crie o seu em Configurações › Aparência.", link: "Ver os temas" },
    yours: {
      rows: [
        { title: 'Grátis, tudo', text: 'Sem planos, sem lugares, sem período de teste: todas as funcionalidades para todas as pessoas no teu servidor, a casa inteira incluída.', link: 'O que custa' },
        { title: 'No teu servidor', text: 'Um contentor e uma pasta de dados. Chega um Raspberry Pi ou o servidor alugado mais pequeno.', link: 'Alojar tu mesmo' },
        { title: 'Funciona offline', text: 'Cada dispositivo guarda uma cópia completa. Edita no comboio; quando voltas, as alterações juntam-se campo a campo.', link: 'Offline e sincronização' },
        { title: 'Cifrado, se quiseres', text: 'Com a cifragem ponta a ponta, o texto das tarefas é cifrado nos teus dispositivos antes de chegar ao servidor.', link: 'Cifragem' },
        { title: 'IA nos teus termos', text: 'Desligada até a ligares. O teu modelo, também local; o assistente propõe alterações que tu aprovas, e cada alteração pode ser desfeita. As tuas próprias ferramentas de IA ligam-se por MCP ou pelo plugin do Claude Code com um token de agente.', link: 'Como funciona' },
      ],
    },
    how: {
      "h2": "Como funciona o OpenTodo.",
      "intro": "Cada um dos teus dispositivos guarda uma cópia completa das tuas tarefas e funciona offline. Um servidor mantém-nos em dia e guarda a cópia de segurança. Não há nuvem do OpenTodo: o servidor é teu.",
      "mapLabel": "O telemóvel, o computador e o navegador guardam cada um uma cópia e sincronizam através do teu servidor.",
      "devices": [
        {
          "title": "Telemóvel",
          "text": "Funciona offline"
        },
        {
          "title": "Computador",
          "text": "Funciona offline"
        },
        {
          "title": "Navegador",
          "text": "Onde iniciares sessão"
        }
      ],
      "sync": "sync",
      "server": {
        "title": "O teu servidor",
        "text": "Mantém todos os dispositivos em dia, faz cópias de segurança e guarda as listas que partilhas."
      },
      "whereTitle": "Onde corre o teu servidor",
      "home": {
        "price": "Gratuito",
        "title": "Em casa",
        "text": "Docker, um Raspberry Pi, um NAS ou o computador que estás a usar. Cerca de vinte minutos da primeira vez.",
        "cta": "Gere-o tu"
      },
      "hosted": {
        "price": "A partir de {price} por mês",
        "title": "Alojado para ti",
        "text": "Um fornecedor corre-o por ti, com HTTPS e atualizações tratadas.",
        "cta": "Comparar fornecedores"
      },
      "invited": {
        "price": "Gratuito para ti",
        "title": "Foste convidado",
        "text": "Alguém gere um servidor para a tua casa ou equipa? Abre a ligação que te enviaram e depois instala a app no telemóvel, Windows ou Mac, ou usa o navegador.",
        "cta": "Obter as apps"
      },
      "faqTitle": "Perguntas frequentes",
      "faq": [
        {
          "q": "É mesmo gratuito? Preciso de uma conta?",
          "a": "Sim, tudo, de código aberto sob a licença AGPL. Não há conta nem nuvem do OpenTodo: entras no teu próprio servidor e podes <a href=\"/docs/import-export/\">sair com tudo</a> quando quiseres."
        },
        {
          "q": "Preciso de um servidor? Posso usá-lo num só computador?",
          "a": "As apps sincronizam através de um servidor, e o OpenTodo é um único programa pequeno. Pode correr no computador que estás a usar, num Raspberry Pi ou NAS em casa, ou num fornecedor a partir de {price} por mês. <a href=\"/get/run/\">Onde o correr</a>"
        },
        {
          "q": "Sincroniza entre o telemóvel e o computador?",
          "a": "Sim, através do teu servidor, sem armazenamento na nuvem para configurar. Uma tarefa adicionada no telemóvel aparece no portátil em segundos quando ambos estão online. <a href=\"/docs/offline-and-sync/\">Offline e sincronização</a>"
        },
        {
          "q": "Funciona offline?",
          "a": "Sim. Adiciona, conclui e edita sem rede; as alterações seguem quando voltares a estar online. Algumas coisas precisam do servidor, como convidar pessoas. <a href=\"/docs/offline-and-sync/#working-offline\">Trabalhar offline</a>"
        },
        {
          "q": "Porque não se instala nem funciona offline na minha rede de casa?",
          "a": "Os navegadores só instalam uma app e a mantêm offline num endereço seguro: https://, ou localhost no computador do servidor. Um endereço http:// simples na tua rede só funciona online. Dá ao servidor um endereço https, por exemplo com o Tailscale. <a href=\"/docs/self-hosting/docker/#one-address-at-home-and-over-tailscale\">Um endereço em casa e pelo Tailscale</a>"
        },
        {
          "q": "Posso partilhar listas com a família ou a equipa?",
          "a": "Sim. Convida pessoas para o teu servidor, partilha um projeto e atribui as suas tarefas; todos usam o mesmo servidor. <a href=\"/docs/sharing/\">Partilha</a>"
        }
      ]
    },
    ways: {
      family: { tag: "Novo", text: "Um app para a casa e para quem mora nela, no seu OpenTodo.", link: "Conhecer" },
      community: { title: 'Feito pela comunidade', text: 'Apps criadas para o OpenTodo por quem o usa.', cta: 'Ver todas', by: 'de' },
    },
    end: {
      needs: 'O que gostarias de organizar?',
      news: 'Novidades, versões e como é feito',
      allPosts: 'Todos os artigos',
      star: 'Dá uma estrela ao OpenTodo no GitHub',
      support: 'Apoiar o OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: 'Aplicações',
    description: 'Instale o OpenTodo a partir do navegador em qualquer telemóvel ou computador, ou descarregue-o da App Store ou do Google Play. A inclusão no F-Droid foi pedida.',
    fdroid: 'Inclusão pedida',
    version: 'As aplicações para telemóvel desenham de forma nativa os ecrãs que usa todos os dias, como Hoje e as suas listas, e acrescentam o que só uma aplicação consegue: lembretes sem serviço push, widgets, o menu de partilha, desbloqueio com Face ID ou impressão digital e, no iPhone, Siri, Atalhos e uma aplicação para o Apple Watch. As outras páginas são a mesma aplicação web que instala a partir do navegador. <a href="/docs/ios-app/">A aplicação iOS</a> · <a href="/docs/android-app/">A aplicação Android</a>',
    android: 'No Android, descarregue a aplicação do Google Play. Também está disponível como APK no GitHub; mudar de uma para a outra obriga a reinstalar a aplicação. <a href="/docs/android-app/#install-the-app">Instalar a aplicação Android</a>',
    webTitle: 'A aplicação web',
    webIntro: 'A aplicação completa, instalada a partir do navegador em qualquer telemóvel ou computador: funciona offline, sincroniza e atualiza-se sozinha. <a href="/docs/install-app/">Instalar a aplicação</a>',
    webIos: '<strong>iPhone e iPad</strong>: no Safari, toque em Partilhar e depois em Adicionar ao ecrã principal.',
    webAndroid: '<strong>Android</strong>: no Chrome, abra o menu e toque em Instalar aplicação.',
    webDesktop: '<strong>Computador</strong>: no Chrome ou no Edge, clique no ícone de instalação na barra de endereço.',
    webPush: 'Os lembretes chegam como notificações push onde o navegador o permite. No iPhone e no iPad é preciso o iOS 16.4 ou posterior e a aplicação instalada. <a href="/docs/push-notifications/">Notificações push</a>',
    webInstall: 'Instalar a aplicação web',
    storesTitle: 'Aplicações das lojas',
    computerTitle: 'No seu computador',
    computerIntro: 'O OpenTodo corre no seu computador, e usa-o no navegador em <code>localhost:8080</code>. Enquanto a janela estiver aberta, o OpenTodo corre; fechá-la para o OpenTodo. As suas tarefas ficam numa pasta <code>data</code> dentro da pasta onde arranca, por isso dê primeiro ao ficheiro uma pasta só para ele.',
    computerMac: [
      'Crie uma pasta chamada <code>OpenTodo</code> na sua pasta pessoal e mova o ficheiro para lá.',
      'No Terminal:<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>Num Mac com Intel, o ficheiro é <code>opentodo-darwin-amd64</code>. Assim só este computador o pode abrir; para deixar entrar outros dispositivos, retire a linha <code>export</code>.',
      'O ficheiro não está assinado, por isso o macOS bloqueia-o da primeira vez. Feche a mensagem, escolha <strong>Permitir mesmo assim</strong> ou <strong>Abrir mesmo assim</strong>, consoante o que aparecer, em Definições do Sistema → Privacidade e segurança, e depois execute de novo a última linha e confirme.',
    ],
    computerWindows: [
      'Crie uma pasta chamada <code>OpenTodo</code> na sua pasta de utilizador, <code>%USERPROFILE%</code>, e mova o ficheiro para lá.',
      'Faça duplo clique no ficheiro aí. Se o Windows disser que protegeu o PC, escolha Mais informações e depois Executar mesmo assim.',
      'Da primeira vez, a Firewall do Windows pergunta se deve permitir o acesso. Escolha Cancelar, a não ser que outros dispositivos devam ligar-se; este computador continua a conseguir abri-lo.',
    ],
    computerOwner: 'Sem <code>OPENTODO_ADDR=127.0.0.1:8080</code>, outros dispositivos da mesma rede também o podem abrir, incluindo numa rede Wi-Fi partilhada ou pública, e a primeira conta criada torna-se a proprietária, por isso crie a sua logo.',
    computerLocal: 'No Windows, para o manter só neste computador, inicie-o antes a partir do PowerShell:<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>No Windows com Arm, o ficheiro é <code>opentodo-windows-arm64.exe</code>. A linha <code>msg="opentodo listening"</code> mostra então <code>addr=127.0.0.1:8080</code>. <a href="/docs/self-hosting/configuration/#server-and-network">Servidor e rede</a>',
    computerAll: 'Todas as transferências e somas de verificação',
    more: 'Plugins e integrações: <a href="/developers/#integrations">Programadores</a> (em inglês)',
  },
};
