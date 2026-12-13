import type { ArticleItem } from './types';

export const LONGTAIL_5_SUB: ArticleItem[] = [
  {
    slug: 'lt-33-subscription-vs-signup-links',
    title: '订阅链接和注册链接有什么区别？新手导入报错的最常见原因',
    seoTitle: '机场订阅链接和注册链接有什么区别？ | 梯子优选',
    description: '明确区分官网注册链接（用于浏览器打开后台）与客户端订阅链接（用于导入 Clash/Shadowrocket），并给出正确的复制导入路径。',
    keyword: '订阅链接和注册链接有什么区别',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-12',
    readingMinutes: 11,
    summary: '直接回答：注册链接是用来在浏览器里打开机场官网、完成账号注册与套餐购买的网页入口；订阅链接则是购买套餐后，在官网仪表盘内生成的加密配置文件地址，专门用于粘贴到 Clash Verge Rev、Shadowrocket 或 v2rayN 等代理客户端中拉取节点。两者在 URL 结构、鉴权方式与返回内容格式上完全不同，混用必然导致客户端解析报错。',
    sections: [
      {
        heading: '一、直接结论：两类链接的定位与边界',
        paragraphs: [
          '对于初次接触机场订阅服务的用户而言，最常出现的导入失败往往并非线路故障，而是把“官网注册链接”直接复制进了代理客户端的订阅输入框。从功能边界来看，注册链接本质上是一个带推荐参数或网关标识的网页 URL（例如常见的 `#/register?code=...` 或线路检测入口），它的唯一职责是在 Chrome、Edge 或 Safari 等浏览器中渲染出登录、注册、工单与套餐结算页面。',
          '相对地，订阅链接（Subscription URL）是用户在完成注册并开通有效套餐后，由机场后端面板（如 V2Board、SSPanel 等管理框架）为该账号单独签发的配置拉取接口。它通常包含一串不可逆或可重置的随机 Token，客户端向该地址发起 HTTP/HTTPS GET 请求时，服务端不会返回 HTML 网页，而是返回 YAML 配置文件、Base64 编码节点列表或 JSON 结构化规则。',
          '正因为两者返回的数据载荷完全不同，当你把注册链接填进 Clash Verge Rev、Shadowrocket 或 FlClash 时，客户端尝试将 HTML 登录页源码当作 YAML 节点配置进行解析，自然会立即抛出“无效的配置文件”“YAML syntax error”或“未发现有效节点”等报错提示。',
        ],
      },
      {
        heading: '二、核心概念拆解：HTML 网页入口与配置下发接口',
        paragraphs: [
          '要彻底分清两类链接，可以从网络请求与响应头的角度理解它们的底层差异。浏览器访问官网注册链接时，服务器返回的是 `Content-Type: text/html` 的前端单页应用（SPA）资源，需要浏览器执行 JavaScript 脚本来加载登录表单、支付网关与套餐列表，这个过程依赖 Cookie 或浏览器本地存储（LocalStorage）维持会话状态。',
          '而代理客户端拉取订阅链接时，客户端并不会启动完整的前端渲染引擎，它只是一次轻量的接口请求。机场订阅服务端会校验 URL 路径或查询参数中的 `token` 字段，确认该账号当前处于有效期内且仍有剩余流量，随后根据客户端发送的请求头动态拼装一份纯文本配置（`text/plain` 或 `application/yaml`）。',
          '此外，两者在生命周期与安全属性上也有明显区别。官网注册链接通常面向公开检索或品牌推荐展示，多个用户看到的官网入口域名可能相同；而订阅链接等同于你个人账号的节点使用凭证，任何拿到你订阅链接的人都可以直接导入并使用你的套餐流量。因此，注册链接可以公开收藏，订阅链接则必须像密码一样妥善保管，切勿直接截图或转发到公开社群。',
        ],
      },
      {
        heading: '三、多维度深度对比：格式特征、鉴权机制与客户端行为',
        paragraphs: [
          '在实际排查中，我们可以从链接特征、鉴权逻辑、更新机制与容错表现四个维度快速区分手头的 URL 到底属于哪一类。首先是路径特征：注册链接往往带有 `#/register`、`#/login`、`code=` 或线路检测落地页标识；而订阅链接常见路径为 `/api/v1/client/subscribe?token=...`、`/link/...` 或带有 `flag=clash`、`sub=` 等客户端适配参数。',
          '其次是鉴权机制的差异。注册链接即使不携带任何个人身份令牌也能正常打开网页（最多只带邀请码）；订阅链接则强依赖账号级 Token。一旦你在官网控制台点击了“重置订阅链接”，旧的 Token 会立刻作废，客户端更新时就会返回 HTTP 403 或 404，而官网注册与登录入口本身并不会受到任何影响。',
          '再看客户端响应头与流量头部信息的传递。正规的订阅接口在返回节点配置的同时，还会在 HTTP 响应头中附带 `Subscription-Userinfo` 字段，用来向 Clash Verge Rev、Shadowrocket 等客户端同步已上传流量、已下载流量、总流量配额以及套餐到期时间戳。如果你发现客户端导入后完全没有流量与到期时间显示，大概率是误填了非标准订阅地址或直接填入了网页链接。',
        ],
        table: {
          headers: ['对比维度', '官网注册 / 登录链接', '客户端订阅链接（Subscription URL）'],
          rows: [
            ['核心用途', '在浏览器中打开控制台，完成注册、充值、看公告与提交工单', '粘贴到代理客户端中，自动拉取并更新海外代理节点与分流规则'],
            ['常见 URL 特征', '包含 `#/register`、`#/login`、`?code=` 或线路检测页路径', '包含 `subscribe?token=`、`/link/`、`sub=` 或长串随机校验码'],
            ['服务器返回内容', 'HTML 网页源码与前端 JS/CSS 资源', 'YAML 配置（Clash）、Base64 文本（v2rayN）或 JSON（sing-box）'],
            ['安全与隐私属性', '公开入口，可收藏或分享给他人注册', '个人私密凭证，泄露会导致他人盗用你的套餐流量与并发连接'],
            ['误用后果', '客户端导入时直接报错：YAML 解析失败或无节点', '在浏览器直接打开可能下载纯文本文件或显示乱码字符串'],
          ],
        },
      },
      {
        heading: '四、真实使用场景还原：新手常见踩坑与正确路径',
        paragraphs: [
          '场景一：用户在品牌介绍页看到“官方注册入口”，直接长按复制该链接并打开手机上的 Shadowrocket，点击右上角加号选择 Subscribe 后粘贴保存，结果更新时提示“请求失败”或导入零个节点。正确做法应该是先在手机浏览器（如 Safari 或 Chrome）打开该入口完成邮箱注册与套餐购买，进入控制台首页后找到“一键订阅”按钮，再点击“复制订阅地址”。',
          '场景二：用户在电脑浏览器登录机场控制台后，顺手复制了浏览器地址栏顶部的 `https://xxx.com/#/dashboard` 链接，粘贴到 Clash Verge Rev 的配置文件输入框。由于地址栏 URL 只是前端仪表盘的路由地址，并非后端的订阅接口，客户端同样无法识别。必须点击页面内明确的“复制订阅”“导入到 Clash”或“获取订阅链接”功能按钮。',
          '场景三：部分用户在浏览器中不小心点到了“在新标签页打开订阅链接”，看到满屏的英文单词、端口数字和加密串，误以为网站出错或中了病毒。实际上，这正是标准的 Clash YAML 或 Base64 节点明文内容，说明你的订阅接口完全健康，只需把当前地址栏里这条带 Token 的长链接完整复制进客户端即可。',
        ],
      },
      {
        heading: '五、可落地的核验与导入实操步骤',
        paragraphs: [
          '为了确保每一次导入都一次性成功，建议按以下五步标准化流程操作：',
        ],
        bullets: [
          '第一步（浏览器打开入口）：使用系统默认浏览器打开核验通过的官网入口（如边缘节点官网线路检测页返回 HTTP 200 后自动跳转面板），完成账号注册与邮箱验证。',
          '第二步（确认有效套餐）：在控制台「购买订阅」或「我的套餐」页面确认当前账号已持有有效流量与未过期的订阅周期；未购买套餐的空账号即使复制订阅链接，拉取到的往往也只是提示节点或空列表。',
          '第三步（选择对应格式复制）：在控制台「仪表盘」找到「一键订阅」区域，点击「复制订阅地址」；如果页面同时提供 Clash 专用、Shadowrocket 专用与通用订阅，优先按自己所使用的客户端选择对应格式。',
          '第四步（核对链接完整性）：粘贴前检查剪贴板内容，确认链接以 `https://` 开头、完整包含末尾随机 Token 字符串，且前后没有多余的空格、换行符或中文标点。',
          '第五步（客户端导入并关闭冲突代理）：在 Clash Verge Rev、FlClash、v2rayN 或 Shadowrocket 中执行导入前，先关闭电脑或手机上原有的旧代理开关，避免客户端通过已失效的旧节点去请求新订阅而导致超时。',
        ],
      },
      {
        heading: '六、风险提示、边界条件与常见误区',
        paragraphs: [
          '首先需要警惕“仿冒注册页”与“非官方拼车链接”。在搜索引擎直接检索品牌名称时，部分广告站点会伪造高仿登录框收集用户的账号密码与支付信息。务必通过可信渠道核对官网域名与网关标题，避免在来历不明的镜像站输入个人常用邮箱和密码。',
          '其次，很多新手习惯点击官网页面上的“一键导入 Clash”按钮。虽然该功能利用了本地 `clash://install-config?url=...` 协议唤醒桌面客户端，非常方便，但在某些浏览器安全策略较严、或电脑同时安装了多个代理客户端（如同时装了 Clash Verge Rev 与 FlClash）时，系统协议关联可能会把订阅唤醒到错误的软件中。最稳妥的通用方式永远是“手动复制订阅地址 → 打开目标客户端 → 粘贴并点击导入”。',
          '另外需要注意的是，部分机场品牌会定期轮换主面板域名以应对网络波动，但订阅域名与面板域名有时是分离的。如果某天发现官网登录地址打不开了，但客户端里的节点依然能正常连上，不要盲目删掉旧订阅，应先通过最新可用入口登录控制台确认是否需要更新订阅地址。',
        ],
      },
      {
        heading: '七、决策建议：不同用户的日常维护规范',
        paragraphs: [
          '如果你是初次使用代理工具的个人用户，建议在浏览器书签栏建立一个专门文件夹，将“官网登录入口（含线路检测页）”与“备用工单通知渠道”单独收藏；同时在代理客户端内开启每 24 小时自动更新订阅，这样平时无需频繁登录网页后台，也能在节点轮换时自动保持最新。',
          '如果你同时在 Windows、macOS、iPhone 与 Android 多台设备上使用同一份订阅（例如选择不限同时在线设备数的边缘节点、极连云、光年梯、速界或快狸），切记不要把官网账号密码直接发给他人共用，也不要把订阅链接粘贴到在线订阅转换网站上——因为第三方公开转换服务存在记录你订阅 Token 的潜在风险。若确实需要格式转换，应优先在本地客户端内完成，或使用机场官网自带的原生格式输出选项。',
          '此外，建议在密码管理器或本地加密备忘录中分别记录两类信息：第一类是“官网线路检测入口 + 注册邮箱 + 登录密码”，用于在订阅异常或需要续费、提交工单时顺利进入控制台；第二类是“各端对应的订阅复制路径”，例如桌面端用 Clash YAML、iOS 端用通用订阅或 Shadowrocket 专用格式。把网页入口和客户端凭证彻底分开管理，今后无论是重装系统、更换手机还是帮家人配置设备，都能在三分钟内完成部署，不再出现把网页地址误粘进客户端的低级报错。',
        ],
      },
    ],
    relatedLinks: [
      { label: '订阅管理专题', href: '/subscriptions/' },
      { label: '支柱：官网与订阅入口识别', href: '/articles/pillar-06-official-vs-subscription-urls/' },
    ],
    faqs: [
      {
        question: '官网仪表盘里通常有好几个“复制订阅”格式，选哪个？',
        answer: '使用 Clash Verge Rev、Mihomo 或 FlClash 时优先选择 Clash（YAML）格式；使用 iOS 端 Shadowrocket 或 Windows 端 v2rayN 时，可选通用订阅（Base64）或对应专属格式。如果品牌本身支持根据请求头自动识别（UA 自适应），复制默认通用订阅链接也能直接适配主流客户端。',
      },
      {
        question: '把订阅链接直接复制到浏览器地址栏打开会怎样？',
        answer: '浏览器通常会直接显示一长串 Base64 乱码字符，或者自动弹出下载一个 `.yaml` / 无后缀的纯文本文件。这属于完全正常的接口响应，证明订阅链接本身有效，但正确用法是将其粘贴进代理客户端，而不是在浏览器里直接访问。',
      },
      {
        question: '为什么我刚注册完账号就复制了订阅链接，导入后却一个节点都没有？',
        answer: '绝大多数机场不提供无门槛免费节点。新注册账号如果没有购买套餐（或未领取有效试用包），订阅接口虽然能返回 HTTP 200，但节点列表为空或仅包含“请先购买套餐”的提示节点。购买套餐后再在客户端点击一次“更新订阅”即可拉取全部可用节点。',
      },
      {
        question: '订阅链接泄露给别人会有什么后果？怎么补救？',
        answer: '他人拿到你的订阅链接后，可以直接导入客户端消耗你的套餐流量，甚至因异地多 IP 并发触发机场风控封号。一旦怀疑泄露，请立即登录官网控制台，在仪表盘点击「重置订阅链接」（或重置 Token），随后用新生成的链接替换自己所有设备上的旧订阅。',
      },
      {
        question: '点击官网的“一键导入”按钮没有反应怎么办？',
        answer: '这是因为浏览器未正确关联本地客户端的 URL Scheme（如 `clash://` 或 `shadowrocket://`），或者在微信/QQ 内置浏览器中被屏蔽了协议跳转。请改用系统自带浏览器打开官网，点击「复制订阅地址」，再手动打开客户端的订阅配置页粘贴导入。',
      },
      {
        question: '同一订阅链接在不同设备上可以同时导入吗？会冲突吗？',
        answer: '只要你购买的品牌不限制同时在线设备数（如边缘节点、极连云、光年梯、速界、快狸均明确标注不限设备），就可以把同一条订阅链接同时导入电脑和手机。需要注意的是，如果你在官网点击了“重置订阅链接”，所有设备上的旧链接都会同步失效，需要逐台重新粘贴新链接。',
      },
    ],
  },
  {
    slug: 'lt-34-same-sub-different-client-views',
    title: '同一订阅在不同客户端中显示不同的原因：UA 识别与协议过滤解析',
    seoTitle: '同一订阅在不同客户端中显示不同的原因 | 梯子优选',
    description: '解释为什么同一条机场订阅链接导入 Clash Verge Rev、Shadowrocket 与 v2rayN 后，显示的节点数量、分组或名称会有所不同。',
    keyword: '同一订阅在不同客户端中显示不同的原因',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-12',
    readingMinutes: 11,
    summary: '直接回答：同一条订阅链接在不同客户端中显示出不同的节点数量、策略分组或名称，主要由两大技术机制共同决定：第一是机场订阅服务端根据客户端 HTTP 请求头中的 User-Agent（UA）动态下发不同格式的配置文件；第二是不同客户端内核对现代代理协议（如 Hysteria2、VLESS-REALITY）的解析支持度不同，不支持的节点会被客户端静默过滤隐藏。',
    sections: [
      {
        heading: '一、直接结论：为什么同一条链接会“千端千面”',
        paragraphs: [
          '很多多设备用户在电脑上用 Clash Verge Rev 看到 180 个节点且分成了“自动选择”“流媒体”“AI 专用”等十几个策略组，可把同一条订阅链接导入手机上的 v2rayNG 或旧版客户端后，却只看到 120 个节点，而且全部分散在一个平铺列表里。这种差异通常不是机场偷偷克扣了节点，也不是订阅导入出错，而是现代机场面板普遍采用的“单入口自适应下发”机制在起作用。',
          '一条标准的通用订阅 URL 在被客户端请求时，客户端会在 HTTP 请求头中附带自己的身份标识（即 `User-Agent`）。服务端读取该标识后，会像餐厅根据不同语种的客人提供不同菜单一样，针对性地渲染出 Clash YAML、Shadowrocket URI 列表、sing-box JSON 或 Base64 通用文本。',
          '在此基础上，即便服务端把全部节点都下发给了客户端，客户端本地的解析器还会再做一次“协议能力筛查”。如果某个节点使用了较新的传输协议（例如 Hysteria2 或 VLESS + REALITY），而你手机上安装的恰好是几年前停止维护的旧版客户端，解析器无法识别该协议字段，就会直接跳过或丢弃这条节点，从而造成肉眼可见的节点数量差异。',
        ],
      },
      {
        heading: '二、核心概念解析：User-Agent 识别与客户端内核差异',
        paragraphs: [
          'User-Agent（简称 UA）是 HTTP 协议中用于告知服务端当前发起请求的软件名称、内核类型与版本号的字符串。例如，Clash Verge Rev 底层使用 Mihomo 内核，默认请求订阅时会携带类似 `clash-verge/v2.x` 或 `ClashMetaForAndroid` 的 UA；Shadowrocket 在 iOS 上会携带 `Shadowrocket/...`；而 v2rayN 则会携带 `v2rayN/...`。',
          '机场订阅后端（如 V2Board 自带的订阅控制器或独立的 Subconverter 订阅转换服务）内部维护着一张 UA 匹配表。当检测到 Clash/Mihomo 系 UA 时，后端会套用完整的 YAML 模板，不仅下发节点信息，还会下发 `proxy-groups`（策略组）和 `rules`（分流规则），这也是为什么 Clash 系客户端能看到丰富分组和内置图标的原因。',
          '相反，当后端检测到 `v2rayN` 或未识别的通用 UA 时，它通常会退回到最兼容的 Base64 节点列表格式。Base64 订阅只包含纯节点连接参数（协议、地址、端口、密码/UUID 与节点备注名），不包含任何策略组结构，因此导入后呈现为扁平的服务器列表，需要由客户端本地的路由设置自行接管分流。',
        ],
      },
      {
        heading: '三、多维度深度剖析：导致节点数与视图差异的四大因素',
        paragraphs: [
          '除了最核心的 UA 动态下发之外，还有另外三个技术细节会导致同一订阅在不同设备上呈现不同视图。首先是“协议版本支持度”。例如光年梯支持 VLESS、Trojan 与 Hysteria2，边缘节点支持 VMess、Trojan 与 Shadowsocks。如果某款老旧客户端只认识传统的 Shadowsocks 和 VMess，它就会把订阅里的 Hysteria2 或 VLESS 节点全部过滤掉，导致电脑端显示 150 个节点，旧手机端只显示 90 个。',
          '其次是“参数字段扩展规范”。Shadowrocket 支持在节点 URI 末尾附加专属扩展参数（如 `tfo=1`、`udp=1` 或分组备注），而某些通用客户端在解析时可能会忽略这些非标准参数，或者对节点名称中的 Emoji 国旗、倍率标识（如 `1.0x`、`2.0x`）做不同的字符截断处理。',
          '第三是“提示节点与策略组占位”。在 Clash YAML 视图下，你可能会在策略组里看到 `DIRECT`（直连）、`REJECT`（拦截）以及“剩余流量：XX GB”“距离下次重置还有 XX 天”等信息型伪节点；而在部分按协议严格校验的客户端（如 sing-box 某些严格配置转换）中，无法建立真实 TCP/UDP 握手的无效 IP 占位节点可能会被校验器剔除。',
          '第四是“本地缓存与更新间隔差异”。手机端受限于 iOS 或 Android 的后台省电策略，往往不会自动触发后台订阅刷新，导致手机上保留的还是两周前的旧节点列表；而电脑端每次开机都会静默更新订阅，两边一对比就会出现节点数量不一致的错觉。',
        ],
        table: {
          headers: ['客户端类型', '默认发送 UA 特征', '服务端通常返回的格式', '视图与节点过滤特点'],
          rows: [
            ['Clash Verge Rev / FlClash', '包含 `clash-verge` / `mihomo` / `FlClash`', '完整 Clash/Mihomo YAML 配置', '显示完整策略分组、自动测速组、分流规则及信息提示节点；支持现代协议最全'],
            ['Shadowrocket（iOS）', '包含 `Shadowrocket`', 'Base64 节点列表或带分组头信息的专用格式', '自动识别流媒体/地区分组标签，保留状态提示行；需更新至新版才显示 Hysteria2'],
            ['v2rayN（Windows）', '包含 `v2rayN`', '标准 Base64 通用订阅或 Xray/sing-box 配置', '默认以平铺服务器列表展示节点；切换不同内核（Xray vs Mihomo）会影响可用协议'],
            ['sing-box 官方客户端', '包含 `sing-box` / `SFA` / `SFI`', 'sing-box JSON 配置（若机场支持）', '部分机场未原生适配 sing-box UA，会回退下发 Base64 导致原生端报错，需用转换或兼容格式'],
            ['老旧 SSR / 原版 Clash', '旧版 `Clash` 或 `ShadowsocksR`', '旧版 YAML 或被服务端降级过滤后的节点集', '不支持 Clash Meta/Mihomo 新协议，服务端或客户端会主动隐藏 VLESS/Hysteria2 节点'],
          ],
        },
      },
      {
        heading: '四、真实场景对比：同一账号在四端上的典型表现',
        paragraphs: [
          '以一位同时使用 Windows 台式机、MacBook 和 iPhone 的用户为例。他在电脑上使用 Clash Verge Rev，导入订阅后可以看到“香港专线”“日本解锁”“AI 专用”“流媒体”等多个精细化分组，节点总数完整，且底部清晰显示剩余流量。',
          '当他把完全相同的订阅链接粘贴到 iPhone 的 Shadowrocket 时，小火箭首页并不会出现 Clash 那样的多层策略组嵌套，而是把节点按机场配置的分组折叠在服务器列表里，同时用户需要自己把首页的“全局路由”设为“配置（Config）”，才能实现与电脑端类似的分流效果。',
          '如果此时他又在另一台测试机上装了一个早年停止更新的旧版 Clash for Windows（使用原版 Clash 内核而非 Mihomo 内核），导入同一条带有 Hysteria2 或 VLESS 节点的订阅时，可能会直接弹出内核报错，或者只加载出其中的 Shadowsocks 与 Trojan 节点，其余现代协议节点全部消失。',
          '再看另一种常见的视图差异：部分机场在 Clash YAML 配置文件的 `proxy-groups` 中使用了 `include-all` 或正则表达式自动筛选（例如 `filter: "(?i)港|hk|hongkong"`），把所有香港节点聚合进“香港自动选择”分组，把日本节点聚合进“日本解锁”分组。而在 v2rayN 或部分轻量级客户端中，由于缺少类似的 YAML 策略组渲染引擎，所有节点只能按服务端下发的原始顺序全部堆在同一个列表里。因此，用户在一个软件里看到的是按用途和地区整理好的十几个文件夹，在另一个软件里看到的却是一长串密密麻麻的平铺节点名。',
        ],
      },
      {
        heading: '五、可落地的排查步骤：如何确认节点没有丢失',
        paragraphs: [
          '当你发现两台设备上的节点数量或分组不一致时，可以按照以下步骤逐项排查：',
        ],
        bullets: [
          '第一步（同步手动刷新）：在两台设备上同时关闭代理开关后，手动点击一次「更新订阅」，排除因为后台长期未刷新导致的旧缓存差异。',
          '第二步（核对客户端与内核版本）：检查少节点的那台设备是否仍在使用过时的原版 Clash 内核或旧版本 Shadowrocket，建议升级至基于 Mihomo（Clash.Meta）内核的 Clash Verge Rev、FlClash 或最新版 Shadowrocket。',
          '第三步（检查自定义 UA 设置）：在 Clash Verge Rev 中右键点击订阅卡片，选择「编辑信息」，查看 `User-Agent` 栏是否被误填成了其他软件名称（如不小心填入了 `v2rayN` 或浏览器 UA），清空后恢复默认 `clash-verge` 或 `mihomo` 再更新。',
          '第四步（对比官网控制台节点清单）：直接登录机场官网控制台的「节点状态」或「节点列表」页面，以官网后台显示的在线节点总数作为基准，核对各客户端是否完整拉取。',
        ],
      },
      {
        heading: '六、风险提示与常见误区',
        paragraphs: [
          '一个常见误区是“节点越多越好，少了就是亏了”。实际上，机场面板在 Clash 模式下往往会把一些说明性文字（如“官网最新地址”“到期时间”“流量重置日”）也伪装成节点名放进列表里，甚至按不同入口线路把同一台落地机拆分成多条记录。因此，节点总数差三五个通常只是伪节点或入口展示策略不同，只要核心可用地区（港、日、新、美等）都在且延迟正常，就无需过度焦虑。',
          '另一个风险操作是为了“看到全部节点”而随意去第三方未知网页做订阅格式转换。公开订阅转换站虽然能强行把所有节点重新打包，但你的原始订阅 Token 会经过第三方服务器中转，存在被记录或滥用的安全隐患。如果机场官网本身已经提供了针对不同客户端的专用订阅按钮，优先使用官方原生的分类链接。',
        ],
      },
      {
        heading: '七、决策建议：如何统一多端体验',
        paragraphs: [
          '如果你希望在 Windows、macOS 与 Android 上获得高度一致的节点视图、策略分组与分流体验，最省心的方案是在这几个平台上统一使用基于 Mihomo 内核的客户端（例如桌面端用 Clash Verge Rev 或 FlClash，Android 端用 FlClash）。这样它们发送给机场的 UA 同属 Clash Meta/Mihomo 体系，服务端下发的 YAML 分组与规则几乎完全一致。',
          '而 iOS 端受限于苹果生态，推荐使用正版 Shadowrocket 或支持相同规则逻辑的客户端，并在导入订阅后根据实际需求为常用地区（如专门给 ChatGPT/Gemini 选定日本、新加坡或美国节点）做好静态分组固定，即可在各端之间保持稳定顺畅的切换体验。',
          '同时，在排查多端显示差异时，建议始终把“机场官网控制台节点列表”作为唯一基准。只要官网后台展示的可用地区（港/日/新/美等）在各端都能正常连接并跑出稳定延迟，不同客户端之间相差几条信息占位行或策略组排布方式不同，完全属于正常的技术呈现差异，无需强求所有软件界面长得一模一样。',
          '对于同时拥有四五台终端的重度用户，还可以在桌面端保存一份导出的精简 YAML 备忘说明，记录自己日常最常用的几个策略组名称（例如默认分流、AI 专用、流媒体解锁）以及在各端对应的切换位置，这样哪怕更换新手机或重装系统，也能快速重建与电脑端一致的使用习惯。',
        ],
      },
    ],
    relatedLinks: [
      { label: '设备适配矩阵', href: '/devices/' },
      { label: '支柱：四端订阅兼容矩阵', href: '/articles/pillar-07-device-subscription-matrix/' },
    ],
    faqs: [
      {
        question: 'Clash Verge Rev 里怎么手动修改订阅的 User-Agent？',
        answer: '打开 Clash Verge Rev，进入左侧「订阅」页面，右键点击目标订阅卡片选择「编辑信息」，即可在 User-Agent 输入框中填写指定标识（如 `clash-verge` 或 `mihomo`），留空则使用软件内置默认 UA，保存后重新更新订阅即可生效。',
      },
      {
        question: '为什么同一条订阅导入 v2rayN 后没有“自动选择”和“流媒体”分组？',
        answer: '因为 v2rayN 默认拉取的是通用 Base64 节点列表，这种格式只包含纯节点信息，不含 Clash 的 `proxy-groups` 策略组定义。如果你想在 Windows 上使用完整分组和测速切换，建议改用 Clash Verge Rev 或 FlClash，或者在 v2rayN 中切换使用 Mihomo 内核并导入 Clash YAML 订阅。',
      },
      {
        question: '同一条订阅在电脑上能看到 150 个节点，手机上只看到 110 个，是不是被限速或扣量了？',
        answer: '不是。这通常是因为手机客户端版本较旧，不支持订阅中包含的 Hysteria2 或 VLESS-REALITY 等新协议节点，解析时自动将其忽略了；也有可能是电脑端把流量提示行、官网公告行计入了列表总数，而手机端将其过滤掉了。',
      },
      {
        question: '有些机场在官网提供了“通用订阅”和“Clash 订阅”两个按钮，必须分开复制吗？',
        answer: '如果官网明确区分了这两个按钮，强烈建议按设备对号入座：Clash 系客户端复制 Clash 订阅，Shadowrocket 或 v2rayN 复制通用订阅。因为部分机场未开启自适应 UA 识别，把通用 Base64 链接直接填进只认 YAML 的客户端会导致格式解析错误。',
      },
      {
        question: '为什么在 sing-box 客户端里直接粘贴机场订阅链接经常报错？',
        answer: 'sing-box 原生配置文件采用严格的 JSON 结构，而许多机场后端尚未针对 sing-box 的 UA 输出原生 JSON 配置，直接请求会返回 YAML 或 Base64 文本导致解析失败。此时需要确认机场官网是否提供“sing-box 专用订阅”，若无则需使用官方或本地兼容转换工具生成 JSON 配置后再导入。',
      },
      {
        question: '为什么在 Clash Verge Rev 里能看到节点倍率（如 1.0x），在别的客户端却看不到？',
        answer: '节点名称本身（包含地区、编号和倍率标签）是由机场服务端统一下发的，理论上所有客户端都能看到完整名称；如果某款客户端看不到末尾的倍率字符，通常是因为该客户端界面列表宽度较窄、对超长节点名做了截断省略，或者在导入时开启了自动重命名规则。',
      },
    ],
  },
  {
    slug: 'lt-35-windows-client-sub-formats',
    title: 'Windows 客户端订阅格式兼容清单：Clash Verge Rev、v2rayN 与 FlClash',
    seoTitle: 'Windows 客户端订阅格式兼容清单 | 梯子优选',
    description: '整理 Windows 平台三大主流客户端（Clash Verge Rev、v2rayN、FlClash）支持的订阅格式、协议范围与端口冲突注意事项。',
    keyword: 'Windows 客户端订阅格式兼容清单',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-12',
    readingMinutes: 11,
    summary: '直接回答：Windows 平台目前最稳妥的三大主流客户端分别是基于 Mihomo 内核的 Clash Verge Rev（原生支持 Clash YAML 订阅）、界面轻量的跨平台客户端 FlClash（同样读取 Clash/Mihomo YAML 订阅），以及支持多内核切换的 v2rayN（原生兼容 Base64 通用订阅并可切换 Xray/sing-box/Mihomo 内核）。使用前需确保同一时间仅运行一个代理客户端，避免 7890/10808 等本地端口冲突。',
    sections: [
      {
        heading: '一、直接结论：Windows 三大主流客户端怎么选格式',
        paragraphs: [
          '在 Windows 10 和 Windows 11 环境下，绝大多数机场提供的标准订阅都能在 Clash Verge Rev、v2rayN 和 FlClash 这三款开源客户端中顺利运行，但它们对订阅格式和内核生态的侧重点各不相同。如果你习惯自动测速切线、精细化规则分流以及图形化的策略组面板，Clash Verge Rev 和 FlClash 是首选，两者都原生围绕 Clash/Mihomo YAML 格式构建。',
          '如果你习惯经典的“服务器列表 + 底部日志窗口”交互，或者需要同时管理多条散装自建节点与机场通用订阅，v2rayN 则是自由度最高的选择。它原生直接解析 Base64 通用订阅（包含 VMess、VLESS、Trojan、Shadowsocks、Hysteria2 等 URI），并且在较新版本中也支持直接调用 Mihomo 或 sing-box 核心来接管复杂规则。',
          '无论选择哪一款，Windows 端最容易被忽略的故障点是“端口与系统代理抢占”。不少用户同时下载了两个客户端测试，一个开启了系统代理，另一个也尝试绑定本地监听端口或开启 TUN 虚拟网卡，结果导致所有网页全部无法打开。保持“单机单客户端运行”是 Windows 端稳定联网的前提。',
        ],
      },
      {
        heading: '二、核心概念：系统代理（System Proxy）与 TUN 虚拟网卡模式',
        paragraphs: [
          '理解 Windows 客户端的工作方式，必须分清“系统代理”和“TUN 模式”两个核心概念。系统代理是 Windows 注册表与 Internet 选项提供的一种常规 HTTP/SOCKS5 代理宣告机制（例如将本地代理指向 `127.0.0.1:7897`）。Edge、Chrome 等现代浏览器以及支持读取系统代理的桌面软件会自动遵循这个地址，但命令行终端（PowerShell、Git、Python pip）、部分游戏客户端以及 UWP 商店应用默认会忽略系统代理，导致“浏览器能出国，终端却连不上”。',
          'TUN 模式则是在 Windows 系统底层安装并接管一块虚拟网卡（通常依赖 Wintun 驱动）。开启 TUN 模式后，几乎所有经过操作系统网络栈的 TCP/UDP 流量都会被强制路由到代理内核，由内核根据分流规则判断直连还是走海外节点。',
          '在 Clash Verge Rev 中开启 TUN 模式通常需要先安装“服务模式（Service Mode）”并授予管理员权限；v2rayN 底部同样提供“开启 Tun 模式”的独立开关（需以管理员身份运行）。对于需要跑开发工具、Docker 或海外桌面端应用的用户而言，确认客户端是否支持并正常开启 TUN 模式非常关键。',
        ],
      },
      {
        heading: '三、多维度深度对比：三大客户端订阅格式与协议支持矩阵',
        paragraphs: [
          '从订阅格式的兼容性来看，Clash Verge Rev 与 FlClash 均基于 Mihomo（原 Clash.Meta）内核。这意味着只要机场控制台输出的是标准 Clash YAML 订阅，两者都能完整加载策略组、Rule-Provider 远程规则集以及主流现代协议（包括 Shadowsocks、VMess、Trojan、VLESS-REALITY 与 Hysteria2）。这也是边缘节点、极连云、光年梯、速界、快狸等主流品牌重点适配的格式。',
          'v2rayN 的独特优势在于“多内核调度”。当你在 v2rayN 中添加一条通用 Base64 订阅时，软件会将其解析为一条条独立的节点记录，并在你连接节点时，根据节点协议自动选择 Xray-core 或 sing-box 作为底层转发引擎。如果你拿到的是纯 Clash YAML 订阅，v2rayN 也支持以“自定义配置”或“Clash 配置导入”的方式加载，但在策略组交互直观度上不如 Clash Verge Rev 专门化。',
          '在资源占用与界面体验上，Clash Verge Rev 采用 Tauri（Rust + WebView2）架构，功能极为丰富，支持覆写（Merge/Script）高级规则自定义；FlClash 基于 Flutter 构建，界面风格偏向移动端与现代卡片化，对新手上手非常友好；v2rayN 基于 .NET 运行库，体积小巧、启动极快，适合老旧配置电脑或技术向用户进行精细排查。',
        ],
        table: {
          headers: ['对比维度', 'Clash Verge Rev', 'v2rayN', 'FlClash'],
          rows: [
            ['核心内核', 'Mihomo（Clash.Meta）', '多内核（Xray-core / sing-box / Mihomo）', 'Mihomo（Clash.Meta）'],
            ['首选订阅格式', 'Clash / Mihomo YAML 订阅', '通用 Base64 订阅（亦支持单节点链接）', 'Clash / Mihomo YAML 订阅'],
            ['常见支持协议', 'SS / VMess / Trojan / VLESS / Hysteria2', 'SS / VMess / Trojan / VLESS / Hysteria2 / TUIC', 'SS / VMess / Trojan / VLESS / Hysteria2'],
            ['TUN 模式支持', '需安装服务模式（Service Mode）后一键开启', '需以管理员身份运行后勾选开启 Tun', '内置虚拟网卡开关（需管理员权限）'],
            ['本地默认端口参考', '常见混合端口 7897（可自定义）', '常见 SOCKS 10808 / HTTP 10809', '常见混合端口 7890（可自定义）'],
            ['最适合人群', '日常主力、需要精细化规则分流与覆写的用户', '习惯服务器列表视图、开发者与多协议测试用户', '追求轻量直观、希望桌面端与手机端体验统一的用户'],
          ],
        },
      },
      {
        heading: '四、真实使用场景：不同软件环境下的客户端搭配',
        paragraphs: [
          '场景一：日常办公与浏览器访问海外资料、ChatGPT/Gemini。这类用户通常不需要复杂的命令行配置，选择 Clash Verge Rev 或 FlClash 导入机场的 Clash 订阅后，保持默认的“规则（Rule）”模式即可。需要留意的是，如果使用边缘节点或光年梯访问 AI 工具，记得在对应策略组里把默认节点从香港切换为日本、新加坡或美国。',
          '场景二：前端/后端开发者使用 PowerShell、Git、Node.js 或 VS Code 远程开发。如果只开“系统代理”，`npm install` 或 `git clone` 经常报错超时。此时在 Clash Verge Rev 中点击“设置 → 服务模式 → 安装”，随后打开“TUN 模式”，所有终端与 IDE 流量都会自动走规则分流，国内源直连、GitHub 走代理，无需反复手敲 `export http_proxy`。',
          '场景三：机场偶尔只提供了 Base64 通用订阅，或者用户需要临时测试一条单节点分享链接。这时打开 v2rayN，按 `Ctrl+V` 即可直接识别剪贴板中的节点，或者在「订阅分组」中添加通用订阅 URL 一键更新，比手动编写 YAML 配置文件高效得多。',
          '场景四：家庭或合租共享 Windows 电脑，存在多个 Windows 本地账户或频繁切换有线网/Wi-Fi/手机热点。在这种多网络接口切换环境下，如果仅依赖系统代理，偶尔会因为网卡切换导致代理监听失效；而使用 Clash Verge Rev 开启“服务模式（Service Mode）”后，底层守护进程以系统服务权限运行，即使注销或切换网络适配器，TUN 虚拟网卡也能在数秒内自动重建路由表，大幅减少断网重连的烦躁感。',
        ],
      },
      {
        heading: '五、可落地的安装与订阅导入核对步骤',
        paragraphs: [
          '在 Windows 电脑上初次配置客户端时，请按以下顺序逐项核对，可避免 90% 的疑难杂症：',
        ],
        bullets: [
          '第一步（核对安装包架构）：Windows 常规台式机与笔记本选择 `x64`（amd64）版本；极少数搭载高通骁龙芯片的 Windows ARM 笔记本需选择 `arm64` 版本。下载时优先从 GitHub 官方 Release 渠道获取，避免第三方打包软件。',
          '第二步（清理历史冲突代理）：打开 Windows「设置 → 网络和 Internet → 代理」，确认手动代理开关处于关闭状态，且系统中没有其他后台运行的加速器、VPN 或浏览器代理插件（如 SwitchyOmega 冲突规则）。',
          '第三步（导入对应格式订阅）：在机场控制台复制 Clash 订阅（给 Clash Verge Rev / FlClash）或通用订阅（给 v2rayN），粘贴后点击更新，确认节点列表成功拉取且无解析报错。',
          '第四步（核验系统时间与防火墙）：确保 Windows 任务栏右下角时间与网络标准时间误差在 90 秒以内（TLS/Trojan/VMess 协议对时间极其敏感）；首次开启 TUN 模式若弹出 Windows Defender 防火墙提示，勾选允许专用和公用网络访问。',
          '第五步（实测连通性与分流）：开启「规则模式」后，打开浏览器访问百度确认国内直连正常，再访问海外目标网页确认代理通道畅通，最后核对官网后台是否正常计费（1.0x 倍率机场应与本地统计一致）。',
        ],
      },
      {
        heading: '六、风险提示、边界条件与常见误区',
        paragraphs: [
          'Windows 平台最常见的一个隐性问题是“异常关机导致的系统代理残留”。如果你在开启“系统代理”的状态下直接强制关机或强杀客户端进程，Windows 注册表里的代理地址 `127.0.0.1:7897` 不会自动清除。下次开机如果不启动客户端，你会发现全电脑所有浏览器都打不开网页（甚至连国内网站都报“代理服务器无响应”）。遇到这种情况，只需重新打开客户端再正常关闭代理开关，或在 Windows 系统代理设置里手动关掉代理即可恢复。',
          '另一个常见误区是同时开启“系统代理”和浏览器里的代理扩展插件（如 ZeroOmega / SwitchyOmega），或者同时运行两款不同的梯子软件。两者会互相覆盖代理端口，甚至造成本地流量死循环。建议统一由桌面客户端接管分流，浏览器扩展保持禁用或“使用系统代理”状态。',
        ],
      },
      {
        heading: '七、决策建议：Windows 用户的最优配置组合',
        paragraphs: [
          '对于绝大多数普通 Windows 用户，最推荐的组合是“Clash Verge Rev + 机场原生 Clash 订阅 + 规则模式”。它的生态最成熟，国内网站直连规则库更新及时，配合不限设备数的专线品牌（如边缘节点、极连云、光年梯），能够做到开机即用、稳定省心。',
          '如果你偏好极简界面且在 Android 手机上也想用同款操作逻辑，可以选择 FlClash；而如果你经常折腾多内核或需要快速导入散装节点链接，保留一个免安装绿色版 v2rayN 作为备用工具也是非常务实的做法。',
          '此外，针对 Windows 11 用户还需要特别留意本地端口占用与 WSL2（Windows Subsystem for Linux）子系统联网问题。由于 WSL2 本质上运行在一个独立的虚拟化网络适配器中，仅开启普通的 Windows 系统代理时，WSL2 里的 Ubuntu 终端往往无法直接访问外网；而在 Clash Verge Rev 中开启 TUN 模式后，配合 Windows 11 的镜像网络模式（Mirrored Networking），WSL2 终端与 Docker 容器就能直接共享宿主机代理规则，实现开发环境的无缝出海。',
          '同时，部分 Windows 笔记本在合盖休眠再唤醒后，系统网卡驱动程序可能会短暂重置。如果发现唤醒后 Clash Verge Rev 图标虽然还亮着，但网页打不开，通常只需点击一次“重启内核”或关闭再开启 TUN 开关即可在 2 秒内重建虚拟网卡路由。定期在软件「设置 → 内核版本」中保持 Mihomo 内核处于较新稳定版，也能显著提升 Windows 11 环境下的长连接稳定性与内存回收效率。',
          '对于有远程桌面（RDP）或局域网 NAS 文件共享需求的 Windows 用户，建议在全局配置或覆写规则里确认 `192.168.0.0/16`、`10.0.0.0/8` 与 `172.16.0.0/12` 等私有网段均已设为直连放行，以免开启 TUN 模式后影响局域网内千兆传输速度。',
        ],
      },
    ],
    relatedLinks: [
      { label: '设备适配矩阵', href: '/devices/' },
      { label: 'Clash Verge Rev 专题', href: '/clients/clash-verge-rev/' },
      { label: 'v2rayN 专题', href: '/clients/v2rayn/' },
    ],
    faqs: [
      {
        question: 'Windows 电脑开启系统代理后，为什么终端命令行还是连不上？',
        answer: 'PowerShell、CMD、Git 和 pip 等命令行工具默认不会自动读取 Windows 系统的 HTTP 代理设置。最彻底的解决方法是在 Clash Verge Rev 中安装“服务模式”并开启“TUN 模式”；如果不希望开 TUN 模式，也可以在终端中临时执行环境变量设置（如 `$env:HTTP_PROXY="http://127.0.0.1:7897"`）来单独让当前终端窗口走代理。',
      },
      {
        question: 'Clash Verge Rev 和 Clash for Windows（CFW）有什么区别？',
        answer: '原版 Clash for Windows 已于早年停止维护，且其默认内核不支持 VLESS、Hysteria2 等现代协议。Clash Verge Rev 是目前活跃维护的开源替代品，底层采用功能更强的 Mihomo 内核，安全性、协议兼容性和 Windows 11 适配度都远优于已停更的旧版 CFW。',
      },
      {
        question: '为什么在 v2rayN 里开启了“自动配置系统代理”，微信和国内网站却变慢了？',
        answer: '请检查 v2rayN 底部的“路由”模式设置。如果误选了“全局（Global）”模式，所有国内流量都会被先发往海外节点再绕回国内，自然会严重变慢并浪费套餐流量。请将其切换为“绕过大陆（Bypass Mainland）”或“规则（Rule）”模式。',
      },
      {
        question: 'Windows 客户端安装后杀毒软件报毒怎么办？',
        answer: '部分国产安全软件或 Windows Defender 偶尔会对开源代理内核（如 mihomo.exe、xray.exe）或 Wintun 驱动产生误报。只要确认你的安装包下载自官方 GitHub Release 页面而非来历不明的网盘修改版，将其加入安全中心白名单或恢复误删的内核文件即可。',
      },
      {
        question: '同一台 Windows 电脑上同时装了 Clash Verge Rev 和 v2rayN 会冲突吗？',
        answer: '仅仅安装在同一台电脑上不会冲突，但绝不能同时打开两者的“系统代理”或“TUN 模式”，也不要让两者绑定相同的本地监听端口。日常使用时保持其中一个处于完全退出状态即可。',
      },
      {
        question: 'Clash Verge Rev 开启 TUN 模式后，玩国内联机游戏会增加延迟或封号吗？',
        answer: '在「规则（Rule）」模式下，国内游戏服务器 IP 和域名通常会被分流至直连通道；但为了保险起见，大型联机游戏或自带反作弊驱动（如部分竞技游戏）的软件，建议在游玩时暂时关闭 TUN 模式，或将游戏进程及国内游戏平台加入绕过列表，避免虚拟网卡触发反作弊误判或增加额外路由开销。',
      },
    ],
  },
  {
    slug: 'lt-36-macos-client-sub-formats',
    title: 'macOS 客户端订阅格式兼容清单：Apple Silicon M 系列芯片适配要点',
    seoTitle: 'macOS 客户端订阅格式兼容清单 | 梯子优选',
    description: '总结 macOS（Intel 与 Apple Silicon M1–M4 芯片）下 Clash Verge Rev、FlClash 与 sing-box 的订阅格式兼容性与系统权限配置。',
    keyword: 'macOS 客户端订阅格式兼容清单',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-12',
    readingMinutes: 11,
    summary: '直接回答：macOS 用户（尤其是 M1/M2/M3/M4 系列 Apple Silicon 芯片 Mac）优先选择原生 ARM64（aarch64）版本的 Clash Verge Rev 或 FlClash 导入 Clash/Mihomo YAML 订阅；若偏好从 Mac App Store 直接安装官方商店版，也可使用支持兼容配置的 sing-box。首次安装开源客户端需在「隐私与安全性」中放行 Gatekeeper 验证，并按需开启 TUN 增强模式以接管终端与开发工具流量。',
    sections: [
      {
        heading: '一、直接结论：Mac 平台芯片架构与订阅格式匹配',
        paragraphs: [
          '与 Windows 平台相比，macOS 用户的硬件生态在过去几年经历了从 Intel x86_64 向 Apple Silicon（M1 至 M4 系列 ARM64 架构）的全面切换。虽然 macOS 自带 Rosetta 2 转译层可以勉强运行 Intel 版应用，但对于代理客户端这种需要长时间在后台持续加解密网络数据包的常驻进程而言，下载对应芯片架构的原生安装包至关重要。',
          '在订阅格式层面，macOS 主流开源客户端同样以 Clash/Mihomo YAML 订阅为核心标准。Clash Verge Rev 与 FlClash 均提供独立的 Apple Silicon（`aarch64` / `arm64`）和 Intel（`x64`）`.dmg` 安装包，导入主流机场（如边缘节点、极连云、光年梯、速界等）的 Clash 订阅即可直接运行，无需任何转译损耗。',
          '此外，如果你使用的是公司配发的 Mac 或不方便在系统设置里放行未签名开源软件，Mac App Store 中上架的 `sing-box` 客户端是一个合规且轻量的替代选项，但导入前需确认机场是否提供原生 sing-box JSON 订阅，或借助官方兼容转换生成配置。',
        ],
      },
      {
        heading: '二、核心概念：macOS 网络权限模型、Gatekeeper 与增强模式',
        paragraphs: [
          '苹果在 macOS 中对系统底层网络接管和软件来源实施了比 Windows 更严格的权限控制。首先是“Gatekeeper（门禁）机制”。由于 Clash Verge Rev 等开源项目通常没有购买每年付费的苹果开发者公证签名，首次从 GitHub 下载 `.dmg` 并拖入“应用程序”文件夹双击打开时，macOS 会弹出“无法打开，因为无法验证开发者”或“已损坏，无法打开”的拦截提示。这并非文件真的损坏，而是系统安全策略拦截。',
          '其次是 macOS 的网络代理接口差异。开启“系统代理（Set as system proxy）”时，客户端会调用 macOS 的 `networksetup` 工具自动修改当前 Wi-Fi 或有线网卡的 HTTP/HTTPS/SOCKS 代理配置。这对于 Safari、Chrome、微信等遵循系统网络框架的应用立即生效。',
          '但 Mac 上大量生产力工具——例如 Terminal、iTerm2、Homebrew (`brew install`)、Git、Curl 以及 Docker Desktop——默认不走 macOS 系统代理。要让这些工具顺畅访问海外代码库或依赖源，就需要开启客户端的“TUN 模式（增强模式）”。在 macOS 上，TUN 模式通过创建 `utun` 虚拟网络接口接管全系统流量，首次授权通常需要输入 Mac 开机锁屏密码或通过 Touch ID 授予内核权限。',
        ],
      },
      {
        heading: '三、多维度深度对比：macOS 主流客户端适配详情',
        paragraphs: [
          '在 macOS 上选择客户端，可以从芯片原生支持、订阅格式、商店分发便利性以及开发工具接管能力四个维度来衡量。Clash Verge Rev 在 macOS 上拥有极佳的菜单栏集成度，支持一键在状态栏切换节点和模式，且对 Apple Silicon 的内存与电量控制非常出色；其服务模式（Service Mode）与增强模式（TUN）在 macOS Sonoma 与 Sequoia 上均经过充分验证。',
          'FlClash 在 macOS 上同样提供原生的 Universal 或 ARM64 安装包，界面简洁，特别适合不希望在菜单栏看到过多复杂设置的轻量用户。如果你同时使用 Android 手机和 MacBook，两端的规则概念与操作习惯几乎无缝衔接。',
          '至于 `sing-box`（Mac App Store 版本）或基于 Network Extension 的原生应用，它们的最大特点是依托苹果官方沙盒与系统扩展框架运行，安装无需绕过 Gatekeeper，且能与 iCloud 同步部分配置，适合追求极简原生体验的用户；不过它对机场订阅格式的要求更偏向 JSON 结构，通用性略逊于直接读取 YAML 的 Mihomo 系客户端。',
        ],
        table: {
          headers: ['客户端名称', '芯片架构包选择', '主要支持订阅格式', '系统权限与使用要点'],
          rows: [
            ['Clash Verge Rev', 'M 系列选 `aarch64` / `arm64`；Intel 选 `x64`', 'Clash / Mihomo YAML 订阅', '首次打开需在「隐私与安全性」点仍要打开；开 TUN 需安装服务模式并输入密码'],
            ['FlClash', 'M 系列选 `arm64`；Intel 选 `amd64`', 'Clash / Mihomo YAML 订阅', '轻量跨平台 UI，支持快速导入 URL 与开关虚拟网卡'],
            ['sing-box (App Store)', 'App Store 自动匹配原生架构', 'sing-box JSON 配置（部分机场需转换）', '无需手动处理 Gatekeeper；通过系统 VPN 扩展接管全机流量'],
            ['Mihomo Party', '提供 `arm64` 与 `x64` 独立安装包', 'Clash / Mihomo YAML 订阅', '内置覆写与日志面板较直观，适合需要频繁调试规则的 Mac 用户'],
          ],
        },
      },
      {
        heading: '四、真实使用场景：Apple Silicon Mac 的典型网络需求',
        paragraphs: [
          '场景一：使用 MacBook Air/Pro 移动办公、撰写文档与使用网页版 AI 工具。在咖啡厅或公司切换不同 Wi-Fi 时，只需要开启 Clash Verge Rev 的「系统代理」与「规则模式」，合盖休眠再打开后客户端会自动恢复连接。由于使用了原生 `arm64` 版本，后台常驻一天几乎不会影响 MacBook 的电池续航。',
          '场景二：Mac 开发者运行 Homebrew 更新、拉取 GitHub 仓库或使用 Docker 拉取镜像。在未开启 TUN 模式时，终端执行 `brew update` 往往会卡死。此时有两个选择：要么直接在客户端开启 TUN 模式，让终端无缝走规则分流；要么保持系统代理模式，只在 Terminal 配置文件（`~/.zshrc`）里设置一个快捷别名（如 `alias proxy="export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"`），需要时敲一下命令即可，既省电又能精确控制哪些命令走代理。',
          '场景三：使用 Apple Silicon Mac 搭配外接显示器与多款生产力软件（如 Notion、Figma、Raycast、Cursor IDE）。由于这些基于 Electron 或原生框架的桌面应用在网络代理读取上表现不一——有的跟随系统代理，有的则直连——如果发现某个海外桌面 App 在系统代理模式下依然加载缓慢或登录转圈，不必逐个去软件内部翻找代理设置，直接在 Clash Verge Rev 中开启增强模式（TUN）即可一劳永逸接管所有桌面应用流量，同时保留国内微信、QQ 和网盘直连。',
        ],
      },
      {
        heading: '五、可落地的 macOS 安装与订阅配置步骤',
        paragraphs: [
          '在 Mac 上初次部署代理客户端时，建议严格按照以下五个步骤操作：',
        ],
        bullets: [
          '第一步（确认芯片型号）：点击屏幕左上角苹果图标 →「关于本机」，查看「芯片」或「处理器」一栏。显示 Apple M1/M2/M3/M4 等字样务必下载 `aarch64` 或 `arm64` 安装包；显示 Intel 则下载 `x64` 包。',
          '第二步（正确安装与放行 Gatekeeper）：双击 `.dmg` 将应用拖入「Applications（应用程序）」文件夹。若首次双击提示“无法验证开发者”，前往「系统设置 → 隐私与安全性」，向下滚动找到“仍要打开”按钮并验证密码。',
          '第三步（导入订阅前关闭旧代理）：进入「系统设置 → 网络 → Wi-Fi → 详细信息 → 代理」，确保没有残留的旧 HTTP/SOCKS 代理勾选，然后打开新客户端粘贴机场复制的 Clash YAML 订阅链接并更新。',
          '第四步（按需开启 TUN 或终端环境变量）：普通网页和 AI 对话仅开「系统代理」+「规则模式」即可；若需终端、Docker 或桌面端同步盘全流量接管，点击安装服务模式并开启「TUN 模式」。',
          '第五步（验证国内直连与睡眠唤醒）：打开终端或浏览器测试国内网站延迟是否正常（走直连不绕路），随后合上 Mac 盖子休眠 1 分钟再唤醒，确认客户端能自动重连且流量统计正常。',
        ],
      },
      {
        heading: '六、风险提示、边界条件与常见误区',
        paragraphs: [
          'macOS 上一个非常隐蔽的坑是“iCloud 专用代理（Private Relay）与代理客户端冲突”。如果你订阅了 iCloud+ 并在 Mac 的「系统设置 → Apple ID → iCloud → 专用代理」中开启了该功能，Safari 浏览器的流量可能会被苹果自己的加密中继劫持或产生 DNS 冲突，导致 Clash 的分流规则在 Safari 上失效。使用第三方代理客户端时，建议暂时关闭 iCloud 专用代理。',
          '另一个常见误区是混淆了“已损坏，无法打开”的含义。很多新 Mac 用户在遇到 Gatekeeper 提示“xxx 已损坏，无法打开，你应该将它移到废纸篓”时，会反复重新下载十几次。实际上，这只是苹果新版 macOS 对未公证开源应用的默认隔离属性（`com.apple.quarantine`）触发的提示，并非文件传输损坏，按系统「隐私与安全性」放行或确认下载来源无误后移除隔离属性即可正常启动。',
        ],
      },
      {
        heading: '七、决策建议：macOS 用户的最佳实践',
        paragraphs: [
          '对于绝大多数个人 MacBook 与 Mac mini 用户，首选「Clash Verge Rev（arm64 版）+ 机场标准 Clash 订阅」。它在稳定性和规则扩展性上最均衡，而且支持绝大多数一线专线机场（如边缘节点、极连云、光年梯、速界）的开箱即用。',
          '如果你平时大量使用国内办公软件（如企业微信、飞书、钉钉）并连接公司内网 VPN，建议在 Clash 客户端中把公司内网 IP 段和域名加入直连豁免列表，或仅在需要跨境访问时开启系统代理，避免双虚拟网卡同时接管路由表导致公司内网掉线。',
          '同时，针对经常在公司、家里与咖啡厅公共 Wi-Fi 之间移动办公的 MacBook 用户，建议关闭 macOS 系统设置里可能开启的第三方 DNS 覆盖，把 DNS 解析统一交由 Clash/Mihomo 内核的 Fake-IP 或 Redir-Host 引擎处理。这样无论切到哪个网络的路由器，都不会因为公共 Wi-Fi 的 DNS 污染或劫持而导致海外域名解析失败，真正实现开盖即连。',
          '另外值得 Mac 用户注意的是外接扩展坞与有线网卡的切换逻辑。当你在工位插上雷电扩展坞使用千兆有线网络、下班拔掉扩展坞切回 Wi-Fi 时，macOS 的“系统代理”配置是按网络服务（Wi-Fi 与 USB LAN 分开保存）独立生效的。部分情况下，拔掉有线网切回 Wi-Fi 后需要手动在菜单栏重新勾选一次“系统代理”以刷新新网卡的代理设置；而如果开启了 TUN 模式，由于虚拟网卡位于物理网卡之上，插拔扩展坞时连接切换会平滑得多，几乎感受不到网络接口变动带来的中断。',
          '在软件更新维护方面，无论是 Clash Verge Rev 还是 FlClash，都建议优先通过官方 GitHub Releases 页面检查新版本，切勿使用第三方不明来源的“汉化加强版”或“内置破解规则版” `.dmg` 安装包。macOS 的沙盒与系统权限一旦授予给被篡改的客户端二进制文件，将带来严重的安全与隐私隐患。',
          '最后，如果 Mac 上同时安装了多款海外云盘同步软件（如 Dropbox、OneDrive、Google Drive），在导入新机场订阅后，建议进入「连接」面板确认这些同步盘的流量确实走了对应的高速节点且未误耗非必要的海外带宽。',
        ],
      },
    ],
    relatedLinks: [
      { label: '设备适配矩阵', href: '/devices/' },
      { label: 'sing-box 专题', href: '/clients/sing-box/' },
    ],
    faqs: [
      {
        question: 'macOS 上可以只让浏览器走代理、终端走直连吗？',
        answer: '可以。只要在 Clash Verge Rev 或 FlClash 中仅开启「系统代理」而不开启「TUN 模式」，Safari 和 Chrome 等浏览器就会自动走代理分流，而 Terminal 和 iTerm2 等命令行工具默认保持直连；当某次终端命令确实需要走代理时，临时在终端里设置代理环境变量即可。',
      },
      {
        question: 'M 系列芯片的 Mac 不小心装了 Intel (x64) 版本的客户端能用吗？',
        answer: '通过苹果的 Rosetta 2 转译虽然能启动，但会出现明显更高的 CPU 占用、发热以及不必要的电量消耗，部分 TUN 驱动调用也可能不稳定。建议卸载后重新下载对应的 `aarch64` / `arm64` 原生版本。',
      },
      {
        question: '为什么在 macOS 上打开客户端时提示“已损坏，无法打开”？',
        answer: '这是 macOS Gatekeeper 对未经过苹果官方公证的开源软件触发的安全隔离提示，并不代表安装包损坏。如果确认是从官方 GitHub Release 下载，可在「系统设置 → 隐私与安全性」中点击“仍要打开”，或在终端确认路径后执行 `xattr -cr` 移除隔离属性即可。',
      },
      {
        question: 'Mac 合盖休眠唤醒后，代理经常断连几秒或需要重启客户端怎么办？',
        answer: '这是因为 Mac 休眠时断开了 Wi-Fi，唤醒瞬间部分长连接（尤其是开启了 TUN 模式时）未能及时重建。通常等待 3–5 秒网络恢复即可；若频繁卡死，可以在客户端设置中关闭休眠前后的持久连接缓存，或在菜单栏点击一次重连/刷新连接。',
      },
      {
        question: 'Mac 上用 Surge、Clash Verge Rev 还是 sing-box 更好？',
        answer: 'Clash Verge Rev 和 FlClash 完全免费开源，且与市面上几乎所有机场的 Clash 订阅直接兼容，性价比和通用性最高；sing-box 适合偏好 App Store 直接下载及极简原生框架的用户，但部分机场需要额外做配置格式转换。',
      },
      {
        question: 'macOS 更新系统大版本（如升级到最新 macOS Sequoia）后，TUN 模式打不开了怎么办？',
        answer: '系统大版本更新有时会重置第三方内核服务的授权状态。请进入 Clash Verge Rev 的「设置 → 服务模式」，先点击卸载服务模式，再重新点击安装并输入 Mac 锁屏密码授权；同时确保客户端本身已更新至适配最新 macOS 系统的版本。',
      },
      {
        question: 'Mac 上的 Clash Verge Rev 怎么查看当前哪些软件走了代理、哪些走了直连？',
        answer: '打开 Clash Verge Rev 左侧菜单的「连接（Connections）」或「日志（Logs）」页面，里面会实时列出每一个网络请求的进程名（如 Safari、curl、node）、目标域名以及它最终命中的规则（DIRECT 或具体海外节点组），排查分流问题非常直观。',
      },
    ],
  },
  {
    slug: 'lt-37-iphone-subscription-checklist',
    title: 'iPhone 订阅格式核对清单：Shadowrocket 与 sing-box 导入与分流设置',
    seoTitle: 'iPhone 订阅格式核对清单（iOS） | 梯子优选',
    description: '针对 iPhone 与 iPad 用户的 iOS 订阅导入核对清单：外区 Apple ID、正版 Shadowrocket（小火箭）识别、全局路由「配置」设置与后台更新。',
    keyword: 'iPhone 订阅格式核对清单',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-12',
    readingMinutes: 11,
    summary: '直接回答：iPhone 与 iPad 用户需先使用非中国大陆区 Apple ID 在 App Store 下载正版 Shadowrocket（俗称小火箭）或 sing-box，导入机场控制台复制的通用订阅（Base64）或小火箭专用订阅，并将首页「全局路由」从默认的代理/直连切换为「配置（Config）」。同时确保 Shadowrocket 已升级至较新版本，以完整支持 Hysteria2、VLESS 等现代协议。',
    sections: [
      {
        heading: '一、直接结论：iOS 端导入成功的核心四要素',
        paragraphs: [
          '在 iPhone 和 iPad 上配置机场订阅，整体门槛主要集中在“正版软件获取”和“路由模式切换”两个环节。由于中国大陆区 App Store 已下架所有主流代理客户端，用户必须先准备一个非大陆区的 Apple ID（例如美区、港区、日区或台区账号）登录 App Store，才能搜索并下载正版 Shadowrocket（开发商为 Shadow Launch Technology Limited）或免费开源的 sing-box。',
          '在订阅格式方面，Shadowrocket 对机场接口的兼容性极强。无论是机场控制台提供的“通用订阅（Base64）”、“Shadowrocket 专用订阅”，还是部分支持 UA 自适应的统一订阅链接，在 Shadowrocket 中选择类型为 `Subscribe` 粘贴导入后都能自动解析出全部节点和到期流量信息。',
          '导入节点只是第一步，真正决定日常体验的是首页的「全局路由（Global Routing）」选项。新手最常犯的错误是直接点击顶部开关就开始用，却没发现全局路由默认停留在“代理（Proxy）”或“直连”。只有将其设为「配置（Config）」，微信、支付宝、淘宝和国内视频 App 才会走本地直连，而海外流量才走代理节点。',
        ],
      },
      {
        heading: '二、核心概念：iOS Network Extension 与全局路由四种模式',
        paragraphs: [
          '为什么手机上打开 Shadowrocket 或 sing-box 时，系统一定会弹出“想要添加 VPN 配置”的确认框，并在屏幕右上角或控制中心出现一个 `VPN` 图标？这是因为苹果 iOS 沙盒机制禁止任何第三方 App 直接修改系统底层网卡路由，所有合法的本地分流软件都必须通过苹果官方提供的 `Network Extension`（NEVPNManager / NEPacketTunnelProvider）框架，在手机本地建立一条虚拟的本地 VPN 隧道来接管流量。这条隧道终点就在你手机本地的内存里，并不会把你的国内流量发往陌生服务器。',
          '在 Shadowrocket 首页，“全局路由”共有四个核心选项，各自对应完全不同的流量走向：1. **配置（Config）**：严格按照内置或订阅自带的规则文件进行智能分流（国内直连、海外代理、广告屏蔽），是 99% 日常场景的唯一推荐设置；2. **代理（Proxy）**：强制手机上所有 App 无论国内外全部走所选节点，不仅国内软件会变卡，还会白白浪费大量套餐流量；3. **直连（Direct）**：所有流量直接绕过代理节点，相当于临时关闭分流；4. **场景（Scene）**：根据当前连接的 Wi-Fi SSID 名称或蜂窝网络自动切换不同的分流规则。',
        ],
      },
      {
        heading: '三、多维度深度对比：Shadowrocket 与 sing-box 实操差异',
        paragraphs: [
          '目前 iPhone 上最主流的两款客户端是付费软件 Shadowrocket（一次性买断）和免费开源的 sing-box。Shadowrocket 历经多年迭代，对国内机场的生态适配最为完善：它自带默认的 `default.conf` 分流规则，支持直接在节点列表里显示机场下发的剩余流量和过期时间，还支持在“设置 → 订阅”中开启“打开时更新”与“后台自动更新”，非常适合不想折腾复杂配置文件的普通用户。',
          'sing-box（iOS 版名为 `sing-box VT`）的优势在于完全免费、协议内核极其前沿且跨平台统一（与 Windows/macOS/Android 共享同一套核心内核）。但它的学习曲线相对更陡峭：机场必须提供原生的 sing-box 订阅配置（JSON 格式），或者用户需要自己导入兼容的 Profile 配置，对于纯新手而言不如 Shadowrocket 开箱即用。',
          '此外，如果你选购的是支持 Hysteria2 或 VLESS-REALITY 的机场（例如光年梯支持 VLESS、Trojan、Hysteria2），务必检查 App Store 中 Shadowrocket 是否已更新到较新版本。早期几年前的旧版 Shadowrocket 虽然也能打开订阅，但会自动隐藏 Hysteria2 节点，导致可用节点数量大打折扣。',
        ],
        table: {
          headers: ['核对项目', 'Shadowrocket（小火箭）', 'sing-box（iOS 官方版）'],
          rows: [
            ['获取方式与费用', '外区 App Store 买断制付费下载（谨防高仿广告 App）', '外区 App Store 免费下载，无内购'],
            ['推荐订阅类型', '通用 Base64 订阅 / Shadowrocket 专用 / 自适应订阅', '原生 sing-box JSON 订阅（需确认机场是否提供）'],
            ['日常分流设置', '首页「全局路由」选择「配置（Config）」', '导入包含 GeoIP/Geosite 分流规则的 Profile 配置'],
            ['流量与到期显示', '订阅标题栏原生支持显示已用/剩余流量与到期日期', '取决于机场 JSON 配置是否附带远程信息栏'],
            ['现代协议支持', '新版完整支持 SS / VMess / Trojan / VLESS / Hysteria2', '原生全支持，尤其适合 VLESS-REALITY 与 Hysteria2'],
            ['自动更新订阅', '设置 → 订阅 → 开启「打开时更新」和「自动后台更新」', '在 Profiles 编辑页开启 Auto Update 并设置间隔'],
          ],
        },
      },
      {
        heading: '四、真实使用场景：iPhone 日常高频场景调优',
        paragraphs: [
          '场景一：在 iPhone 上同时使用国内日常应用（微信、抖音、美团）和海外应用（YouTube、ChatGPT App、Instagram）。如果全局路由误设为「代理」，刷国内短视频不仅加载转圈，还会瞬间消耗好几 GB 套餐流量。将其切换为「配置」并更新一次本地规则库后，国内 App 毫秒级直连，海外 App 顺畅走代理。',
          '场景二：iPhone 上使用 ChatGPT 官方客户端或网页版 Gemini 时提示“地区不支持”。即使机场节点很多，默认自动测速往往会选中延迟最低的香港节点，而香港 IP 无法使用主流 AI 服务。此时在 Shadowrocket 中不要开启“按延迟自动切换”，而是手动选中列表里的日本、新加坡或美国节点，或者在「配置」规则里为 OpenAI 单独指定非香港策略组。',
          '场景三：在 iPhone 上使用本地分流规则时，很多用户不知道如何把“规则文件（Config）”更新到最新。实际上，Shadowrocket 默认内置的规则库虽然够用，但随着国内新兴域名和海外 AI 新域名的不断增加，每隔一两个月在「配置」页点击一次远程规则更新（或使用机场订阅自带的分流规则），能有效防止新上线的国内网站误走代理，也能让 ChatGPT、Claude、Gemini 等新平台域名精准命中非香港节点。',
        ],
      },
      {
        heading: '五、可落地的 iPhone 订阅核对 6 步清单',
        paragraphs: [
          '在 iPhone 上安装与导入订阅时，请逐条核对以下 6 项检查点：',
        ],
        bullets: [
          '核对 1（识别正版开发者）：登录外区 App Store 时，切记只在 App Store 内部切换账号，不要在手机「设置」最顶部的 iCloud 里登录他人共享账号以防锁机；下载 Shadowrocket 时认准开发商 `Shadow Launch Technology Limited`，图标为经典蓝白火箭，切勿下载名称带有“Free”“Lite”的高仿广告软件。',
          '核对 2（复制正确订阅链接）：用 Safari 打开机场官网后台，点击复制「通用订阅」或「Shadowrocket 订阅」；切勿把官网注册链接粘贴进去。',
          '核对 3（添加订阅并更新）：打开 Shadowrocket 点击右上角 `+`，类型选择 `Subscribe`，在 URL 栏粘贴链接，备注填机场品牌名，点击右上角保存。',
          '核对 4（切换全局路由为配置）：回到首页，点击「全局路由」，确认已选中「配置（Config）」，并允许 iOS 弹出的添加 VPN 配置权限请求。',
          '核对 5（开启订阅自动更新）：进入右下角「设置 → 订阅」，打开「打开时更新」与「自动后台更新」，保证机场维护更换节点 IP 后手机能自动同步。',
          '核对 6（连通性测试）：点击首页「连通性测试」按钮，确认核心节点有正常的毫秒级延迟反馈（注意：部分开启了禁 Ping 或仅支持 HTTPS 握手的专线节点，需在设置中将测试方法改为 `CONNECT` 或 `URL` 测试才准确）。',
        ],
      },
      {
        heading: '六、风险提示、边界条件与常见误区',
        paragraphs: [
          'iOS 端最大的安全风险来自于“共享外区 Apple ID 登错位置”。如果为了图省事从网上找来免费的共享外区账号，千万不要在手机「系统设置 → 顶部头像」处登录，一旦账号被原主人开启丢失模式锁定，整部 iPhone 都会变砖。正确做法是自己注册一个专属的外区 Apple ID，或者仅在「App Store 应用商店」右上角头像处临时切换下载。',
          '另一个常见误区是看到“连通性测试全部显示超时（Timeout）”就以为机场跑路了。实际上，Shadowrocket 默认的连通性测试早期采用 ICMP Ping，而很多 IPLC/IEPL 专线入口为了防御攻击会关闭 ICMP 回显，导致 Ping 值显示超时但实际网页完全秒开。进入 Shadowrocket「设置 → 延迟测试方法」，将其从 `TCP` 或 `ICMP` 调整为 `CONNECT`（HTTP URL 测试）即可测出真实可用性。',
        ],
      },
      {
        heading: '七、决策建议：iPhone 用户的省心方案',
        paragraphs: [
          '对于绝大多数 iPhone 与 iPad 用户，花一次小额买断费购入正版 Shadowrocket 是长期最省心的选择。它对市面上所有机场（包括边缘节点、极连云、光年梯、速界、快狸等）的通用订阅都有近乎完美的兼容度，规则维护简单，耗电量也控制得很好。',
          '如果家中还有多台苹果设备（iPad、Mac），在个人专属外区 Apple ID 下购买一次 Shadowrocket，即可在同账号下的 iPhone 和 iPad 上共同使用，再搭配不限同时在线设备数的机场套餐，整体使用成本极低。',
          '另外，对于经常出差、在地铁和高铁上频繁切换蜂窝网络与 Wi-Fi 的 iPhone 用户，建议打开 Shadowrocket 的「设置 → 按需连接（On Demand）」功能，或者在 iOS 控制中心与快捷指令中添加切换开关。这样当网络信号在 4G/5G 基站间短暂中断又恢复时，本地 Network Extension 隧道能自动平滑重建，无需每次手动切回 App 里重连。',
          '对于同时持有 iPad 与 iPhone 的苹果生态用户，还可以通过 Shadowrocket 内置的 iCloud 同步功能（在「设置 → iCloud」中开启），将已配置好的订阅列表、常用分流规则与本地节点备注自动同步到同一 Apple ID 下的另一台 iOS/iPadOS 设备中，省去在平板上重复扫码或复制长链接的步骤。',
          '最后需要提醒的是，iOS 系统自带的“无线局域网助理”或“低数据模式”有时会干扰后台订阅的自动拉取。如果你发现 Shadowrocket 设置了打开时更新却经常刷新超时，可以检查手机是否处于“低电量模式”或“低数据模式”下，关闭这些限制后重新下拉订阅列表通常即可恢复正常。',
          '另外，对于部分习惯在 iPhone 上使用 Safari 浏览器无痕模式查阅海外资料的用户，如果发现无痕窗口下部分网页依然加载异常，可检查 iOS「设置 → Safari 浏览器 → 隐藏 IP 地址」选项，将其设为“关闭”或“仅限跟踪器”，避免与本地代理分流规则产生多余的二次中继冲突。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Shadowrocket 小火箭专题', href: '/clients/shadowrocket/' },
      { label: '设备适配矩阵', href: '/devices/' },
    ],
    faqs: [
      {
        question: 'iPhone 打开小火箭后提示添加 VPN 配置正常吗？',
        answer: '完全正常。iOS 系统要求所有本地代理分流软件都必须通过 Network Extension 框架建立一条本地 VPN 通道来接管系统流量。点击“允许”并输入锁屏密码或面容验证即可，这并不会把你的国内流量发往外部 VPN 服务器。',
      },
      {
        question: '为什么小火箭里“连通性测试”显示很多节点超时，但点开网页其实能用？',
        answer: '因为许多专线机房禁用了常规的 Ping 检测。请进入 Shadowrocket 底部「设置 → 延迟测试方法」，将其修改为 `CONNECT`（通过模拟真实网页握手测速），再回首页测试就能看到真实的延迟数值。',
      },
      {
        question: 'iPhone 锁屏待机一段时间后，为什么微信消息收不到或网页要重新刷新？',
        answer: '在「配置」模式下国内微信走直连，通常不受影响；如果遇到海外软件断流，可以检查 Shadowrocket「设置 → 按需连接」是否开启，或者检查是否同时开启了系统的低电量模式导致后台网络挂起。',
      },
      {
        question: 'App Store 里搜 Shadowrocket 出来好几个名字很像的软件，怎么辨别？',
        answer: '正版 Shadowrocket 的开发者名称为 `Shadow Launch Technology Limited`，目前为付费买断应用（非免费带内购订阅）。凡是名字里带“VPN”“Free”“Proxy”且标榜免费下载再引导你开通每周几十元自动续费的，全部是高仿山寨软件，切勿下载付款。',
      },
      {
        question: 'iPhone 可以和家里的 Windows 电脑共用同一个机场账号订阅吗？',
        answer: '只要你购买的机场套餐支持多设备同时在线（例如边缘节点、极连云、光年梯、速界、快狸均明确标注不限同时在线设备数），就可以直接把同一份订阅分别导入 iPhone 和电脑，流量从同一个总额度中扣除。',
      },
      {
        question: '在 iPhone 上开启 Shadowrocket 后，手机发热量和耗电量会明显增加吗？',
        answer: '正常日常浏览和发消息耗电增加微乎其微（通常在每天 3%–5% 以内）。如果发现明显发热耗电，通常是因为后台某个 App 在高频重连失败的节点，或者使用了高加密开销的协议进行大流量下载。切换为延迟低且稳定的专线节点，并确保全局路由处于「配置」模式即可改善。',
      },
    ],
  },
  {
    slug: 'lt-38-android-client-sub-checklist',
    title: 'Android 客户端订阅格式核对清单：FlClash、分应用代理与后台保活',
    seoTitle: 'Android 客户端订阅格式核对清单 | 梯子优选',
    description: '面向 Android 手机用户的订阅格式与系统权限清单，覆盖 FlClash、Clash Meta 系客户端的安装、电池优化白名单与分应用代理设置。',
    keyword: 'Android 客户端订阅格式核对清单',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-12',
    readingMinutes: 10,
    summary: '直接回答：Android 端优先推荐安装开源的 FlClash 或 Clash Meta 系（如 Mihomo/ClashMetaForAndroid）客户端，直接导入机场提供的 Clash YAML 订阅。由于国产定制 Android 系统（MIUI/HyperOS、ColorOS、HarmonyOS 等）激进的后台杀进程机制，配置完成后务必关闭该应用的「电池优化」并锁定后台卡片，同时开启「分应用代理」让国内高频应用完全不经过代理通道。',
    sections: [
      {
        heading: '一、直接结论：Android 端客户端与核心设置要点',
        paragraphs: [
          '与 iOS 生态高度统一不同，Android 端面临的最大挑战不是下载软件（开源 APK 可直接安装），而是各家手机厂商深度定制的后台省电策略以及系统安全中心的安装拦截。在客户端选型上，目前体验最均衡的是基于 Flutter 与 Mihomo 内核的 FlClash，以及同样基于 Mihomo 内核的 Clash Meta 系客户端；如果你习惯类似 v2rayN 的列表界面，也可以选择 v2rayNG 导入通用 Base64 订阅。',
          '在订阅格式兼容上，FlClash 与 Clash Meta 系客户端均原生支持机场输出的 Clash YAML 订阅，导入后自带规则分流、自动测速与多分组切换。而 v2rayNG 则主要面向 Base64 通用订阅，适合需要快速导入单条分享链接或极简轻量运行的场景。',
          '装好软件并导入订阅后，Android 端还有两个决定日常流畅度的必做设置：一是“后台保活（电池白名单 + 多任务加锁）”，防止手机息屏五分钟后代理被系统强行冻结；二是“分应用代理（Per-App Proxy）”，利用 Android 系统原生支持的 VpnService 应用白名单/黑名单机制，直接把微信、支付宝、网银、国内打车和外卖软件排除在代理通道之外。',
        ],
      },
      {
        heading: '二、核心概念：Android VpnService 与分应用代理优势',
        paragraphs: [
          'Android 系统为代理客户端提供的标准接口是 `VpnService`。当你在 FlClash 中点击启动开关时，系统会弹出“网络连接请求”提示，授权后屏幕顶部状态栏会出现一把钥匙或 VPN 图标。和 iOS 一样，这只是在手机本地建立了一套虚拟网卡路由机制，用来截获并分流系统流量。',
          '相比桌面端需要完全依赖域名/IP 规则库（Rule）来判断一个请求是国内还是国外，Android 的 `VpnService` 拥有一项极其强大的原生能力——**分应用代理**。它可以在操作系统内核层直接按 App 包名决定哪些软件的流量进入代理通道，哪些软件的流量彻底不经过代理客户端。',
          '这意味着你可以直接设置“黑名单模式（绕过列表中的应用）”，把微信、支付宝、手机银行、抖音、淘宝、高德地图全部勾选绕过；或者设置“白名单模式（仅代理列表中的应用）”，只勾选 Chrome、YouTube、ChatGPT、Telegram 等需要跨境联网的 App。白名单模式下，国内任何 App 连一丁点额外延迟都不会产生，且绝对不会误耗海外套餐流量。',
        ],
      },
      {
        heading: '三、多维度深度对比：Android 主流客户端与系统权限差异',
        paragraphs: [
          '从协议覆盖与订阅格式来看，FlClash 与 ClashMetaForAndroid 共享 Mihomo 内核，对现代协议（Shadowsocks、VMess、Trojan、VLESS-REALITY、Hysteria2）实现了全覆盖，并且可以直接复用与 Windows/macOS 完全一致的 Clash YAML 订阅，无需为手机单独维护一套规则。',
          'v2rayNG 则依托 Xray-core（部分版本集成相关组件），体积非常小，安装包通常只有十几 MB，在老旧千元机或低内存设备上运行非常轻快。但它默认读取 Base64 通用订阅，缺乏 Clash 系客户端那样直观的策略组图形化面板。',
          '在系统兼容性方面，不同品牌的国产 Android 系统对后台进程的限制力度不同。小米 HyperOS / MIUI、OPPO ColorOS、vivo OriginOS 以及华为鸿蒙系统在默认“智能省电”模式下，往往会在屏幕熄灭后切断后台无交互应用的网络唤醒甚至直接清理 VPN 服务。因此，配置电池策略是 Android 端稳定使用的核心环节。',
        ],
        table: {
          headers: ['客户端名称', '底层内核与订阅格式', '分应用代理支持', '适用场景与特点'],
          rows: [
            ['FlClash', 'Mihomo 内核；Clash YAML 订阅', '支持白名单 / 黑名单分应用模式', '界面现代美观，与 Windows/macOS 版 FlClash 操作逻辑一致，新手首选'],
            ['ClashMetaForAndroid', 'Mihomo 内核；Clash YAML 订阅', '支持白名单 / 黑名单分应用模式', '经典 Clash 安卓界面，规则覆写与日志排查功能成熟'],
            ['v2rayNG', 'Xray 内核；通用 Base64 订阅', '支持分应用代理（绕过或仅代理）', '体积极轻、兼容低配机型，适合习惯纯节点列表的用户'],
            ['sing-box (SFA)', 'sing-box 内核；JSON 配置文件', '支持按包名精细分流路由', '全协议支持极强，但配置门槛高于 FlClash'],
          ],
        },
      },
      {
        heading: '四、真实使用场景：国产手机安装与防断连实战',
        paragraphs: [
          '场景一：用户在手机浏览器从 GitHub 下载了 FlClash 的 `.apk` 安装包，点击安装时手机安全中心弹出“未经过应用商店安全检测，存在高风险”，甚至直接拦截安装按钮。这是国产定制系统的常规风控提示（只要不是商店上架的软件都会触发）。只要确认下载链接来自开源项目的官方发布页，在安全提示界面点击“继续安装”或暂时关闭“纯净模式 / 安全守护”即可顺利安装。',
          '场景二：手机亮屏时看海外视频一切正常，但把手机放进口袋锁屏十分钟后再拿出来，发现 Telegram 一直显示“Connecting...”转圈，必须重新打开 FlClash 点一下关闭再开启才能恢复。这就是典型的后台被杀或网络冻结现象，按照下面的保活步骤放行电池优化即可彻底解决。',
          '场景三：部分 Android 手机用户在开启分应用代理后，发现系统自带的“无线投屏”或本地局域网打印、NAS 访问突然失灵了。这是因为部分厂商的局域网发现协议走了特殊组播端口。在 FlClash 或 ClashMetaForAndroid 中，只需确认开启了「绕过私有网络 / 局域网（Bypass Private Network）」，并在分应用代理的黑名单中勾选系统投屏与智能家居 App，即可同时兼顾海外联网与家里局域网设备互联。',
        ],
      },
      {
        heading: '五、可落地的 Android 端配置与保活 6 步清单',
        paragraphs: [
          '在 Android 手机上部署代理客户端时，建议按以下顺序完成全部设置：',
        ],
        bullets: [
          '第一步（选择正确的 APK 架构）：现代 64 位 Android 手机优先下载 `arm64-v8a` 版本；如果不确定手机 CPU 架构，下载体积稍大的全架构通用包（`universal`）也可正常安装。',
          '第二步（导入 YAML 订阅）：在机场控制台复制 Clash 订阅地址，打开 FlClash 的「配置」页点击添加并粘贴 URL，等待节点拉取完成。',
          '第三步（开启分应用代理）：在 FlClash 设置中开启「访问控制 / 分应用代理」，推荐选择“仅代理已选应用（白名单）”或“绕过已选应用（黑名单）”，确保网银、支付软件与国内常用 App 完全直连。',
          '第四步（关闭电池优化）：进入手机「系统设置 → 应用管理 → 找到 FlClash → 省电策略 / 耗电管理」，将其改为「无限制（允许后台高耗电 / 允许完全后台行为）」。',
          '第五步（锁定后台任务卡片）：从屏幕底部上滑进入多任务后台切换界面，长按或下拉 FlClash 应用卡片，点击「加锁（锁定）」图标，避免一键清理内存时顺手把代理杀掉。',
          '第六步（开启通知栏常驻）：在系统通知权限中允许客户端显示常驻通知栏状态，保持前台服务优先级，大幅降低系统回收进程的概率。',
        ],
      },
      {
        heading: '六、风险提示、边界条件与常见误区',
        paragraphs: [
          'Android 端最需要注意的安全风险是“切勿在百度或第三方不知名下载站搜索下载客户端”。由于代理软件在官方应用商店缺席，搜索结果前排充斥着大量被植入广告 SDK 甚至恶意劫持代码的山寨修改版 APK。务必通过 GitHub 官方仓库 Release 页面或可信的开源镜像校验下载。',
          '另一个常见误区是开启了“分应用代理（白名单）”后，却忘记把“系统浏览器”或“需要登录校验的 Google Play 服务”勾选进去，结果导致打开 App 内部网页授权登录时一直转圈。使用白名单模式时，记得把常用海外浏览器（如 Chrome）以及 Google Play 商店、Google 服务框架一并纳入代理名单。',
        ],
      },
      {
        heading: '七、决策建议：Android 用户的稳定使用组合',
        paragraphs: [
          '对于绝大多数 Android 手机用户，最推荐的组合是「FlClash（arm64-v8a 版）+ 机场标准 Clash 订阅 + 白名单分应用代理 + 电池无限制保活」。这套组合既保留了国内应用 0 延迟的原生体验，又能在锁屏后维持稳定的后台推送通道。',
          '如果你经常外出在 4G/5G 蜂窝网络与公司、家里 Wi-Fi 之间频繁切换，建议优先选择支持 BGP 多线接入或智能选路专线的机场服务（例如神行加速、边缘节点、极连云或光年梯），在移动网络基站切换时连接恢复速度会明显优于普通单线直连。',
          '最后，若你同时拥有一台 Android 平板或安卓车载大屏设备，FlClash 的跨设备一致性优势会更加明显——在手机上验证好用的订阅链接与分应用代理逻辑，直接复制到平板上即可获得完全一致的操作界面和稳定表现，无需重新学习另一套软件。',
          '此外，针对部分使用双卡双待（例如一张电信卡、一张移动卡）切换流量的 Android 用户，如果在切换主副卡数据网络后发现原本顺畅的节点突然延迟飙升，建议打开客户端重新做一次延迟测试，或者切换到支持 BGP 三网优化多线入口的节点，这样无论当前哪张卡走数据流量都能保持稳定低丢包。',
          '在日常存储与清理习惯上，千万不要把代理客户端加入手机管家的“深度清理垃圾”或“自启拦截”名单中，否则系统定时清理后台缓存时不仅会杀掉代理服务，还可能误删客户端本地缓存的 GeoIP / RuleSet 规则数据库，导致下次打开时需要重新下载规则文件。',
          '同时，部分折叠屏或大屏 Android 手机在分屏模式下切换应用时，若遇到海外视频 App 缓冲变慢，可顺手检查是否开启了系统的“网络加速 / 双 Wi-Fi 并发”功能——部分厂商的底层多网并发加速策略偶尔会绕过本地 VPN 隧道，关闭该项系统实验性开关通常即可恢复稳定。',
        ],
      },
    ],
    relatedLinks: [
      { label: 'FlClash 专题教程', href: '/clients/flclash/' },
      { label: '神行加速（移动端优化）', href: '/airports/shenxing-jiasu/' },
    ],
    faqs: [
      {
        question: 'Android 安装 APK 时提示安全风险怎么办？',
        answer: '只要是从 GitHub 官方开源仓库下载的原版安装包（如 FlClash 或 v2rayNG），国产手机安全中心弹出的“未知来源”或“未备案”属于常规提示而非真的有病毒。在系统安装界面核对应用签名与来源无误后，选择授权继续安装即可；部分机型需临时在设置中关闭“纯净模式”。',
      },
      {
        question: 'Android 手机开启代理后，为什么状态栏一直有个钥匙或 VPN 图标，可以去掉吗？',
        answer: '这是 Android 系统 `VpnService` 的安全机制强制显示的图标，用来提醒用户当前有应用正在接管系统网络流量，无法通过客户端软件本身强行隐藏（部分系统支持在状态栏图标管理中隐藏 VPN 图标显示，但不影响底层正常运行）。',
      },
      {
        question: '分应用代理用“白名单（仅代理选中）”好还是“黑名单（绕过选中）”好？',
        answer: '如果你只用少数几个固定的海外 App（如浏览器、YouTube、ChatGPT、Telegram），强烈推荐用“白名单”模式，省电且绝不误伤国内应用；如果你安装了大量海外工具且经常装新 App，用“黑名单”模式把国内大厂应用和网银排除掉会更省事。',
      },
      {
        question: 'Android 端和电脑端同时连同一个账号，会不会互相顶掉？',
        answer: '取决于机场套餐的并发设备限制。例如边缘节点、极连云、光年梯、速界和快狸都明确标注不限同时在线设备数，手机和电脑可以同时在线使用；如果使用的是限制设备数的套餐，则需注意同时在线的终端数量不要超过上限。',
      },
      {
        question: '为什么有时候手机连着 Wi-Fi 能上，切到 5G 流量就全部连不上？',
        answer: '不同移动运营商（电信/联通/移动）对部分端口或协议的 QoS 策略不同。遇到这种情况，可以在客户端内点击「更新订阅」切换至其他协议节点（如从 Shadowsocks 切换到 Trojan 或 Hysteria2），或者尝试开启客户端设置里的“绕过局域网”与 DNS 覆写（DoH）选项。',
      },
      {
        question: 'Android 手机开启系统自带的“私人 DNS（DoT）”会影响代理客户端分流吗？',
        answer: '可能会产生冲突。部分安卓机型开启系统级私人 DNS 后，会让部分域名绕过本地 VPN 虚拟网卡的 DNS 劫持模块，导致分流规则失效或海外解析变慢。使用 FlClash 等客户端时，建议将手机系统设置里的「私人 DNS」设为「关闭」或「自动」，把 DNS 解析统一交由代理客户端处理。',
      },
    ],
  },
  {
    slug: 'lt-39-evaluating-node-count-changes',
    title: '订阅更新后节点数量变化如何判断？正常线路维护与异常清空区分',
    seoTitle: '订阅更新后节点数量变化如何判断？ | 梯子优选',
    description: '教你在客户端执行更新订阅后，如何区分正常的机房节点轮换维护与套餐过期/订阅被重置导致的节点异常清空。',
    keyword: '订阅更新后节点数量变化如何判断',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-12',
    readingMinutes: 10,
    summary: '直接回答：更新订阅后节点数量出现小幅增减（例如从 140 个变成 132 个或增加到 155 个）属于机房例行维护或线路扩容的正常现象；但如果节点数量骤降为 0 个，或者只剩下 1–2 条写着“套餐已到期”“流量已用尽”的提示型伪节点，则说明账号套餐失效或订阅令牌已被重置，需要登录官网控制台续费或重新复制新订阅。',
    sections: [
      {
        heading: '一、直接结论：节点变化的三种状态定性',
        paragraphs: [
          '代理客户端每次执行“更新订阅”时，本质上都是向机场后端重新拉取一份最新的节点清单。由于机场上游的国内 BGP 入口、跨境专线落地机房以及流媒体解锁 IP 处于动态运营之中，节点数量几乎不可能全年一成不变。',
          '我们可以把更新订阅后的节点数量变化清晰地划分为三类情况：第一类是“正常波动”，表现为节点总数增减在 5%–20% 之间，核心地区（港、日、新、美）节点依然齐全且延迟正常，这属于机房下线维护或新增备用入口；第二类是“计费状态变更”，表现为节点全部消失，仅剩 1 到 3 条以中文提示账号状态（如“剩余流量：0GB”“套餐已过期请续费”）的占位节点；第三类是“订阅接口或解析异常”，表现为客户端直接报错且节点列表清空为 0。',
          '学会在 10 秒内分辨这三种状态，能避免你在正常维护时惊慌失措，也能在账号真正到期或令牌失效时第一时间找对修复路径。',
        ],
      },
      {
        heading: '二、核心概念：机房节点轮换、信息占位节点与静态缓存',
        paragraphs: [
          '在正规专线的运营日常中，为什么节点会时增时减？一方面，当某台海外落地机房的 IP 段被主流流媒体（如 Netflix）或 AI 平台（如 OpenAI）临时风控，运维人员会临时下线该节点进行 IP 更换，或者新上线一组标注了不同入口（如电信入口、移动入口、BGP 入口）的均衡节点；另一方面，部分机场也会根据不同时段负载，动态调整冷门国家节点的数量。',
          '至于“信息占位节点”，这是绝大多数机场面板（如 V2Board）的标准设计：后端会把“官网最新域名”“套餐到期日期”“剩余流量”伪装成几条指向 `127.0.0.1` 或无效地址的节点名，放在列表最顶部方便用户在客户端里直接看到账号状态。当你的套餐到期或当月流量归零时，后端不再下发真实可用的服务器地址，只保留这几条提示节点提醒你续费或重置流量。',
          '另外需要注意的是，现代客户端（如 Clash Verge Rev）在更新订阅失败时，通常会保留上一次成功拉取的本地缓存文件，并不会立刻把你的节点清空；但如果你是全新导入一条失效链接，列表就会直接是空的。',
        ],
      },
      {
        heading: '三、多维度深度对比：正常维护 vs 账号异常 vs 链接失效',
        paragraphs: [
          '通过观察“节点数量变化幅度”“提示信息内容”“HTTP 状态码”以及“旧节点是否还能连通”四个维度，可以精准定位节点变化背后的真实原因。例如，当机场只是下线了 5 台故障机器进行维护时，客户端更新会顺利返回 HTTP 200，剩余一百多个节点依然可以正常测速并打开网页。',
          '而当你的月付或年付套餐正好在今天到期时，客户端更新订阅其实也是返回 HTTP 200（接口本身没坏），但返回的配置里把所有真实节点都过滤掉了，只剩下一条“您的套餐已到期”提示节点，此时你点任何连接都会失败。',
          '最后一种情况是机场更换了订阅域名或你在网页端点击了“重置订阅链接”。此时旧订阅链接的 Token 已经作废，客户端更新时服务端会返回 HTTP 403/404 报错，或者因为本地开启了失效的旧节点去拉取订阅而报 Connection Timeout，必须回到官网复制新链接覆盖。',
        ],
        table: {
          headers: ['观察到的现象', '可能原因定性', '节点列表与提示特征', '对应处理动作'],
          rows: [
            ['节点数小幅增减（如 200 → 188 或 120 → 135）', '正常机房维护、IP 轮换或新线路扩容', '核心地区节点齐全，测速有正常延迟反馈', '无需任何特殊处理，重新测速选择低延迟节点即可'],
            ['只剩 1–3 条节点，名称为中文提示', '账号套餐已到期，或当月流量已耗尽', '节点名为“已到期”“流量用尽”“官网地址”等占位文本', '登录官网控制台核对到期日与剩余流量，按需续费或重置'],
            ['更新报错 HTTP 403 / 404，节点归零或更新失败', '订阅 Token 被重置，或旧订阅域名已停用', '客户端弹出报错弹窗，无法拉取最新配置', '登录官网最新入口，在仪表盘重新复制订阅链接覆盖导入'],
            ['同一订阅在 A 端 160 个，在 B 端只有 110 个', '客户端协议过滤或 UA 识别格式差异', '新客户端节点全，旧客户端或部分软件少了部分协议节点', '升级少节点的客户端至最新版，并核对订阅 UA 设置'],
            ['节点数量不变，但突然全部显示 Timeout', '本地系统时间偏差、网络断网或全局规则冲突', '节点名都在，但全部无法握手或延迟测试超时', '校准系统时间误差 < 90 秒，关闭其他冲突 VPN 后重试'],
          ],
        },
      },
      {
        heading: '四、真实场景分析：遇到节点骤减时的判断过程',
        paragraphs: [
          '场景一：某天晚上用户在 Clash Verge Rev 中点击更新订阅，发现原本 200+ 的节点变成了 192 个，仔细一看少了几个香港冷门节点。此时打开延迟测试，其余香港、日本、新加坡节点延迟依然稳定，网页秒开。这属于典型的上游机房例行维护或故障剔除，完全不必担心。',
          '场景二：用户出差两周回来打开电脑，点了一下更新订阅，发现节点列表瞬间变成只剩 2 条：“距离到期还剩 0 天”“请前往官网续费”。这说明月付 30 天的周期刚刚结束。登录官网控制台续费后，再回到客户端点一次“更新订阅”，原本的 100 多个节点就会立刻恢复。',
          '场景三：用户某天把电脑借给朋友或重装系统后重新导入之前保存在记事本里的旧订阅链接，结果客户端直接提示下载失败。回忆起上个月曾在官网修改密码时顺手点过一次“重置订阅地址”，于是登录官网后台复制最新的一条链接导入，节点瞬间全部回归。',
        ],
      },
      {
        heading: '五、可落地的五步排查与恢复流程',
        paragraphs: [
          '当你对更新后的节点数量变化感到疑惑时，按以下步骤依次检查，通常一分钟内就能得出结论：',
        ],
        bullets: [
          '第一步（先看节点名称文字）：把客户端的节点列表拉到最顶部，仔细阅读前 3 条节点的名称，看是否直接写着“流量已用完”“套餐已过期”或官网维护公告。',
          '第二步（关闭代理再刷一次）：先彻底关闭客户端的「系统代理」和「TUN 模式」开关，确保当前电脑处于正常直连网络下，再点击一次「更新订阅」，排除因为“套娃代理”导致的拉取失败。',
          '第三步（核对官网后台节点清单）：用浏览器登录机场官网控制台，查看「节点状态」页展示的实时在线节点数与地区分布，看是否与客户端拉取到的一致；同时顺便核对「公告栏」是否有近期线路调整通知。',
          '第四步（检查账单与重置日期）：在官网「我的订阅」确认套餐有效期与已用流量（同时注意是否有高倍率节点提前耗尽了额度；若选择全节点 1.0x 倍率品牌如边缘节点、极连云、光年梯，后台扣费会更直观）。',
          '第五步（覆盖更新订阅地址）：如果确认官网套餐正常但客户端依旧报错无法更新，直接在官网复制最新订阅地址，在客户端中新建一条配置导入测试，确认正常后删掉旧配置即可。',
        ],
      },
      {
        heading: '六、风险提示与常见误区',
        paragraphs: [
          '一个需要警惕的误区是“盲目删除现有可用配置”。有些用户在看到客户端弹出一次更新失败（比如刚好遇到本地 Wi-Fi 波动或机场面板短时维护）时，直接把原有的订阅配置文件删掉了，结果手头又没保存官网最新入口，导致彻底断网无法登录网页找回新链接。正确的习惯是：先在旧配置的基础上直接点更新，或者新建一条测试配置，确认新配置能正常连上后再删除旧的。',
          '此外，如果你使用的是支持“永久不限时一次性流量包”的套餐（如边缘节点 100G 永久不限时包），虽然时间上不会过期，但一旦总流量消耗完毕，更新订阅后同样会变成提示节点。定期瞄一眼客户端或控制台的剩余流量进度条，可以避免关键时刻突然断档。',
        ],
      },
      {
        heading: '七、决策建议：如何减少节点变化带来的干扰',
        paragraphs: [
          '为了不被正常的节点数量增减打扰日常使用，建议在 Clash Verge Rev 或 Shadowrocket 中合理利用「自动选择（URL-Test）」或地区分组（如“香港自动”“日本自动”“新加坡自动”）。这样即使某几台具体编号的节点下线维护，策略组也会在几十毫秒内自动切换到同地区其他健康节点，你的实际使用几乎不会有任何感知。',
          '同时，养成在官网控制台收藏“线路检测入口”和“工单系统入口”的习惯，并在客户端开启合理的自动更新周期（例如每 24 小时更新一次），就能从容应对绝大多数常规线路轮换。',
          '如果你使用的是像边缘节点（200+ 全球节点池）或极连云、光年梯这样节点池规模较大的专线品牌，平时哪怕有十几个节点同时在进行机房轮换或 IP 刷新，每个核心地区依然有充足的冗余节点兜底，不会对日常使用造成任何中断感。',
          '另外，养成在客户端每次大版本更新订阅前顺手留意一下“地区分组是否完整”的习惯也非常有用，只要港、日、新、美四大常用地区依然存在可用节点，就说明服务整体运行健康。',
        ],
      },
    ],
    relatedLinks: [
      { label: '问题诊断中心', href: '/diagnostics/' },
      { label: '订阅管理专题', href: '/subscriptions/' },
    ],
    faqs: [
      {
        question: '订阅更新失败但旧节点还能连，需要立刻处理吗？',
        answer: '如果旧节点目前还能正常联网，说明海外落地服务器依然在线，只是拉取订阅配置的接口域名或你的本地网络暂时波动。不必惊慌，可以先保持当前连接，抽空通过官网最新入口登录控制台，核对一下订阅地址是否有变更通知即可。',
      },
      {
        question: '为什么更新订阅后，原本的“香港 01”节点不见了，多了一个“香港 08”？',
        answer: '这是非常正常的机房节点轮换。机场运维人员在某台机器到期、被风控或升级硬件时，会下线旧编号节点并上线新编号节点，只要同地区整体可用节点充足，就不影响正常使用。',
      },
      {
        question: '更新订阅后节点数量暴增一倍，是怎么回事？',
        answer: '通常有两个原因：一是机场近期进行了线路扩容或新增了多网优化入口（例如同一组落地增加了电信/联通/移动独立入口）；二是机场调整了策略组模板，把原本隐藏的备用节点或按协议拆分的节点同时下发了出来。',
      },
      {
        question: '客户端提示“订阅已更新”，但节点列表里的时间和剩余流量一直没变？',
        answer: '请检查客户端是否处于全局代理或旧节点连通不良的状态，导致拉取到了 CDN 缓存的旧响应；也可能是机场后端短暂关闭了 `Subscription-Userinfo` 头部回传。建议登录官网控制台查看最准确的实时流量数值。',
      },
      {
        question: '如果我手动在客户端删掉了几个不喜欢的地区节点，下次更新订阅会恢复吗？',
        answer: '会的。每次更新订阅都会用服务端下发的最新完整列表覆盖本地原有节点列表。如果你希望长期屏蔽某些冷门国家节点（或固定只保留港日新美），应该使用客户端的「规则覆写（Override / Filter）」功能进行正则过滤，而不是手动逐条删除。',
      },
      {
        question: '更新订阅后发现新增了很多“倍率 2.0x”或“实验性”节点，客户端会自动切过去吗？',
        answer: '如果你的客户端开启了「自动选择（URL-Test）」策略组，且该策略组把所有节点都包含在内，那么只要新节点的延迟恰好最低，客户端确实可能会自动切过去。建议在日常使用时留意节点名称上的倍率标注，或直接使用全节点统一 1.0x 倍率的品牌（如边缘节点、极连云、光年梯），彻底免除误切高倍率节点的隐患。',
      },
    ],
  },
  {
    slug: 'lt-40-expired-sub-link-vs-expired-plan',
    title: '订阅链接失效与套餐到期如何区分？HTTP 403/404 报错与令牌重置识别',
    seoTitle: '订阅链接失效与套餐到期如何区分？ | 梯子优选',
    description: '对照客户端更新订阅时的具体报错信息，快速区分“订阅链接令牌被重置（失效）”与“账号套餐到期/流量用尽”。',
    keyword: '订阅链接失效与套餐到期如何区分',
    category: 'subscription',
    categoryLabel: '订阅兼容',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-12',
    readingMinutes: 10,
    summary: '直接回答：订阅链接失效（令牌被重置或订阅域名停用）在客户端更新时会直接抛出网络或鉴权报错（如 HTTP 403 Forbidden、HTTP 404 Not Found、Token Error）；而套餐到期或流量耗尽时，客户端通常能顺利完成 HTTP 200 订阅更新，但节点列表会被替换为“套餐已到期”或“流量已用尽”的中文提示节点。两者的修复方式截然不同，前者只需重复制新链接，后者需要续费或重置流量。',
    sections: [
      {
        heading: '一、直接结论：报错现象与账号状态的本质区别',
        paragraphs: [
          '当客户端无法拉取节点或突然全线断连时，用户最容易混淆的两个概念是“订阅链接失效”和“套餐到期”。实际上，从服务端响应的逻辑来看，这两者在客户端上的表现几乎是完全相反的。',
          '“订阅链接失效”指的是你粘贴在客户端里的这串 URL 本身已经失去了访问权限或找不到目标服务器。常见原因包括：你在官网后台点击过“重置订阅链接”导致旧 Token 作废、机场更换了专门的订阅分发域名，或者链接在复制时被截断缺少了末尾字符。这种情况下，客户端连门都进不去，更新时会直接弹窗报错，根本不会更新节点列表。',
          '而“套餐到期或流量用尽”时，你的账号本身依然存在，订阅 Token 也是完全合法有效的。因此客户端向服务器请求订阅时，服务器会礼貌地返回正常的配置响应，只是为了防止你继续使用，服务器会在下发的配置里把真实代理服务器全部抽空，换成几条写着账户状态提示的节点，同时在流量统计栏显示已过期或已用尽。',
        ],
      },
      {
        heading: '二、核心概念：HTTP 状态码、Token 校验与账户计费状态',
        paragraphs: [
          '理解客户端弹出的英文报错，只需要掌握最关键的几个 HTTP 状态码含义。当客户端发起更新请求时，最常见的是 `HTTP 403 Forbidden`（拒绝访问）或 `401 Unauthorized`（未授权），这几乎可以 100% 锁定为订阅链接中的 `token` 字段已被重置或账号存在异常风控；如果是 `HTTP 404 Not Found` 或 `DNS Lookup Failed`，则说明机场升级了后台路径或停用了旧的订阅域名。',
          '相比之下，如果是 `Connection Timeout`（连接超时）或 `EOF` 错误，并不一定代表链接失效！在日常排查中，有超过一半的“更新订阅超时”是因为用户当前电脑开着代理开关，而旧节点已经连不上了，客户端默认尝试“通过旧代理去连接订阅服务器”，结果在第一跳就卡死了。',
          '另一方面，账户的“订阅有效期”和“账号本身注册状态”也是分离的。套餐到期后，你的官网登录账号、工单记录和邀请关系都还在，只是当前订阅权限暂停；续费之后，通常原有的订阅链接（只要没点过重置）会立即恢复下发全部真实节点。',
        ],
      },
      {
        heading: '三、多维度对照表：精准定位故障类型与修复路径',
        paragraphs: [
          '为了方便在遇到报错时快速对号入座，下表整理了五种最常见的更新异常表现及其背后的真实原因与标准处置方法：',
        ],
        table: {
          headers: ['客户端具体报错 / 表现', '底层原因判断', '官网后台通常显示状态', '最快修复步骤'],
          rows: [
            ['HTTP 403 / 401 / Token Error', '订阅令牌（Token）已被重置，或链接复制不完整', '套餐正常有效，但新旧 Token 不匹配', '登录官网仪表盘 → 复制最新订阅链接 → 覆盖导入客户端'],
            ['HTTP 404 / 域名解析失败', '机场已更换订阅分发域名，或面板路径升级', '官网通过最新线路检测入口可正常登录', '通过最新官方入口进控制台 → 重新复制新域名的订阅链接'],
            ['HTTP 200 更新成功，但仅剩提示节点', '当前周期套餐已到期，或当月/总流量已耗尽', '明确显示“已到期”或“剩余流量 0GB”', '在官网「购买订阅」续费，或等待重置日 / 手动购买流量重置'],
            ['Connection Timeout / 无法连接远程服务器', '本地开启了失效的旧代理导致无法出网，或本地网络波动', '官网后台套餐与订阅链接均完全正常', '先彻底关闭客户端系统代理与 TUN 模式，再点击更新订阅'],
            ['YAML Parse Error / 格式无效', '误将官网注册/登录网页链接当成了订阅链接导入', '无异常，纯粹是填错了 URL 类型', '在官网仪表盘点击「一键订阅 → 复制订阅地址」重新导入'],
          ],
        },
      },
      {
        heading: '四、真实使用场景：从报错到恢复的完整排查示例',
        paragraphs: [
          '场景一：用户在电脑上点击 Clash Verge Rev 的更新按钮，右下角弹出红色提示 `status code 403`。用户回想起前几天因为怀疑账号被共享，在手机浏览器登录后台点了一次“重置订阅”，却忘了更新电脑端。此时无需联系客服，直接打开浏览器登录官网，把新的订阅地址复制进电脑客户端即可秒恢复。',
          '场景二：用户出差一周回来，发现手机和小火箭都能更新订阅，也没有任何红色报错，但点开节点列表却连一个海外地区都没有，只有两条“剩余流量：0.00 GB”“套餐重置日期：每月 15 号”。这显然不是链接失效，而是前几天在后台不小心下载了大文件把本月流量用光了。此时要么等待 15 号自动重置，要么在控制台选择手动重置流量或升级更高流量档位。',
          '场景三：用户刚换了宽带或者重启了路由器，点击更新订阅提示 `Timeout`。他没有急着去重置订阅链接，而是先看了一眼客户端开关——果然“系统代理”还开着，而当前选中的节点恰好昨晚已经维护下线。关掉系统代理开关后重新点更新，1 秒钟就拉取成功了。',
        ],
      },
      {
        heading: '五、可落地的故障自查四步法',
        paragraphs: [
          '遇到任何订阅更新或节点集体失联问题，按以下顺序操作可以避免走弯路：',
        ],
        bullets: [
          '第一步（断代理试直连）：先在代理客户端中关闭「系统代理」与「TUN 模式」，确保浏览器能正常打开国内网站，随后再次点击「更新订阅」，排除“自己卡死自己”的代理死循环。',
          '第二步（读懂报错关键词）：如果依然报错，记下弹窗里的核心英文词（如 `403`、`404`、`YAML error` 或 `Timeout`）；如果没报错且更新成功，直接看节点列表顶部显示的文字。',
          '第三步（登录官网控制台核验）：使用收藏的官方入口或线路检测页登录后台，依次核对三项信息：① 套餐剩余天数与剩余流量是否大于 0；② 公告栏是否有近期“更换订阅域名”的提醒；③ 自己的账户是否触发过异常限制。',
          '第四步（先复制测试，勿盲目点重置）：在确认问题前不要轻易点击官网的“重置订阅链接”按钮，因为一旦点击重置，你名下所有其他设备（如手机、iPad、公司电脑）上的旧链接都会同步失效，需要全部重新配置。确认是旧链接彻底作废后再复制新链接逐端覆盖。',
        ],
      },
      {
        heading: '六、风险提示与常见误区',
        paragraphs: [
          '新手最常做的一个“越修越坏”的操作，就是在遇到 `Timeout` 时慌乱之下登录官网猛点“重置订阅”。由于原本的代理还没关，点完重置后，新链接依然因为代理死循环更新不下来，同时原本手机上好端端能用的旧订阅也被自己亲手废掉了，导致全设备同时失联。记住：**重置订阅只能解决“链接泄露”或“Token 损坏”问题，解决不了“网络连不上”的问题。**',
          '另一个需要注意的边界条件是“部分机场的订阅域名抗干扰能力”。有些机场虽然官网主域名还能打开，但默认下发的订阅节点域名在某些地区宽带下被局部阻断，导致直连状态下更新订阅也超时。这种情况下，可以尝试切换手机 5G 热点给电脑临时更新一次订阅，或者在官网后台查看是否提供了“备用订阅链接（国内直连加速节点）”。',
        ],
      },
      {
        heading: '七、决策建议：建立防失联的日常使用习惯',
        paragraphs: [
          '为了彻底杜绝“突然找不到官网、订阅也更新不了”的尴尬局面，建议在日常使用中做好两手准备：第一，把主力品牌（如边缘节点、极连云、光年梯等）经过核验的官方线路检测入口保存至本地记事本或密码管理器；第二，如果对网络连续性要求极高（如远程办公、外贸或高频开发），非常建议额外配置一个像边缘节点 ¥100（100GB 永久不限时）这样的独立一次性备用包导入客户端备用组。',
          '当主力订阅偶尔因为续费衔接或域名轮换出现短暂更新异常时，你只需在客户端花 3 秒钟切换到备用包，就能立刻连上外网去查收邮件、登录官网或提交工单，从容解决所有问题。',
          '同时，定期检查一下自己名下多台设备（电脑、手机、平板）的订阅更新时间，确保没有哪台闲置设备还停留在半年前的旧域名上。养成“先看提示文本、再关代理测试更新、最后核对控制台账单”的三步排查肌肉记忆，今后遇到任何订阅报错都能冷静快速定位。',
          '如果经过上述排查依然显示链接无效，切勿反复在短时间内高频点击更新按钮（部分机场后端为了防刷，对同一 IP 在一分钟内发起数十次失败订阅请求会触发临时限流保护，返回 HTTP 429）。此时耐心等待 2 分钟，通过浏览器登录官网控制台确认最新订阅地址与账单状态，往往比盲目狂点客户端更新按钮更快解决问题。',
        ],
      },
    ],
    relatedLinks: [
      { label: '问题诊断中心', href: '/diagnostics/' },
      { label: '订阅到期 vs 账号到期', href: '/articles/lt-16-subscription-vs-account-expiry/' },
    ],
    faqs: [
      {
        question: '更新订阅时提示“Connection Timeout”是链接失效了吗？',
        answer: '不一定，最常见的原因反而是你当前开着代理开关，而选中的旧节点已经连不上，导致客户端尝试通过一条死掉的通道去拉取新订阅。请先关闭客户端的「系统代理」和「TUN 模式」，再重新点击更新订阅。',
      },
      {
        question: '套餐到期续费后，原来的订阅链接还能继续用吗？需要重新复制吗？',
        answer: '绝大多数情况下，只要你没有在官网主动点击过“重置订阅链接”，续费后原有的订阅 Token 依然有效，只需在客户端里重新点击一次「更新订阅」，节点列表就会从提示信息恢复为正常节点，无需重新复制粘贴。',
      },
      {
        question: '为什么官网显示我还有 80GB 流量没到期，更新订阅却报 HTTP 403？',
        answer: 'HTTP 403 几乎可以确定是当前使用的订阅 Token 与服务器记录不一致。通常是因为之前不小心点过“重置订阅链接”，或者系统升级迁移过旧面板数据。登录官网重新复制一次最新的订阅地址覆盖导入即可解决。',
      },
      {
        question: '更新订阅时提示“TLS handshake timeout”或证书错误怎么办？',
        answer: '请先检查电脑或手机的系统日期与时间是否准确（与标准北京时间误差超过 90 秒就会导致 HTTPS 握手校验失败）；如果时间准确但仍报错，可能是当前宽带环境对订阅域名存在短暂干扰，尝试切换手机热点更新一次即可。',
      },
      {
        question: '一个账号的订阅链接可以在官网“重置”几次？重置后旧设备会立刻断网吗？',
        answer: '大多数机场不限制或允许常规频次的订阅重置。但需要注意，点击“重置订阅”后，旧 Token 会立即失效，正在使用旧订阅的设备虽然内存里缓存的节点可能还能勉强撑一小会儿，但一旦触发自动更新或节点 IP 变动就会彻底失联，因此重置后要记得同步更新自己名下的所有设备。',
      },
      {
        question: '为什么有时候同一条订阅链接，在手机上能更新成功，在电脑上却报 403 或超时？',
        answer: '如果手机能更新而电脑报超时，几乎可以确定是电脑端当前开着失效的旧代理、或者电脑本地代理端口/防火墙拦截了更新请求；如果报 403，则需检查电脑客户端里粘贴的链接是不是以前的老 Token（忘了和手机同步更新），或者检查电脑系统时间是否准确。',
      },
    ],
  },
];
