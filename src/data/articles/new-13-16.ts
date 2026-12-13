import type { ArticleItem } from './types';

export const NEW_ARTICLES_13_16: ArticleItem[] = [
  {
    slug: 'new-13-clash-subscription-selection-guide',
    title: 'Clash 机场推荐与订阅选择指南：配置格式、内核和规则说明',
    seoTitle: 'Clash 机场推荐与订阅选择指南：配置格式、Mihomo 内核与规则说明 | 梯子优选',
    description: '全面解析 Clash 机场推荐与订阅选择核心：原版 Clash 停更后的 Mihomo 内核演进、YAML 订阅格式、Rule-Set 分流规则与 Clash Verge Rev/FlClash 适配要点。',
    keyword: 'Clash 机场推荐',
    category: 'client',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-13',
    readingMinutes: 18,
    summary: '直接回答：2026–2027 年选择 Clash 兼容机场，核心是确认服务商输出标准 Clash/Mihomo YAML 订阅，并在本地安装基于 Mihomo（原 Clash Meta）内核的新版客户端（如 Clash Verge Rev 或 FlClash），不要再使用已停止维护的旧版 Clash for Windows。',
    sections: [
      {
        heading: '一、搜索问题直接回答：什么是合格的 Clash 机场订阅',
        paragraphs: [
          '当用户搜索「Clash 机场推荐」时，本质上是希望找一家能直接输出标准 Clash YAML 配置文件、导入后自带完善国内外分流规则且无需手动折腾节点参数的机场服务。在梯子优选收录的 12 家品牌（边缘节点、极连云、光年梯、速界、快狸、可信云等）中，均全面支持标准 Clash/Mihomo 订阅格式输出。',
          '判断一份 Clash 订阅是否合格，应重点核查三项指标：第一，是否支持 Mihomo 内核新协议（如 VLESS、REALITY 与 Hysteria2），避免节点被旧内核过滤；第二，是否内置合理的规则集（Rule-Set / GeoSite），确保国内网站、微信、网银直连而海外流量走代理；第三，是否带有标准的 `Sub-Userinfo` 响应头，使客户端能直接展示已用流量、总流量与套餐到期时间。',
          '此外，合格的订阅还应当在策略组结构上做到“清晰可控”。例如把香港、日本、新加坡、美国等常用地区拆分为独立的 `select`（手动选择）或按地区聚合的测速组，同时单独拆分出 `OpenAI / AI` 与 `流媒体` 策略组。这样既能保证日常浏览走低延迟香港或新加坡节点，又能把 ChatGPT、Claude 锁定在美/日落地节点上，不至于因为自动测速跳组而触发账号风控。',
        ],
      },
      {
        heading: '二、核心概念演进：原版 Clash、Clash Meta 与 Mihomo 内核关系',
        paragraphs: [
          '很多新手在网络上搜教程时容易被三个名字绕晕：原版 Clash、Clash Meta 和 Mihomo。简单梳理历史脉络：原版 Clash 内核（以及配套的 Clash for Windows、ClashX）早已停止维护并归档；社区在此基础上发展出功能更强大的 Clash Meta 分支，随后正式更名为「Mihomo」内核。',
          '目前 2026–2027 年桌面端与安卓端最主流的活跃开源客户端——包括 Windows/macOS 的 Clash Verge Rev、跨平台的 FlClash 以及支持多内核的 v2rayN——底层驱动引擎都是 Mihomo 内核。它不仅完全向后兼容老版 Clash YAML 订阅，还原生增加了对 VLESS-REALITY、Hysteria2、TUIC、WireGuard 出站以及高效 MRS 二进制规则集的支持。',
          '从协议适配角度看，如果机场只提供旧版 Shadowsocks 或 VMess，老内核还能勉强运行；但如今主流 IPLC/IEPL 与直连优化机场（如光年梯、可信云等）已广泛部署 VLESS-REALITY 与 Hysteria2 协议来提升抗干扰与晚高峰吞吐能力。继续使用停止维护的 Clash for Windows，不仅会在解析订阅时直接丢弃这些新协议节点，还会错过客户端层面的安全补丁更新，因此迁移到 Clash Verge Rev 或 FlClash 是必须完成的基础升级。',
        ],
      },
      {
        heading: '三、Clash 订阅配置格式与关键字段深度解析',
        paragraphs: [
          '一份标准的 Clash YAML 订阅文件通常由四大区块组成：`proxies`（全部代理节点服务器参数与协议密钥）、`proxy-groups`（代理策略组，例如“节点选择”“自动测速”“故障转移”“OpenAI/流媒体专用组”）、`rule-providers`（远程规则集源，用于按需更新国内白名单与海外域名列表）以及 `rules`（自上而下的流量匹配路由表）。',
          '理解 `proxy-groups` 与 `rules` 的联动逻辑非常实用。当你把客户端设为「规则（Rule）」模式时，每一次域名请求都会按顺序比对 `rules`：命中 `GEOIP,CN,DIRECT` 或 `GEOSITE,CN,DIRECT` 的国内流量直接放行；命中 `OpenAI` 或 `YouTube` 规则的请求则会转发到你指定的对应地区策略组。这就解释了为什么同一份订阅既能保证国内秒开，又能让 ChatGPT 走美国节点、日常查阅走香港或日本节点。',
          '很多用户忽略了订阅响应头 `Subscription-Userinfo` 的作用。机场面板在返回 YAML 文件时，会在 HTTP Header 中附带 `upload=...; download=...; total=...; expire=...` 四个 Unix 时间戳与字节数字段。Clash Verge Rev 读取这些字段后，就会在订阅卡片底部渲染出直观的剩余流量进度条和到期提醒；若某个订阅导入后看不到流量统计，往往是因为你在浏览器直接另存了本地文件导入，而非通过远程 URL 拉取。',
        ],
        table: {
          headers: ['客户端推荐', '适用平台', '底层内核', '订阅导入与规则特点'],
          rows: [
            ['Clash Verge Rev', 'Windows / macOS / Linux', 'Mihomo', '支持图形化覆写（Merge/Script）、TUN 服务模式与自动更新'],
            ['FlClash', 'Windows / macOS / Android', 'Mihomo', '跨平台界面统一，支持配置云备份与 Android 分应用代理'],
            ['v2rayN（切换 Mihomo）', 'Windows', 'Mihomo / Xray / sing-box', '支持导入通用订阅并自由切换底层内核运行'],
            ['Stash / Shadowrocket（iOS）', 'iOS / iPadOS', '自研兼容内核', 'Stash 原生兼容 Clash YAML 规则集，小火箭支持通用与部分规则导入'],
          ],
        },
      },
      {
        heading: '四、Clash Verge Rev 导入机场订阅的标准操作步骤',
        paragraphs: [
          '第一步：登录你选购的机场官网控制台（例如边缘节点、极连云或光年梯），在仪表盘找到「一键订阅」并选择「复制 Clash 订阅链接」（切勿复制网页注册链接）。如果面板提供“Clash Meta / Mihomo 专用订阅”与“普通 Clash 订阅”两个选项，优先选择前者以获取完整的现代协议节点。',
          '第二步：打开 Clash Verge Rev，点击左侧菜单栏的「订阅（Profiles）」，将复制好的链接粘贴到顶部输入框内，点击右侧「导入（Import）」。几秒钟后下方会出现对应的配置卡片，单击该卡片使其处于选中高亮状态。建议右键该卡片进入「设置」，将更新间隔设为 `1440` 分钟（每天自动同步一次节点变化）。',
          '第三步：进入左侧「代理（Proxies）」，确认顶部模式切换为「规则（Rule）」，展开节点分组并点击测速图标，手动选择一个延迟较低且倍率为 1.0x 的地区节点。若订阅中有 `AI` 或 `流媒体` 独立分组，建议一并点开确认其没有选中香港节点。',
          '第四步：进入左侧「设置（Settings）」，打开「系统代理（System Proxy）」开关即可让 Chrome/Edge 等浏览器联网；若需让 Git、npm、Docker、Cursor 或终端命令行也走代理，先点击「服务模式（Service Mode）」右侧的盾牌图标安装系统服务，再开启「TUN 模式（虚拟网卡模式）」。',
        ],
      },
      {
        heading: '五、Mihomo DNS 模块、Fake-IP 与防 DNS 泄露核心原理',
        paragraphs: [
          '在 Clash/Mihomo 的配置文件中，`dns` 模块决定了域名解析的准确性与隐私安全性。绝大多数机场下发的配置文件默认开启 `enhanced-mode: fake-ip`。Fake-IP 的工作原理是：当本地应用发起域名查询（例如访问 `google.com`）时，Mihomo 不等待远程 DNS 返回真实 IP，而是立即返回一个 `198.18.0.0/16` 网段的虚假保留 IP，同时记住“这个虚假 IP 对应 `google.com`”。随后应用向该虚假 IP 发起连接，Mihomo 在转发给代理节点时直接携带原始域名，由海外落地服务器完成最终解析。这样做的好处是几乎零 DNS 延迟，且彻底杜绝了本地运营商 DNS 污染。',
          '然而，Fake-IP 模式下也有两个常见坑点：第一，如果你在公司内网需要访问 `.local`、`.corp` 或特定企业 OA 域名，如果它们没有被加入 `fake-ip-filter` 跳过列表，就可能被分配虚假 IP 导致内网打不开；第二，部分局域网设备或微信/支付宝等国内程序在 Fake-IP 下可能出现缓存异常。高质量的机场订阅都会在 `fake-ip-filter` 中预置 `+.lan`、`+.local`、NTP 时间服务器、STUN 服务器以及微信/QQ 关键域名，确保国内生态与局域网零干扰。',
          '另一种模式是 `redir-host`，它会先向真实 DNS 查询 IP，再根据 `GEOIP,CN` 规则判断直连还是代理。`redir-host` 在使用国内应用时兼容性略好，但如果不配合 `respect-rules: true` 与加密 DoH（DNS-over-HTTPS）上游，容易出现海外域名先走本地运营商 DNS 解析从而造成 DNS 泄露（即浏览器虽然走了美国节点，但 DNS 查询记录却暴露给了本地 ISP）。因此，使用 `fake-ip` 模式或开启 `sniffer`（流量域名嗅探）是目前更稳妥的防泄露方案。',
        ],
        table: {
          headers: ['DNS / 运行机制', '核心原理与延迟表现', '常见问题与排查对策'],
          rows: [
            ['Fake-IP 模式', '立即返回 198.18.x.x 假 IP，域名交给远端节点解析，延迟极低', '若内网/特殊软件异常，将其域名加入 `fake-ip-filter`'],
            ['Redir-Host 模式', '先真实解析再匹配 GEOIP 规则，依赖 `nameserver` 与 `fallback` 分流', '易因配置不当导致 DNS 泄露，需配合 `respect-rules` 与 DoH'],
            ['Sniffer（域名嗅探）', '从 TLS ClientHello / HTTP Host 头还原真实域名，解决纯 IP 请求分流', '开启后可修正部分桌面客户端绕过系统 DNS 直接连 IP 的问题'],
          ],
        },
      },
      {
        heading: '六、Clash Verge Rev 覆写（Merge / Script）与 TUN 模式进阶实战',
        paragraphs: [
          '很多机场下发的默认 YAML 订阅为了照顾通用性，可能会把节点自动选择间隔设得太短，或者没有把 `claude.ai`、`gemini.google.com` 单独分流到美国节点。直接修改下载后的配置文件会在下次更新订阅时被覆盖，正确的做法是使用 Clash Verge Rev 内置的「全局扩展覆写（Global Extend Config / Script）」。',
          '通过编写几行简单的 YAML Merge 或 JavaScript Script 覆写，你可以做到：第一，在 `rules` 顶部（`PREPEND`）强制插入自定义规则，例如 `DOMAIN-SUFFIX,claude.ai,美国节点` 或 `DOMAIN-SUFFIX,openai.com,美国节点`，确保这些高风控服务永远不走香港或自动跳变；第二，通过 Script 遍历 `proxies` 数组，自动过滤掉名字里包含 `2x`、`3x`、`官网`、`剩余流量` 的非标准节点，防止自动测速误切高倍率节点；第三，开启 `sniffer: { enable: true, parse-pure-ip: true }`，让桌面开发工具的纯 IP 请求也能被正确识别并分流。',
          '关于系统代理与 TUN 模式的协同边界：日常只用浏览器上网时，仅开启「系统代理」即可，资源开销最低；当你需要使用终端 `curl`、`git clone`、`pip/npm`、Docker 拉取镜像、Python OpenAI SDK 或玩海外联机游戏时，系统代理无法接管底层 Socket 流量，此时必须开启「TUN 模式」。开启 TUN 后建议在 Clash Verge Rev 设置中将网络栈（Stack）保持默认的 `mixed` 或 `gvisor`，如遇到 WSL2 或虚拟机无法联网，可检查是否需要开启“允许局域网连接（Allow LAN）”并调整防火墙放行虚拟网卡流量。',
        ],
      },
      {
        heading: '七、MRS 二进制规则集与策略组缓存失效排查',
        paragraphs: [
          '在 Mihomo 内核的演进中，除了传统的 `.yaml` 与 `.list` 文本规则集外，越来越多的订阅开始采用体积更小、加载速度更快的 `.mrs` 二进制规则集（Mihomo Rule-Set）。在首次导入此类订阅时，客户端需要联网从远端拉取规则文件并缓存到本地配置目录；如果拉取时本地网络超时，就会出现“节点都正常，但部分国内网站变慢或海外网站未走代理”的现象。',
          '排查方法很简单：在 Clash Verge Rev 左侧进入「日志（Logs）」页面，观察请求命中的规则名称；如果发现规则缺失，可在「订阅」页面点击“更新规则集”或重启一次内核。此外，当你手动切换了某个策略组（例如把 `OpenAI` 组从香港切到了美国）却发现浏览器依然报错时，别忘了清理浏览器的历史连接缓存（或在无痕窗口重试），因为浏览器已经建立的 HTTP/3 QUIC 长连接有时会继续复用旧的路由通道长达数分钟。',
        ],
      },
      {
        heading: '八、常见导入失败、订阅安全与抗跑路选购建议',
        paragraphs: [
          '如果在导入时弹出 `Parse Error` 或 `Connection Timeout`，通常有三个原因：第一，电脑上之前开启了其他代理软件且未关闭系统代理，导致 Clash Verge Rev 无法直连拉取订阅（可在设置中确认导入时不使用代理，或先退出旧软件）；第二，误把官网登录地址当成订阅链接粘贴，结果拉回来一堆 HTML 网页代码导致 YAML 解析报错；第三，机场官网重置过订阅令牌，需回后台重新复制新链接。',
          '另外必须强调订阅链接的安全性：不要把包含个人 Token 的 Clash 订阅链接粘贴进来历不明的第三方在线“订阅转换网站”，因为订阅链接本身就是你的账户鉴权凭据，一旦泄露，他人即可直接盗用你的套餐流量甚至触发并发超限封号。优先直接使用机场官网自带的原生 Clash/Mihomo 订阅输出；若确有自定义转换需求，应在本地电脑运行开源的 `subconverter` 工具完成，如怀疑订阅已泄露应立即去控制台点击「重置订阅地址」。',
          '在品牌选购与防踩坑方面，建议优先选择全节点 1.0x 倍率、开放标准订阅且支持月付试错的服务（如边缘节点、极连云、光年梯），避免策略组里的「自动选择（URL-Test）」功能自动把你切换到高倍率节点导致流量提前耗尽。首次接入任何品牌仍应坚持月付起步，待确认本地宽带晚高峰连通率达标后再做长期规划。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 专题页面', href: '/clients/clash-verge-rev/' },
      { label: 'Mihomo 内核专题', href: '/clients/mihomo/' },
      { label: '订阅链接与注册链接区别', href: '/articles/lt-33-subscription-vs-signup-links/' },
      { label: '边缘节点品牌档案', href: '/airports/bianyuan-jiedian/' },
      { label: '设备适配兼容矩阵', href: '/devices/' },
    ],
    faqs: [
      { question: '旧版 Clash for Windows 还能继续用来导入新机场订阅吗？', answer: '不建议。原版 Clash 已停止更新且不支持 VLESS 与 Hysteria2 等现代协议，继续使用旧版客户端不仅可能缺失节点，还存在已知的历史安全漏洞。' },
      { question: '为什么导入 Clash 订阅后，策略组里显示了很多“1.5x”“2x”或“自动选择”？', answer: '那是机场在配置文件中预设的节点分组。如果不希望自动跳到高倍率节点，建议手动点选明确标注 `1.0x` 的地区节点，或使用覆写脚本过滤高倍率节点。' },
      { question: 'Clash 订阅链接在手机和电脑上可以同时导入吗？', answer: '可以。只要该品牌允许你的设备数量同时在线（如边缘节点、极连云、速界等不限设备数），手机和电脑可直接使用同一条订阅链接。' },
      { question: '开启 Clash Verge Rev 的“规则模式”后，为什么有的海外网站还是打不开？', answer: '可能是该小众海外域名尚未被当前规则集收录而走了直连，或浏览器开启了内置加密 DNS（DoH）绕过了本地 Fake-IP 接管。可先关闭浏览器内置安全 DNS，或临时切换至「全局（Global）」模式验证。' },
      { question: '如何查看当前 Clash 订阅还剩多少流量？', answer: '在 Clash Verge Rev 的「订阅」页面中，选中的配置卡片上会直接显示已用流量、总量与到期日期（若机场未返回该字段，可登录官网控制台查看）。' },
      { question: '开启 TUN 模式后国内网银或企业内网打不开怎么办？', answer: '可在 Clash Verge Rev 的覆写配置中将内网域名或网段加入 `fake-ip-filter` 与 `DIRECT` 规则，若仍冲突可临时关闭 TUN 模式仅保留系统代理。' },
      { question: '为什么开启系统代理后，电脑终端里的 git clone 或 python 请求依然超时？', answer: '因为大多数命令行工具默认不读取 Windows/macOS 的系统 HTTP 代理设置。解决方法是在 Clash Verge Rev 中安装服务模式并开启「TUN 模式」，或在终端手动导出 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量。' },
    ],
  },
  {
    slug: 'new-14-shadowrocket-node-import-guide',
    title: 'Shadowrocket 小火箭节点导入完整教程',
    seoTitle: 'Shadowrocket 小火箭节点导入完整教程（iPhone/iPad） | 梯子优选',
    description: '手把手教学 iPhone 与 iPad 上 Shadowrocket（小火箭）的订阅导入、全局路由「配置」智能分流、节点测速、后台自动更新与常见问题排查。',
    keyword: '小火箭节点推荐',
    category: 'client',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-13',
    readingMinutes: 17,
    summary: '直接回答：在 iPhone/iPad 上使用 Shadowrocket（俗称小火箭），正确流程是：使用非中国大陆区 Apple ID 下载正版应用 → 复制机场官网的「订阅链接」 → 在小火箭右上角点击「+」选择 Subscribe 类型粘贴导入 → 将首页「全局路由」设为「配置（Config）」并选中合适节点开启顶部开关。',
    sections: [
      {
        heading: '一、搜索问题直接回答：小火箭导入节点前必须准备的三件事',
        paragraphs: [
          '对于 iPhone 与 iPad 用户来说，Shadowrocket（中文社区俗称「小火箭」）是目前稳定性最高、耗电最低且协议支持最全面的原生代理客户端。但新手第一次在 iOS 上配置时，常常在第一步下载软件或第二步粘贴链接时卡住。',
          '在开始导入前请确认三点：第一，软件必须通过非中国大陆区 Apple ID（如美区、港区、日区）在 App Store 购买下载正版（$2.99 一次性买断），切勿在网页搜索下载来历不明的共享企业签名版，更不要在国区商店下载名字相似的仿冒收费软件；第二，你已经在机场官网（如边缘节点、极连云、光年梯等）注册并开通了有效套餐；第三，你复制的是官网控制台里的「订阅链接」，而不是浏览器注册页面的地址。',
          '此外，购买下载时还有一个实用细节：如果你只是为了下载 Shadowrocket，建议自己注册一个专属的外区 Apple ID 并通过正规礼品卡充值购买，不要在某宝或公开群聊中长期使用他人共享的“公共已购账号”登录手机「设置 → iCloud」，否则极易面临手机被远程锁机或隐私照片同步泄露的风险。正确做法是仅在 App Store 商店右上角临时切换登录下载，下载完成后立即切回自己的主力国区 ID。',
        ],
      },
      {
        heading: '二、Shadowrocket 订阅导入详细操作步骤（图文路径说明）',
        paragraphs: [
          '第一步：复制订阅链接。在手机 Safari 浏览器登录机场官网控制台，进入仪表盘，点击「一键订阅 → 复制订阅链接」（Shadowrocket 支持通用 Base64 订阅以及专属格式，若面板提供多种格式，选择“通用订阅”或“Shadowrocket 订阅”即可，部分机场也支持直接点击“一键导入到 Shadowrocket”自动拉起 App）。',
          '第二步：添加订阅到小火箭。打开 Shadowrocket，确保首页顶部的连接开关处于「关闭」状态，点击右上角的「+」号进入添加服务器页面；将第一行的「类型」从默认的 Shadowsocks 切换为「Subscribe（订阅）」；在「URL」栏长按粘贴刚才复制的订阅链接，「备注」栏可以填写品牌名称（如边缘节点），最后点击右上角「完成」。',
          '第三步：拉取节点列表。返回首页后，小火箭会自动拉取该订阅下的所有海外节点（如香港、日本、新加坡、美国）。如果未自动拉取，向左滑动订阅名称点击「更新」，或进入底部「设置 → 订阅」开启「打开时更新」和「自动后台更新」，这样当机场更换服务器或新增节点时，手机端会自动保持最新状态。',
          '第四步：配置智能分流与连接。点击首页的「全局路由（Global Routing）」，务必将其设置为「配置（Config）」——这是国内微信、淘宝直连且海外网站走代理的关键！随后点击「连通性测试」查看节点延迟，点选一个延迟低且符合需求的节点（例如访问 ChatGPT 选日本或美国节点），最后打开右上角总开关。首次连接时 iOS 会弹出“Shadowrocket 想添加 VPN 配置”，点击「允许」并验证面容 ID 或锁屏密码即可。',
        ],
        table: {
          headers: ['全局路由模式', '流量走向逻辑', '国内 App 表现', '适用场景'],
          rows: [
            ['配置（Config）', '按分流规则自动判断国内直连、海外走代理', '正常毫秒级直连，不耗流量', '99% 日常使用的默认首选'],
            ['代理（Proxy）', '所有网络请求强制走海外节点', '微信、国内视频变慢且浪费流量', '仅用于排查某网站是否漏过规则'],
            ['直连（Direct）', '全部请求不走代理', '正常直连', '临时关闭代理效果'],
            ['场景（Scene）', '根据 Wi-Fi 名称或蜂窝状态自动切换节点/直连', '可设为连特定 Wi-Fi 自动直连', '家庭软路由/公司内网环境自动化'],
          ],
        },
      },
      {
        heading: '三、iOS 50MB 内存红线与规则配置（Config）深度解析',
        paragraphs: [
          'iOS 系统对所有后台 VPN 扩展（Network Extension）设置了极其严格的 50MB 内存上限。一旦代理客户端加载了过于臃肿的域名规则集（例如几十万条未精简的去广告规则）或开启了过多耗时脚本，就会突破 50MB 限制被系统强行杀掉进程，表现为状态栏右上角的 `VPN` 图标突然消失、需要重新手动点开。',
          '因此，在点击小火箭底部「配置（Config）」标签页选择分流文件时，切忌盲目从网上导入号称“百万条全能去广告”的巨型 `.conf` 文件。小火箭自带的 `default.conf` 默认规则或主流精简规则（如内置 GeoIP CN + 常见海外域名分流）内存占用极低，足以保证 iPhone 在后台连续挂机数天不掉线。',
          '理解小火箭 `.conf` 规则文件的匹配顺序也非常关键：规则是从上到下逐行匹配的。通常最上方是特定海外服务规则（如 `OpenAI`、`YouTube`、`Netflix`），中间是海外常见域名代理规则，紧接着是 `GEOIP,CN,DIRECT`（国内 IP 段直接连接），最底部的 `FINAL` 兜底规则决定了未命中任何前置规则的未知海外流量走 `PROXY` 还是 `DIRECT`。如果发现某个小众海外学术网站打不开，可以在「配置 → 编辑配置 → 规则」中为其单独添加一条 `DOMAIN-SUFFIX` 指向 `PROXY`。',
        ],
      },
      {
        heading: '四、测速机制、按需连接与多机场订阅管理技巧',
        paragraphs: [
          '很多新手在首页点击「连通性测试」后，看到节点右侧显示 `120ms` 就以为万事大吉，或者看到一片 `超时` 就以为机场挂了。实际上，小火箭默认的测试方式可以在底部「设置 → 延迟测试方法」中切换：',
          '1. `TCP` 测试只检测本地到机场入口服务器的端口握手速度，哪怕落地服务器已经断网或被封，TCP 依然可能显示几十毫秒的绿字；2. `CONNECT` 测试（或 `URL` 测试）则会真正通过节点建立连接并请求一次测试网页，虽然数字通常会比 TCP 略大（例如 150ms–300ms），但只有它能真实反映节点此刻是否“真正能打开网页”。排查故障时务必切换为 `CONNECT` 或 `URL` 测试。',
          '如果你经常在家里 Wi-Fi 和户外 5G 之间切换，建议进入底部「设置 → 按需连接（On Demand）」，开启“按需连接”并在规则中配置“在所有网络下启用”或“排除特定家庭软路由 Wi-Fi”。配合多订阅管理功能（例如主用边缘节点月付 + 备用 100G 不限时流量包），当主订阅某条线路临时维护时，无需重新导入，直接在首页列表点选备用分组下的节点即可 2 秒恢复联网。',
        ],
        table: {
          headers: ['高阶设置项', '位置路径', '推荐配置', '核心作用'],
          rows: [
            ['延迟测试方法', '设置 → 延迟测试方法', 'CONNECT 或 URL 测试', '过滤假延迟，准确识别真实可用节点'],
            ['打开时更新订阅', '设置 → 订阅', '开启（并开自动后台更新）', '保持节点列表与机场后台实时同步'],
            ['UDP 转发', '节点编辑或全局设置', '按需开启（游戏/语音需开）', '支持 WhatsApp 语音、游戏及 QUIC 协议'],
            ['DNS 覆写', '配置 → 编辑配置 → 通用', '使用可靠 DoH 或系统默认', '防止运营商 DNS 污染导致分流失效'],
          ],
        },
      },
      {
        heading: '五、Shadowrocket 情景模式（Scene）与分流规则语法速查',
        paragraphs: [
          '当你同时在家庭、公司和移动 5G 环境下使用 iPhone 时，Shadowrocket 的「场景（Scene）」功能可以显著减少手动开关的麻烦。进入「设置 → 场景」或首页点击全局路由选择「场景」，你可以为特定 Wi-Fi（例如家里已经部署了软路由透明代理的 Wi-Fi 名称）绑定“直连（Direct）”策略，而当手机离开家门切换到蜂窝 5G 或公共 Wi-Fi 时自动切回“配置（Config）”模式。',
          '如果你需要针对某个新出的海外工具或公司内网地址微调分流规则，无需更换整个配置文件，只需在「配置 → 编辑配置 → 规则」中点击右上角添加一条规则即可。Shadowrocket 常用规则语法包括：`DOMAIN-SUFFIX`（匹配域名后缀，如 `openai.com`）、`DOMAIN-KEYWORD`（匹配域名关键词）、`IP-CIDR`（匹配特定 IP 网段，如公司内网 `192.168.10.0/24` 设为 `DIRECT`）以及 `GEOIP,CN,DIRECT`（国内 IP 直连）。注意新增的自定义规则一定要放在 `FINAL` 兜底规则之上才能生效。',
          '此外，对于使用 Safari 或第三方浏览器访问海外站点时偶发的“打不开但其他 App 正常”现象，建议进入手机系统「设置 → Safari 浏览器 → 隐藏 IP 地址」，若开启了“对跟踪器和网站”或苹果 iCloud 专用代理（Private Relay），可能会与 Shadowrocket 的本地分流产生路由冲突。日常配合机场使用时关闭系统自带的专用代理，把分流全权交给小火箭处理会更加稳定。',
        ],
        table: {
          headers: ['规则类型关键字', '典型写法示例', '适用场景说明'],
          rows: [
            ['DOMAIN-SUFFIX', 'DOMAIN-SUFFIX,claude.ai,美国节点', '最常用，精确匹配主域名及其所有子域名'],
            ['DOMAIN-KEYWORD', 'DOMAIN-KEYWORD,google,PROXY', '匹配包含指定关键词的域名，适合成组网站'],
            ['IP-CIDR', 'IP-CIDR,10.0.0.0/8,DIRECT,no-resolve', '企业内网或局域网设备直连，`no-resolve` 防额外 DNS 查询'],
            ['FINAL', 'FINAL,PROXY', '放在规则文件最末尾，兜底处理未命中前面规则的海外流量'],
          ],
        },
      },
      {
        heading: '六、常见报错排查与风险限制提醒',
        paragraphs: [
          '1. 导入订阅时提示“无效的订阅”或节点数为 0：九成是因为复制了官网注册页 URL，或者当前开着失效旧代理导致拉取失败。请先关闭小火箭顶部总开关，在 Safari 确认复制的是控制台「订阅链接」后重新粘贴添加。',
          '2. 连接后状态栏显示 `VPN` 图标，但 Safari 打不开任何海外网页：首先登录机场控制台确认套餐流量是否用尽或套餐是否已过有效期；其次检查手机系统时间是否为自动校准；最后切换为 `CONNECT` 测速确认节点是否存活。',
          '3. 使用 Hysteria2 或 VLESS-REALITY 节点时提示不支持或无法握手：务必前往 App Store（登录购买过小火箭的外区 ID）将 Shadowrocket 更新至最新版本，旧版本内核无法识别近两年新增的传输协议。',
          '4. 提醒使用边界：iPhone 开启小火箭后，如果要使用 ChatGPT 官方 App 或 Claude，切勿在首页选择香港（HK）节点，请手动选中日本、新加坡或美国节点；同时确认「全局路由」处于「配置」模式，防止国内抖音、B站视频把宝贵的机场流量迅速耗尽。',
          '5. 兼容新协议与本地 DNS 防泄露核查：如果你在机场后台看到 `VLESS-REALITY`、`Hysteria2` 或 `TUIC` 节点但小火箭无法连通，除了把 Shadowrocket 升级到最新版本外，还可以点击节点右侧的感叹号进入详情页，核对 `SNI` 伪装域名与传输层参数是否完整拉取；同时在「配置 → 编辑配置 → 通用」中关闭不必要的系统 IPv6 解析或指定可靠的 DoH 服务器（如 `https://dns.alidns.com/dns-query` 配合海外代理远端解析），防止部分运营商网络下出现 DNS 污染导致的假死与风控误判。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Shadowrocket 小火箭专题', href: '/clients/shadowrocket/' },
      { label: 'iPhone 订阅格式核对清单', href: '/articles/lt-37-iphone-subscription-checklist/' },
      { label: '边缘节点品牌档案', href: '/airports/bianyuan-jiedian/' },
      { label: '光年梯品牌档案（含 Hysteria2）', href: '/airports/guangnianti/' },
      { label: '订阅管理与安全规范', href: '/subscriptions/' },
    ],
    faqs: [
      { question: 'iPhone 用 Shadowrocket 必须一直开着顶部的 VPN 图标吗？', answer: '是的，iOS 系统机制决定了只有保持本地 VPN 通道开启，小火箭才能按「配置」规则接管并分流你的网络请求。' },
      { question: '为什么小火箭在后台放了一晚上，第二天早上需要重新点一下才联网？', answer: '部分 iOS 省电策略或 Wi-Fi/5G 切换瞬间会导致长连接重置，或者加载了过大规则集触发了 50MB 内存回收。建议精简规则并在「设置 → 按需连接」中启用自动重连。' },
      { question: '买完小火箭后可以在我的 iPad 上免费同步安装吗？', answer: '可以。只要 iPad 登录同一个购买过 Shadowrocket 的外区 Apple ID，在 App Store 已购项目中直接免费下载即可，无需重复付费。' },
      { question: '小火箭打开后，微信、支付宝和国内视频会消耗机场流量吗？', answer: '只要你的「全局路由」设为了「配置（Config）」，国内常用 App 均走本地直连，不会消耗机场套餐流量。' },
      { question: '小火箭可以配合机场的“一键导入”按钮使用吗？', answer: '可以。在 Safari 浏览器登录机场官网点击「一键导入到 Shadowrocket」会自动唤醒小火箭并完成添加；若浏览器拦截弹窗，手动复制 URL 按本文步骤添加同样只需 10 秒。' },
      { question: '为什么小火箭里同一个订阅，有时候节点后面显示“剩余流量”而有时候不显示？', answer: '这取决于机场后端是否在订阅响应头中下发了 `Subscription-Userinfo`。在「设置 → 订阅」中开启「显示流量」后，支持该标准的机场（如边缘节点、极连云）即可直接展示。' },
      { question: '更新小火箭 App 会导致我之前导入的订阅和节点丢失吗？', answer: '正常通过 App Store 覆盖更新不会丢失本地订阅与配置；但千万不要卸载重装，卸载会清空所有本地配置数据。建议在「配置」页面定期将自己修改过的自定义规则通过 iCloud Drive 导出备份一份。' },
      { question: '小火箭连接后，手机耗电量明显增加怎么优化？', answer: '耗电异常通常源于两方面：一是加载了包含数万条规则的臃肿第三方去广告配置，导致系统后台频繁扫描匹配；二是频繁在信号极差的弱网环境下重连 UDP 节点。改用精简默认分流配置并选择低丢包专线节点可显著改善续航。' },
    ],
  },
  {
    slug: 'new-15-sing-box-subscription-and-client-guide',
    title: 'Sing-box 机场订阅配置与客户端使用指南',
    seoTitle: 'Sing-box 机场订阅配置与客户端使用指南（全平台） | 梯子优选',
    description: '详尽介绍新一代通用代理平台 sing-box 的核心优势、全平台官方客户端获取方式、JSON 订阅导入方法、SRS 二进制规则集与常见配置误区。',
    keyword: 'Sing-box 机场',
    category: 'client',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-13',
    readingMinutes: 17,
    summary: '直接回答：sing-box 是面向 2026–2027 年的新一代全平台高性能通用代理核心，内存占用极低且原生支持 VLESS、REALITY、Hysteria2 等全部现代协议。使用 sing-box 时需从官网获取 sing-box 专用 JSON 订阅（或通过兼容客户端调用其内核），在官方图形客户端中导入 Profile 后启用服务即可。',
    sections: [
      {
        heading: '一、搜索问题直接回答：为什么越来越多人开始关注 sing-box',
        paragraphs: [
          '在 Clash 原版停止更新、移动与桌面端内存占用和协议碎片化日益明显的背景下，由开源社区打造的「sing-box」逐渐成长为与 Mihomo 并驾齐驱的新一代通用代理平台。它最大的特点在于「全平台官方统一」——不仅在 Windows 和 Linux 上性能优异，还在苹果 App Store（macOS / iOS / tvOS）和 Google Play（Android）上直接提供了官方原生的图形化客户端（GUI）。',
          '对于希望在 Mac、iPhone、Android 和 Windows 上使用同一套现代协议架构、且极其看重手机端省电与低内存占用的用户来说，sing-box 是一个非常值得掌握的选择。特别是随着苹果 Apple TV（tvOS）大屏观影需求的普及，官方免费的 sing-box tvOS 客户端结合 iCloud 同步，让客厅电视无需折腾旁路由也能轻松接入高速专线节点。',
        ],
      },
      {
        heading: '二、核心概念：sing-box 与 Clash/Mihomo 的本质差异',
        paragraphs: [
          '第一是「配置文件格式完全不同」。Clash 与 Mihomo 使用的是 YAML 格式配置文件（`.yaml`），而 sing-box 使用的是严格结构的 JSON 格式配置文件（`.json`）以及编译后的二进制规则集（`.srs`）。因此，你不能把一条纯粹的 Clash YAML 订阅链接直接塞进官方 sing-box App 里，否则会提示 JSON 解析失败。',
          '第二是「规则集执行效率与内存开销」。传统的文本域名规则文件动辄数 MB，加载进内存后需要构建庞大的前缀树，极易触发 iOS Network Extension 50MB 内存红线。sing-box 通过把文本规则编译为高度压缩的二进制 `.srs` 格式，大幅减少了移动端加载规则集时的内存峰值，在后台长时间运行依然非常省电稳健。',
          '第三是「全协议原生集成与严格校验」。无论是传统的 Shadowsocks、VMess、Trojan，还是最新的 VLESS-REALITY、Hysteria2、TUIC v5 与 WireGuard，sing-box 均在单一内核内原生实现，无需外挂额外插件。同时 sing-box 对配置文件语法极其严格，哪怕多了一个逗号或使用了旧版本已废弃的字段，都会在启动时明确报错，避免了“静默忽略错误导致配置不生效”的隐患。',
        ],
        table: {
          headers: ['对比项', 'sing-box 官方客户端', 'Clash Verge Rev / FlClash (Mihomo)'],
          rows: [
            ['配置文件格式', 'JSON（`.json`）+ SRS 二进制规则', 'YAML（`.yaml`）+ MRS/Text 规则'],
            ['苹果商店原生支持', '有官方免费 App（macOS / iOS / tvOS）', 'iOS 无官方 Clash，桌面端 GitHub 安装'],
            ['协议支持范围', 'VLESS / REALITY / Hysteria2 / TUIC / SS / Trojan', '同样支持全主流现代协议'],
            ['内存与能耗表现', '极低（针对 iOS 50MB 限制深度优化）', '桌面端充裕，移动端略高于 sing-box'],
            ['新手上手门槛', '需机场提供 sing-box 订阅或通过 v2rayN 调度', '绝大多数机场原生直接输出 Clash 订阅'],
          ],
        },
      },
      {
        heading: '三、sing-box JSON 配置五大核心模块拆解',
        paragraphs: [
          '即使你只使用机场提供的现成远程订阅，看懂 sing-box JSON 配置的五大顶层字段也能帮你快速定位 90% 的故障：',
          '1. `dns` 模块：定义了 `servers`（例如国内直连 DNS `223.5.5.5` 与海外加密 DNS 或 FakeIP 池）以及 `rules`（决定哪些域名由哪个 DNS 解析）。在现代 sing-box 配置中，必须确保海外域名不走本地未加密 DNS，防止 DNS 泄露与污染。',
          '2. `inbounds` 模块：负责接收本机流量的入口。官方客户端通常默认开启 `tun` 入站（接管全系统底层流量，包括终端、桌面软件与浏览器）和可选的本地 `mixed`（HTTP/SOCKS5）入站端口。',
          '3. `outbounds` 模块：存放从机场拉取的全部代理节点（如香港、日本、美国节点）、`selector`（手动选择组）、`urltest`（自动测速组）以及 `direct`（直连出站）和 `block`（拦截出站）。',
          '4. `route` 模块：整个流量的指挥官。除了传统的 `rules` 路由表外，它还引用了 `rule_set`（远程 `.srs` 二进制规则集）与 `action: sniff`（协议嗅探）。嗅探功能可以在应用发出纯 IP 请求时自动还原出真实域名，从而让分流规则精准命中。',
        ],
      },
      {
        heading: '四、获取与导入机场订阅的两种实用路径',
        paragraphs: [
          '路径一（最推荐）：直接使用机场官网提供的 sing-box 专用订阅。现在越来越多主流面板（包括兼容全平台订阅的边缘节点、极连云、光年梯等后端体系）在「一键订阅」菜单中已经开始提供 sing-box 格式链接。登录控制台复制对应格式的 URL，打开官方 sing-box 客户端 → 进入「Profiles」→ 点击「New Profile」→ 类型选择「Remote」并粘贴链接保存，随后在 Dashboard 打开开关即可。',
          '路径二：在桌面端 v2rayN 中调用 sing-box 内核。如果你所选的机场暂时只提供通用 Base64 订阅或 Clash 订阅，Windows 用户可以在 v2rayN 中导入通用订阅后，在设置里将核心类型切换为 `sing-box`，由 v2rayN 自动帮你生成对应的 JSON 运行配置，既能享受 sing-box 内核的高性能与低内存，又省去了手工编写 JSON 的麻烦。',
          '路径三（进阶自建或本地转换）：若你使用的是 macOS 或 iOS 且机场面板暂未直接暴露 sing-box 按钮，可以先尝试在订阅链接末尾拼接常见的面板参数（如 `&flag=sing-box` 或联系机场工单确认是否已适配），或者在本地搭建开源的订阅转换服务。切记不要把个人订阅链接直接粘贴到网上来历不明的第三方在线转换站点。',
        ],
      },
      {
        heading: '五、移动端（SFI/SFM/SFA）与桌面端配置排错指南',
        paragraphs: [
          '在 iOS（SFI）和 macOS（SFM）上通过外区 App Store 安装官方 sing-box 后，首次启动会请求添加系统 VPN 权限，确认允许即可。在启用远程订阅 Profile 时，建议在 Profile 设置里打开 `Auto Update`（例如设置 `1440` 分钟自动同步一次），确保节点端口或密码变更时自动拉取最新配置。',
          '常见故障排查：1. 导入远程 Profile 时提示 `decode config: json: cannot unmarshal...` 或语法错误：首先检查你复制的是否真的是 sing-box JSON 订阅（用浏览器直接访问该链接，开头应为 `{` 大括号，如果是 `proxies:` 开头则是 Clash YAML）；其次核对官方 sing-box App 版本与订阅模板版本是否匹配（例如新版 sing-box 1.11+ 与 1.12+ 对部分 `dns` 和 `route` 废弃字段校验极严）。',
          '2. 连接成功但网页打不开或国内网站变慢：进入官方客户端的「Logs（日志）」页面观察实时请求记录，如果看到国内域名走了代理节点，说明 `.srs` 规则集尚未成功下载（首次启动需要联网拉取远程 `geosite-cn.srs`）；如果日志提示 `dns` 超时，检查本地网络是否屏蔽了配置中指定的 DoH 服务器。',
          '3. 在 Windows/macOS 上同时运行了 Clash Verge Rev 与 sing-box：两者都会尝试创建虚拟 TUN 网卡或占用本地端口，使用前务必彻底退出另一个代理软件，避免路由表冲突导致断网。',
        ],
        table: {
          headers: ['平台客户端名称', '获取渠道', '核心特性与注意事项'],
          rows: [
            ['SFI (sing-box for iOS)', '外区 App Store 免费下载', '支持 iCloud Profile 同步，极省电，注意远程 SRS 规则首次拉取'],
            ['SFM (sing-box for macOS)', '外区 App Store / GitHub', '原生系统扩展或独立应用，支持系统代理与 TUN 模式'],
            ['SFA (sing-box for Android)', 'Google Play / GitHub APK', '支持按 App 分应用代理（Include/Exclude Packages）'],
            ['SFT (sing-box for tvOS)', '外区 App Store（Apple TV）', '可同步 iPhone Profile，客厅大屏看 Netflix/YouTube 4K 利器'],
          ],
        },
      },
      {
        heading: '六、sing-box 1.11+ 现代配置规范与 TUN 局域网互通排查',
        paragraphs: [
          '随着 sing-box 核心迭代至 1.11 及 1.12+ 版本，官方移除了大量早期版本中容易引起歧义的旧字段（例如 `route.rules` 中直接写 `inbound` 嗅探参数的方式已统一迁移为独立的 `action: sniff` 路由动作，且出站 `outbound` 中的特殊 `dns` 类型也被新的 `action: hijack-dns` 所替代）。这也是为什么部分老旧机场模板在新版官方 SFI/SFM 客户端上会直接弹出 `legacy outbound/dns rule` 报错的根本原因。',
          '当你在 macOS（SFM）或 Windows 上开启 sing-box 的 `tun` 模式后，如果发现本地 Docker 容器、虚拟机、WSL2 或局域网 NAS/打印机无法访问，核心原因通常是 `auto_route` 接管了全部路由表或 `strict_route` 开启了严格防泄露路由。排查方案包括：第一，在 `route.rules` 顶部显式放行私有局域网 IP 段（`ip_is_private: true` 指向 `direct`）；第二，确认 `tun` 入站中的 `exclude_package`（安卓）或 `route_exclude_address` 排除了公司 VPN 或内网特定网段；第三，在 macOS 上不要同时开启系统代理与 TUN 的冲突端口，让 sing-box 统一通过 TUN 接管即可。',
          '另外，对于 iPhone 端使用 SFI（sing-box for iOS）的用户，如果在切换 Wi-Fi 与 5G 后发现网页短暂卡死，建议检查 Profile 中的 `dns` 策略是否开启了 `independent_cache: true`（按网络环境隔离 DNS 缓存）以及 `strategy` 是否匹配当前网络（例如国内家庭宽带如果没有原生 IPv6 出口，强行使用 `prefer_ipv6` 会导致大量超时等待，设为 `ipv4_only` 或 `prefer_ipv4` 通常响应更快）。',
        ],
        table: {
          headers: ['sing-box 典型报错或异常', '技术根因', '针对性解决思路'],
          rows: [
            ['json: cannot unmarshal / legacy field', '机场订阅模板字段版本滞后于新版客户端', '联系机场更新模板，或暂用 v2rayN/Shadowrocket'],
            ['开启 TUN 后局域网 NAS 无法访问', '私有 IP 段未在 `route` 中优先放行直连', '确认规则顶部包含 `ip_is_private -> direct`'],
            ['SFI 后台挂机一段时间后断流', '远程 `.srs` 规则过大或 DNS 缓存未随网络切换刷新', '精简不必要规则集，开启 `independent_cache`'],
            ['IPv6 网络下连接海外站转圈', '本地无有效 IPv6 路由却优先解析了 AAAA 记录', '在 `dns.strategy` 中调整为 `ipv4_only` 或 `prefer_ipv4`'],
          ],
        },
      },
      {
        heading: '七、风险、限制与决策建议',
        paragraphs: [
          'sing-box 的优势在于架构先进、跨平台一致、支持全现代协议且内存占用极低，但它的官方文档更偏工程化，手写 JSON 配置文件对非技术用户门槛较高，且部分机场的订阅模板更新速度可能滞后于 sing-box 客户端大版本的字段弃用节奏。',
          '因此，普通用户的稳妥决策是：如果目标机场（如边缘节点、极连云、光年梯）官网面板直接提供了现成的 sing-box 远程订阅，那么在 iPhone/Mac/Apple TV 上直接使用官方 sing-box 客户端非常省心；如果机场暂未提供原生 sing-box 订阅，桌面端直接使用 Clash Verge Rev（Mihomo）、iPhone 直接使用 Shadowrocket 是兼容性更好、排错成本更低的替代方案。',
          '对于希望在 macOS 或 Windows 长期使用 sing-box 内核的高级用户，还可以养成通过「Dashboard → Connections（连接监控）」排查规则命中的习惯：打开任何网页时，如果发现目标域名命中了 `final` 兜底规则而非预期的 `geosite-cn` 或 `openai` 规则组，就能第一时间定位是 `.srs` 规则集未更新还是 DNS 嗅探未生效。同时建议在多台苹果设备间通过 iCloud Drive 同步同一份精简后的远程 Profile 配置文件，既能保持 iPhone、iPad、Mac 与 Apple TV 的分流逻辑完全一致，又能避免重复手动维护多份订阅链接。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'sing-box 专题页面', href: '/clients/sing-box/' },
      { label: '四端设备适配兼容矩阵', href: '/devices/' },
      { label: '光年梯品牌档案（支持 VLESS/Hysteria2）', href: '/airports/guangnianti/' },
      { label: '订阅管理与链接安全', href: '/subscriptions/' },
      { label: '同一订阅在不同客户端显示不同的原因', href: '/articles/lt-34-same-sub-different-client-views/' },
    ],
    faqs: [
      { question: '官方 sing-box App 是免费的吗？', answer: '是的，sing-box 核心及官方发布的 iOS/macOS/Android/tvOS 客户端均为开源免费软件（iOS/macOS 需使用非中国大陆区 Apple ID 下载）。' },
      { question: '为什么我把 Clash 订阅链接粘贴到 sing-box 里报错？', answer: '因为 Clash 订阅返回的是 YAML 格式，而官方 sing-box 客户端只识别 JSON 格式的配置文件，请确认复制的是 sing-box 专用订阅格式。' },
      { question: 'sing-box 和 Mihomo 哪个速度更快？', answer: '代理转发吞吐性能主要取决于机场节点线路质量，两个现代内核在本地加解密性能上都非常充裕，普通宽带下感受不到速度差异，sing-box 主要胜在更低的内存占用与官方苹果生态支持。' },
      { question: 'Apple TV 可以用 sing-box 吗？', answer: '可以。sing-box 官方提供 tvOS 版本，且支持通过 iCloud 同步 iPhone/Mac 上配置好的 Profile 文件到 Apple TV 上使用。' },
      { question: '如果机场控制台里没有写“sing-box 订阅”按钮怎么办？', answer: '可提交工单咨询客服订阅接口是否支持 `flag=sing-box` 参数，或者直接选用原生支持更广泛的 Clash Verge Rev 与 Shadowrocket。' },
      { question: '为什么刚导入 sing-box 远程配置时，打开国内外网站都很卡？', answer: '因为配置里引用的远程 `.srs` 二进制规则集需要在首次连接时下载缓存；等待十几秒规则缓存完成后，国内直连与海外分流就会恢复正常速度。' },
      { question: 'sing-box 提示“deprecated”或配置校验失败怎么办？', answer: '这通常是因为客户端升级到了最新大版本而机场模板仍使用旧字段。可先联系机场更新模板，或临时改用支持同款协议的 Shadowrocket / Clash Verge Rev。' },
      { question: '在 Android 手机上使用官方 sing-box (SFA) 如何避免后台被杀？', answer: 'Android 系统对后台代理进程限制较严，建议在手机系统设置中将 sing-box 的电池优化设为“无限制/不优化”，并在最近任务界面将其锁定；同时可在 SFA 的分应用代理（Exclude Packages）中排除微信、支付宝、银行类及国内视频 App，既省电又能彻底避免国内应用走错代理链路。' },
      { question: 'sing-box 的“URLTest（自动测速）”分组适合用来跑 AI 工具吗？', answer: '不建议。URLTest 会每隔几分钟自动测速并切换至延迟最低的节点，容易导致香港节点被选中或出口 IP 在不同国家间频繁跳变。建议在 sing-box 的 Dashboard 中针对 AI 策略组使用 `selector`（手动选择）固定在一个稳定的美国或日本节点上。' },
      { question: '为什么 macOS 上运行官方 sing-box (SFM) 后，本地终端 curl 依然不走代理？', answer: '在 SFM 中，如果你只开启了普通系统代理而未在 Profile 的 `inbounds` 中启用 `tun` 入站，终端命令行默认不会读取系统代理设置。确认使用带有 `tun` 入站的远程订阅并在系统网络扩展中授予权限，即可让终端与桌面 IDE 自动走分流规则。' },
      { question: 'sing-box 客户端更新远程订阅失败（提示超时或 TLS 错误）怎么办？', answer: '首先确认当前没有开启失效的旧代理导致拉取环路；其次若机场官网主域名被本地屏蔽，可尝试先临时连上一条可用节点，再进入 Profiles 页面点击更新远程配置。' },
    ],
  },
  {
    slug: 'new-16-v2rayn-pc-tizi-configuration-guide',
    title: 'V2rayN 电脑梯子配置教程：订阅导入、节点管理与常见问题',
    seoTitle: 'V2rayN 电脑梯子配置教程：订阅导入与多内核管理 | 梯子优选',
    description: '详尽的 Windows 电脑端 v2rayN 使用教程：完整版下载、订阅分组添加与更新、自动配置系统代理、绕过大陆路由以及 Xray/sing-box/Mihomo 内核切换。',
    keyword: 'V2rayN 机场推荐',
    category: 'client',
    categoryLabel: '客户端教程',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-13',
    readingMinutes: 17,
    summary: '直接回答：v2rayN 是 Windows 平台历史悠久且功能极强的开源代理客户端，支持 Xray-core、sing-box 与 Mihomo 多内核自由切换。配置只需三步：下载含核心的完整版解压 → 在「订阅分组」中添加机场订阅链接并更新 → 在底部开启「自动配置系统代理」与「绕过大陆」路由即可。',
    sections: [
      {
        heading: '一、搜索问题直接回答：为什么很多 Windows 老用户依然偏爱 v2rayN',
        paragraphs: [
          '虽然 Clash Verge Rev 凭借现代化的 UI 成为了许多桌面用户的首选，但在 Windows 平台上，v2rayN 依然拥有庞大的忠实用户群。它的核心优势在于“极致的轻量、绿色免安装以及多内核调度能力”。',
          'v2rayN 本身是一个极简的图形壳程序，解压后直接双击即可运行，内存占用通常只有几十 MB；同时它支持把市面上主流的三大底层内核——Xray-core、sing-box 与 Mihomo——统一集成在同一个软件界面里。这意味着无论机场下发的是 VMess、VLESS-REALITY、Trojan、Shadowsocks 还是 Hysteria2 节点，v2rayN 都能游刃有余地调度连接，甚至还支持导入 Clash YAML 订阅并自动调用 Mihomo 内核运行。',
        ],
      },
      {
        heading: '二、下载准备与目录解压规范（新手最易踩坑点）',
        paragraphs: [
          '从官方 GitHub Release 页面下载 v2rayN 时，一定要看清压缩包文件名：新手强烈建议选择带有 `With-Core` 字样的完整包（例如 `v2rayN-windows-64-With-Core.zip`），里面已经内置了所需的内核可执行文件（包括 `xray.exe`、`sing-box.exe` 与 `mihomo.exe`）；如果误下载了不含核心的精简包，启动连接时会提示找不到核心文件而无法联网。',
          '下载完成后，请将压缩包完整解压到一个固定且路径不含中文、空格或特殊字符的文件夹（例如 `D:\\Tools\\v2rayN`），切勿直接在压缩软件预览窗口里双击 `v2rayN.exe` 运行，否则软件没有写入权限，无法保存配置和订阅数据，甚至每次重启都会变成空白状态。',
          '另外，由于部分安全软件（包括 Windows Defender）有时会对开源代理内核进行误报隔离，导致 `xray.exe` 被静默删除。在确认安装包来自官方 GitHub 发布页且哈希校验无误的前提下，建议提前在 Windows 安全中心将 `D:\\Tools\\v2rayN` 整个目录添加到排除项中，避免用着用着突然报错“核心启动失败”。',
        ],
      },
      {
        heading: '三、订阅导入、测速与路由分流设置五步法',
        paragraphs: [
          '第一步：添加订阅分组。打开 v2rayN 主界面，点击顶部菜单栏「订阅分组 → 订阅分组设置 → 添加」，在「备注」填入品牌名称（如边缘节点），在「可选地址（Url）」粘贴从机场官网控制台复制的「通用订阅链接（Base64 / V2Ray 格式）」，点击确定保存。如果你有多家机场（例如主力 + 备用），可以分别建立多个订阅分组。',
          '第二步：更新全部订阅。回到主界面，点击顶部「订阅分组 → 更新全部订阅（不通过代理）」。注意这里优先选“不通过代理”更新，避免本地旧代理状态干扰拉取。更新成功后，主界面列表就会显示全部可用节点。',
          '第三步：批量测速与选择节点。按 `Ctrl + A` 全选节点后点击右键，选择「测试服务器真连接延迟（Ctrl + R）」。等待几秒后，按延迟列排序，双击选择一个延迟较低且倍率为 1.0x 的目标地区节点（选中行会变成活动状态，或按下 `Enter` 键设为活动服务器）。',
          '第四步：配置路由模式（关键）。在软件底部状态栏找到「路由」下拉框，选择「绕过大陆（Bypass Mainland）」（或自定义白名单规则），确保国内网站与微信直连。切勿长期停留在“全局（Global）”模式，否则国内网盘下载和视频播放会迅速消耗机场流量。',
          '第五步：开启系统代理。在底部状态栏将「系统代理」下拉框切换为「自动配置系统代理」，软件托盘图标会变为红色或蓝色激活状态，此时即可打开浏览器访问海外网页。',
        ],
        table: {
          headers: ['底部状态栏选项', '推荐日常设置', '作用说明'],
          rows: [
            ['系统代理', '自动配置系统代理', '接管 Chrome/Edge 等浏览器流量，退出软件自动清理'],
            ['路由', '绕过大陆（Bypass Mainland）', '国内 IP 与域名直连，境外流量走选中节点'],
            ['Tun 模式', '日常关闭，命令行需要时开启', '需管理员权限运行，接管终端与全部桌面软件'],
            ['核心类型（设置内）', 'Xray / sing-box / Mihomo', '决定实际转发引擎，新版 v2rayN 可按协议自动匹配'],
          ],
        },
      },
      {
        heading: '四、多内核切换、自定义路由与局域网共享进阶',
        paragraphs: [
          'v2rayN 的一大杀手锏在于「核心类型设置（设置 → 核心类型设置）」。通常情况下，Shadowsocks、VMess、VLESS（含 REALITY）与 Trojan 节点默认由 `Xray` 内核驱动即可获得极佳的稳定性；而当你的机场下发了 `Hysteria2` 或 `TUIC` 节点时，v2rayN 会自动调用 `sing-box` 或 `mihomo` 内核来握手。如果发现某类新协议节点死活连不上，首先检查对应内核在核心设置里是否绑定正确，并利用顶部「检查更新 → 更新核心」将内核升至最新版。',
          '在路由精细化管理方面，v2rayN 支持「设置 → 路由设置」中的规则集管理。你可以将默认的“绕过大陆”规则集复制一份，在其中手动添加自定义直连或代理规则。例如把 `domain:openai.com`、`domain:chatgpt.com` 单独指定规则，或者把公司内网域名加入直连列表；同时建议定期点击「检查更新 → 更新 Geo 文件（GeoIP / GeoSite）」，保证国内 IP 库与海外域名库保持最新。',
          '对于开发者或有局域网多设备共享需求的用户，v2rayN 默认在本地开启了混合代理端口（通常为 `10808` SOCKS5/HTTP 端口，可在软件左下角状态栏直接看到具体端口号）。在终端里运行 `set https_proxy=http://127.0.0.1:10808`（PowerShell 为 `$env:HTTPS_PROXY="http://127.0.0.1:10808"`），即可在不开启全局 TUN 模式的情况下让 Git、Python、pip、npm 快速走代理；若需让同一局域网下的手机或 PS5/Switch 借用电脑网络，只需在「参数设置」中勾选「允许来自局域网的连接」，并在其他设备的 Wi-Fi 代理里填入电脑局域网 IP 与端口即可。',
        ],
        table: {
          headers: ['进阶功能', '操作路径与核心参数', '适用场景'],
          rows: [
            ['命令行/IDE 走代理', '读取左下角本地端口（如 10808）或开启 Tun 模式', 'GitHub 克隆、npm/pip 安装包、Cursor/CLI 工具'],
            ['更新 Geo 资源库', '检查更新 → 更新 GeoSite / GeoIP', '修复新出现的国内网站误走代理或海外网站误直连'],
            ['多机场订阅隔离', '订阅分组设置 → 新建多个独立分组', '主力月付（如边缘节点）+ 备用不限时包一键切换'],
            ['启用 Tun 模式', '右键以管理员身份运行 v2rayN → 开启底栏 Tun', '接管不尊重系统代理的桌面软件、游戏与 Docker'],
          ],
        },
      },
      {
        heading: '五、v2rayN 三大内核性能对比与局域网代理安全边界',
        paragraphs: [
          '在 v2rayN 的日常使用中，很多用户会纠结“到底该把默认内核设为 Xray、sing-box 还是 Mihomo”。从底层工程特征来看：对于传统的 VMess、VLESS（含 REALITY）和 Trojan 节点，`Xray-core` 经过多年打磨，内存占用极低且单线程吞吐表现稳定，是 Windows 端的默认稳妥之选；对于机场新增的 `Hysteria2` 或 `TUIC` 基于 QUIC 的 UDP 加速协议，则必须依赖 `sing-box` 或 `Mihomo` 内核才能正确握手（新版 v2rayN 默认会按协议自动分派内核，无需手动频繁切换）。',
          '如果你在公司或校园网等公共 Wi-Fi 下使用 v2rayN，务必注意「允许来自局域网的连接（Allow LAN）」的开关状态。日常仅本机使用时请保持关闭状态，避免同局域网内的其他陌生设备扫描到你的 `10808` 端口并蹭用你的机场流量；只有当你需要临时给身旁的手机、Switch 游戏机或局域网测试机共享代理时才打开它，并在使用完毕后及时关闭。',
          '此外，对于经常需要在多个不同地区节点间切换的用户（例如白天用香港查资料、晚上用美国跑 AI、周末用新加坡看流媒体），建议善用 v2rayN 的「服务器列表排序与分组」功能：在测速后按延迟排序时，同时留意节点名称中的倍率标识（优先选 `1.0x`），并为常用节点设置不同的备注前缀或直接按快捷键切换，避免误点高倍率中转节点造成套餐流量异常消耗。',
        ],
        table: {
          headers: ['v2rayN 内核选择', '最擅长的协议类型', '内存与路由特点'],
          rows: [
            ['Xray-core', 'VLESS-REALITY / VMess / Trojan / SS', '极轻量稳定，Windows 老牌主力核心'],
            ['sing-box', 'Hysteria2 / TUIC / VLESS / TUN 模式', '全协议支持、TUN 虚拟网卡性能优异'],
            ['Mihomo', '直接解析 Clash YAML 订阅与规则集', '适合直接导入机场 Clash 订阅链接运行'],
          ],
        },
      },
      {
        heading: '六、常见报错诊断与系统时间校准原则',
        paragraphs: [
          '1. 节点真连接延迟全部显示 `-1` 或超时：这是新手最高频的问题之一。首先请右键点击 Windows 右下角时间，进入“调整日期和时间”，点击「立即同步」——因为 VMess、VLESS、Trojan 与 TLS 握手对客户端与服务器的系统时间误差非常敏感（通常要求误差小于 90 秒），一旦电脑主板电池没电或系统时间慢了几分钟，所有节点都会握手失败；其次确认订阅是否需要更新。',
          '2. 托盘图标已开启“自动配置系统代理”但浏览器提示“代理服务器未响应”或端口被占用：检查是否同时开着 Clash Verge Rev、雷神/UU 等游戏加速器或其他代理工具占用了默认的 `10808` / `10809` 本地端口。解决方法是在「参数设置 → 基础设置」中更换一个冷门本地端口（如 `20808`），或彻底退出冲突软件。',
          '3. 开启「Tun 模式」失败：v2rayN 的 Tun 模式依赖 `sing-box` 创建虚拟网卡，Windows 系统要求必须具备管理员权限。请彻底退出 v2rayN 后，右键 `v2rayN.exe` 选择「以管理员身份运行」，再打开底部 Tun 开关。',
          '4. 风险与使用建议：v2rayN 非常轻量透明，但在针对“单一域名（如只让 Claude 走美国、日常网页走香港）”的策略组可视化切换上不如 Clash Verge Rev 直观。如果你习惯简洁列表、多内核可控以及绿色免安装便携体验，v2rayN 是 Windows 端的绝佳搭档；若需要精细的多地区策略组自动化分流，建议配合 Clash Verge Rev 使用。',
          '5. 订阅更新防覆盖与配置备份习惯：在 v2rayN 中，每次点击「更新全部订阅」都会以机场服务器最新下发的列表为准覆盖该分组内的原有节点。因此，如果你手动修改过某个节点的别名或测试过特定路由规则，建议定期将 v2rayN 安装目录下的 `guiConfigs` 文件夹（存放了你的全部订阅分组、自定义路由规则与软件参数）压缩备份到网盘或本地其他磁盘；这样即使更换新电脑或重装系统，只需解压完整包并覆盖 `guiConfigs`，十秒钟内就能恢复所有节点分组与分流习惯。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'v2rayN 专题页面', href: '/clients/v2rayn/' },
      { label: 'Windows 客户端订阅格式兼容清单', href: '/articles/lt-35-windows-client-sub-formats/' },
      { label: '电脑梯子推荐指南', href: '/articles/new-04-pc-tizi-windows-macos-guide/' },
      { label: '问题诊断中心', href: '/diagnostics/' },
      { label: '边缘节点品牌档案', href: '/airports/bianyuan-jiedian/' },
    ],
    faqs: [
      { question: 'v2rayN 导入机场提供的 Clash 订阅链接能用吗？', answer: '最新版 v2rayN 已经支持直接导入 Clash YAML 订阅（底层会自动调用 Mihomo 核心解析），不过为了获得最完整的节点列表和最佳兼容性，仍优先推荐从机场后台复制“通用订阅（V2Ray/Base64）”链接。' },
      { question: 'v2rayN 测试的“Tcping”和“真连接延迟”有什么区别？', answer: 'Tcping 只测试目标服务器端口是否能三次握手，而「真连接延迟」是通过代理协议真实握手并请求一次轻量网页，后者更能准确反映节点当前是否真正可用。' },
      { question: '如何让 v2rayN 开机自动启动？', answer: '点击顶部「设置 → 参数设置 → 基础设置」，勾选「开机启动」即可（若需默认开启 TUN 模式，则需同时配置以管理员权限运行）。' },
      { question: 'v2rayN 可以同时导入多家机场的订阅吗？', answer: '可以。在「订阅分组设置」里为每家机场新建一个独立分组，软件界面上方会出现对应的分组标签页，点击即可切换查看不同品牌的节点。' },
      { question: '退出 v2rayN 前需要手动关闭系统代理吗？', answer: '正常右键托盘图标点击「退出」时，v2rayN 会自动恢复系统代理设置；只有当进程被强制杀掉或电脑异常断电时，才可能需要去 Windows 网络设置里手动关闭代理。' },
      { question: '为什么 v2rayN 的真连接延迟测试显示 200ms，但打开网页感觉还挺快？', answer: '真连接延迟包含一次完整的 TLS 握手与测试页 HTTP 往返时间，数值天然高于纯 Ping 或 Tcping。只要真连接延迟在 100ms–400ms 且不丢包，日常网页与高清视频体验就会很流畅。' },
      { question: 'v2rayN 更新订阅后，为什么原来正在使用的节点被重置了？', answer: '如果机场后端调整了节点名称或更换了中转入口，旧节点标识会失效。更新订阅后只需按 `Ctrl + R` 重新测速并双击选中新节点即可。' },
      { question: '为什么开启 v2rayN 的 Tun 模式后，部分国内游戏延迟变高或无法登录？', answer: '因为游戏客户端大量使用 UDP 端口通信，且部分国内游戏反作弊程序会检测虚拟网卡路由。日常玩国内游戏时建议关闭 Tun 模式（仅保留「自动配置系统代理」供浏览器使用），或将游戏进程与网段加入自定义直连白名单。' },
      { question: 'v2rayN 托盘图标变成蓝色或红色分别代表什么含义？', answer: '通常情况下，蓝色代表仅开启了代理内核但未开启系统代理，红色代表已经开启了「自动配置系统代理」，紫色或特定图标则常用于提示 Tun 模式或特殊路由状态；无论哪种颜色，都可在主界面底部的状态栏直观确认当前系统代理与路由的真实开关。' },
    ],
  },
];
