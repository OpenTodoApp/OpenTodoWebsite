// Simplified Chinese (zh-Hans). The app speaks it since 0.23 (the pinned release's language docs
// list 简体中文); quick add does not read Chinese dates yet, so the note says so.
// `home` has the shape of src/i18n/en.mjs (website-home-languages).
export default {
  common: {
    langNote: '本页是简体中文，应用也是：在设置中选择语言即可。快速添加目前能理解英语、德语、法语、西班牙语、意大利语、葡萄牙语和荷兰语的日期和时间，暂不支持中文。本网站的其余页面和文档是英文。',
    // The survey strip (survey-strip), until the end date in src/lib/survey.mjs.
    survey: { text: '花 5 分钟，帮助塑造 OpenTodo。匿名，无需账号。', link: '参与调查（英文）', close: '隐藏调查' },
  },
  home: {
    title: 'OpenTodo · 运行在你自己的服务器上的宁静待办事项列表',
    description: 'OpenTodo 是一个免费、开源的待办事项列表，运行在你自己的服务器上：“今天”视图告诉你什么最重要，{count} 项功能且无付费限制，在所有设备上均可离线使用，可以与生活和工作中的伙伴共享，且 AI 的使用完全由你掌控。',
    hero: {
      eyebrow: '免费且开源 · {licence}',
      say: '今天有三件事很重要。',
      late: '有两项任务已逾期，',
      soft: '周一的日程已经排满，Mia 回复了你关于旅行的问题。',
      caption: '这就是 OpenTodo 中“今天”的开始方式：用一句话总结最重要的事情，并且完全在你的设备上本地计算生成。',
      ledeStrongHtml: '为你的一天、你的家和你的团队准备的<span class="accent">从容任务清单。</span>',
      lede: '规划你的一天，让项目井井有条，并与你生活和工作中的伙伴共享列表。',
      tryDemo: '体验演示',
      getStarted: '获取 OpenTodo',
      alt: 'OpenTodo 的“今天”视图：标题下方是对今天的一句话总结，接着是每行一个的任务，它们的日期、项目和标签在列中整齐排列。',
    },
    day: {
      h2: '你的一天，你的项目，全在一个清爽的屏幕上。',
      rows: [
        { title: '“今天”告诉你什么最重要', text: '日期下方的一句话会指出哪些任务逾期了，哪些日程排满了，以及谁回复了你，点击每个部分即可打开对应的内容。这一切都在你的设备上离线计算得出，不依赖 AI。', prop: '今天、即将到来' },
        { title: '像说话一样输入', text: '输入“周五上午 10 点预约水管工 #Home p1”，它就会变成一个带有日期、项目和优先级的任务，支持 {quickAdd} 种语言。', prop: '无处不在' },
        { title: '项目可以表现为列表、看板或时间线', text: '区块、截止日期和进度一目了然。共享项目并将其中的任务分配给参与的人员。', prop: '项目' },
      ],
      quickAlt: '快速添加功能，列出它从输入的一行文字中识别出的日期、项目、标签和优先级。',
      quickCaption: '快速添加会显示它所理解的内容。',
      boardAlt: '一个以看板形式展示的共享项目，包含“待办事项”、“本周”和“回顾”列。',
      boardCaption: '以看板形式展示的共享项目。',
    },
    themes: { title: "按你的喜好。", text: "从主题库中挑选主题，或在“设置 › 外观”中自己制作。", link: "浏览主题" },
    yours: {
      h2: '永远属于你。',
      intro: '没有 OpenTodo 账号，也没有 OpenTodo 云。一台服务器即可满足你和所有<a href="/docs/sharing/">共享列表</a>的人的需求，而且你可以随时<a href="/docs/import-export/">带上所有数据离开</a>。',
      rows: [
        { title: '完全免费', text: '无付费分级、无席位限制、无试用期：你服务器上的所有人都能享受每一个功能，包括你的整个家庭。', link: '费用说明' },
        { title: '在你的服务器上运行', text: '只需一个容器和一个数据文件夹。一台树莓派或最低配置的出租服务器就足够了。', link: '自托管' },
        { title: '支持离线使用', text: '每台设备都保留了一份完整的副本。即使在火车上也能编辑；当你重新上线时，所有更改会逐个字段进行合并。', link: '离线与同步' },
        { title: '可选加密', text: '借助端到端加密，任务文本在到达服务器之前就会在你的设备上完成加密。', link: '加密功能' },
        { title: '完全受控的 AI', text: '默认关闭，除非你主动开启。你可以使用自己的模型，包括本地模型；AI 助手提出修改建议，由你来批准，且每一次更改都可以撤销。你自己的 AI 工具可以通过 MCP 或 Claude Code 插件使用 Agent 令牌进行连接。', link: '工作原理' },
      ],
    },
    ways: {
      h2: '直接使用，或自行运行。',
      intro: 'OpenTodo 没有自己的云服务，因此在这里不需要注册任何内容。以后你可以随时切换；你的数据会一直跟着你。',
      use: { title: '直接使用', text: '在手机和电脑上：App Store、Google Play、Windows、Mac 或浏览器。有人为你运行服务器？打开对方发给你的邀请链接即可。', cta: '获取应用' },
      run: { title: '自行运行', text: '用 Docker 在树莓派或 NAS 上运行你自己的服务器，第一次大约二十分钟；也可以交给托管服务商。', cta: '运行服务器' },
      family: { tag: "新", text: "为家和一起生活的人打造的应用，运行在你自己的 OpenTodo 上。", link: "了解一下" },
      community: { title: '社区作品', text: '由 OpenTodo 用户为它打造的应用。', cta: '查看全部', by: '作者' },
    },
    end: {
      news: '新闻、发布说明以及它是如何构建的',
      allPosts: '所有文章',
      star: '在 GitHub 上为 OpenTodo 点亮星标',
      support: '支持 OpenTodo',
    },
  },
  // The phone apps page (phone-apps-page): store names and the badge's text stay English.
  apps: {
    title: '应用',
    description: '在任何手机或电脑上通过浏览器安装 OpenTodo，或从 App Store、Google Play 下载。F-Droid 收录申请已提交。',
    fdroid: '已申请收录',
    version: '手机应用以原生方式绘制你每天使用的界面，例如“今天”和你的列表，并加入只有应用才能做到的功能：无需推送服务的提醒、小组件、分享菜单、面容 ID 或指纹解锁，在 iPhone 上还有 Siri、快捷指令和 Apple Watch 应用。其他页面仍是你从浏览器安装的同一个网页应用。<a href="/docs/ios-app/">iOS 应用</a> · <a href="/docs/android-app/">Android 应用</a>',
    android: '在 Android 上，请从 Google Play 获取应用。GitHub 上也提供 APK；在两者之间切换需要重新安装应用。<a href="/docs/android-app/#install-the-app">安装 Android 应用</a>',
    webTitle: '网页应用',
    webIntro: '完整的应用，可在任何手机或电脑上从浏览器安装：可离线使用、自动同步并自动更新。<a href="/docs/install-app/">安装应用</a>',
    webIos: '<strong>iPhone 和 iPad</strong>：在 Safari 中轻点“共享”，再轻点“添加到主屏幕”。',
    webAndroid: '<strong>Android</strong>：在 Chrome 中打开菜单，轻点“安装应用”。',
    webDesktop: '<strong>电脑</strong>：在 Chrome 或 Edge 中点击地址栏里的安装图标。',
    webPush: '在浏览器允许的地方，提醒会以推送通知送达。在 iPhone 和 iPad 上需要 iOS 16.4 或更高版本，并使用已安装的应用。<a href="/docs/push-notifications/">推送通知</a>',
    webInstall: '安装网页应用',
    storesTitle: '应用商店中的应用',
    computerTitle: '在你的电脑上',
    computerIntro: 'OpenTodo 在你的电脑上运行，你在浏览器中打开 <code>localhost:8080</code> 使用它。它的窗口开着时，OpenTodo 就在运行；关闭窗口，OpenTodo 就会停止。你的任务保存在它启动时所在文件夹里的 <code>data</code> 文件夹中，所以请先给这个文件单独建一个文件夹。',
    computerMac: [
      '在你的个人文件夹中新建一个名为 <code>OpenTodo</code> 的文件夹，并把文件移进去。',
      '在“终端”中运行：<pre tabindex="0"><code>cd ~/OpenTodo\nchmod +x opentodo-darwin-arm64\nexport OPENTODO_ADDR=127.0.0.1:8080\n./opentodo-darwin-arm64</code></pre>在 Intel 芯片的 Mac 上，文件是 <code>opentodo-darwin-amd64</code>。这样只有这台电脑能打开它；如果要让其他设备访问，请去掉 <code>export</code> 这一行。',
      '这个文件没有签名，所以 macOS 第一次会阻止它。关闭提示，在“系统设置 → 隐私与安全性”中选择<strong>“仍要允许”</strong>或<strong>“仍要打开”</strong>（以显示的为准），然后再次运行最后一行并确认。',
    ],
    computerWindows: [
      '在你的用户文件夹 <code>%USERPROFILE%</code> 中新建一个名为 <code>OpenTodo</code> 的文件夹，并把文件移进去。',
      '在那里双击这个文件。如果 Windows 提示已保护你的电脑，选择“更多信息”，然后选择“仍要运行”。',
      '第一次运行时，Windows 防火墙会询问是否允许访问。除非要让其他设备连接，否则选择“取消”；这台电脑仍然可以打开它。',
    ],
    computerOwner: '不加 <code>OPENTODO_ADDR=127.0.0.1:8080</code> 时，同一网络中的其他设备也能打开它，包括共享或公共 Wi-Fi，第一个创建的账户会成为所有者，所以请立即创建你的账户。',
    computerLocal: '在 Windows 上，若只想让这台电脑访问，请改为在 PowerShell 中启动：<pre tabindex="0"><code>cd $env:USERPROFILE\\OpenTodo\n$env:OPENTODO_ADDR="127.0.0.1:8080"\n.\\opentodo-windows-amd64.exe</code></pre>在 Arm 版 Windows 上，文件是 <code>opentodo-windows-arm64.exe</code>。随后 <code>msg="opentodo listening"</code> 这一行会显示 <code>addr=127.0.0.1:8080</code>。<a href="/docs/self-hosting/configuration/#server-and-network">服务器与网络</a>',
    computerAll: '所有下载和校验和',
    more: '插件与集成：<a href="/developers/#integrations">开发者</a>（英文）',
  },
};