// 主落地页 / 各页共享的单一数据源（改文案只改这里）
export const hero = {
  eyebrow: '山邑咨询 · AI 素养站',
  h1: 'AI 时代，人怎么想、怎么看、怎么用',
  sub: '一座给家庭与从业者的 AI 素养站 —— 思维重构 · AI名人传 · 技术服务',
  ctas: [
    { text: '立即购买《思维重构》¥99', href: '#price' },
    { text: '免费试读 3 章', href: '/books/pro/' }
  ],
  points: ['思维重构：重建被算法夺走的深度工作力', 'AI名人传：从图灵到今天，32+ 位 AI 名人', '技术服务：AI 在财务 / 人力 / 生产 / 自媒体 / 图像的真实落地'],
  image: '/redesign/hero.webp',
  stats: [
    { value: '5 个版本', label: '从启蒙到研究' },
    { value: '14 章', label: 'ProA 全文免费读' },
    { value: '32+ 位', label: 'AI 名人故事' },
    { value: '2–12 小时', label: '付款后邮件发货' }
  ]
}

export const anchors = [
  { id: 'think', text: '思维重构' },
  { id: 'heroes', text: 'AI名人传' },
  { id: 'tech', text: '技术服务' },
  { id: 'price', text: '价格与购买' },
  { id: 'faq', text: '常见问题' }
]

export const thinkPain = {
  kicker: '思维重构',
  h2: '你在担心的，其实是这四件事',
  sub: 'AI 越强，越廉价的是标准答案；越值钱的是判断和深度。',
  items: [
    { img: '/redesign/anx-replace.webp', title: '我会被 AI 替代吗？', text: '重复性工作正在被自动化，写得更快、做得更标准，都不再是护城河。' },
    { img: '/redesign/anx-algo.webp', title: '我的注意力被谁拿走了？', text: '信息流、推荐、短视频，一直在替我决定看什么、想什么。' },
    { img: '/redesign/anx-forget.webp', title: '我记不住，也学不会', text: '收藏了一堆、读过就忘，知识没有变成能力。' },
    { img: '/redesign/anx-busy.webp', title: '我每天很忙，却没有长进', text: '忙的是节奏，缺的是深度 —— 一天下来只剩疲惫。' }
  ],
  turn: '我们怕的不是新工具，而是大脑从「处理器」退化成「显示器」。'
}

export const pillars = [
  { key: '舍', name: '舍弃', text: '先想清楚不要什么，主动丢掉信息' },
  { key: '主', name: '主权', text: '我的注意力，我说了算' },
  { key: '溯', name: '溯源', text: '任何结论，回到第一手来源' },
  { key: '潜', name: '深潜', text: '一件事做到底，不来回换台' },
  { key: '化', name: '内化', text: '把读到的，变成自己的话' },
  { key: '推', name: '推演', text: '多想一步，一直想到后果' },
  { key: '判', name: '判别', text: '分清真问题与假问题' }
]

export const thinkMethod = {
  kicker: '解法',
  h2: '七根支柱：把「怎么想」拆成可以练的动作',
  sub: '《思维重构》给出 7 大思维支柱 + 认知免疫自助手冊。每一条都配一个办公室寓言、一个今天就能做的练习。',
  image: '/redesign/pillars.webp',
  values: [
    { icon: '⚖️', title: '判断力', text: '别人给结论时，你能给出判断' },
    { icon: '❓', title: '提问力', text: '一个好问题，比十个答案值钱' },
    { icon: '🌱', title: '内化力', text: '学一次，能用十年' }
  ],
  cta: { text: '看《思维重构》详情', href: '/books/pro-b/' }
}

export const fit = {
  yes: ['信息过载的成年人', '每天用 AI 干活的人', '家长与老师', '想重建深度工作力的人'],
  no: ['只想找 Prompt 模板合集的人', '希望一夜速成的人']
}

export const price = {
  kicker: '价格与购买',
  h2: '《思维重构》',
  name: '思维重构 · AI 时代深度思考手册',
  amount: '99',
  note: '电子书 PDF · 付款后 2–12 小时邮箱发货',
  promo: '法定节假日期间全部作品半价（详见购买页）',
  rights: ['完整 PDF 电子书', '版本更新通知', '读者答疑群', '后续版本折扣'],
  pays: [
    { title: '线上付款 · 自动发货', text: '打开飞书表单登记邮箱并付款，系统自动发货', href: 'https://ocncn9p6wld7.feishu.cn/share/base/form/shrcnm5dcsafOwcdG7DDtKGojMb', cta: '打开购买表单' },
    { title: '微信一对一', text: '扫码添加微信 StarSeaGo，确认版本后付款', href: '/contact.jpg', cta: '查看微信二维码' }
  ],
  qr: '/contact.jpg',
  trust: ['正版保障', '7 天无理由', '邮件发货 2–12 小时'],
  detailLink: { text: '发货说明与全部版本价格 →', href: '/purchase/' },
  quote: '「如果你想了解深度学习，就去读 Hinton 的故事。如果你想要理解 AI 的未来，就去理解那些创造它的人。」'
}

export const timeline = [
  { year: '1936', title: '图灵机', text: '图灵提出后来被称为「图灵机」的模型' },
  { year: '1956', title: '达特茅斯会议', text: '「人工智能」这个词正式诞生' },
  { year: '2012', title: 'AlexNet', text: '深度学习在 ImageNet 上大胜，AI 进入新周期' },
  { year: '2017', title: 'Transformer', text: '《Attention Is All You Need》奠定大模型架构' },
  { year: '2022', title: 'ChatGPT', text: '生成式 AI 走进大众' },
  { year: '今天', title: '智能体 · 具身智能', text: 'AI 开始动手做事' }
]

export const figures = [
  { img: '/redesign/fig-turing.webp', name: '艾伦·图灵', text: '图灵机与图灵测试，计算机与 AI 的思想起点' },
  { img: '/redesign/fig-hinton.webp', name: '杰弗里·辛顿', text: '反向传播与深度学习，2024 年诺贝尔物理学奖' },
  { img: '/redesign/fig-lifeifei.webp', name: '李飞飞', text: 'ImageNet 让机器学会看图，「AI 教母」' },
  { img: '/redesign/fig-huang.webp', name: '黄仁勋', text: 'GPU 成为 AI 时代的发动机' },
  { img: '/redesign/fig-lecun.webp', name: '杨立昆', text: '卷积神经网络，让机器认识手写数字' },
  { img: '/redesign/fig-hassabis.webp', name: '戴米斯·哈萨比斯', text: 'AlphaGo、AlphaFold，2024 年诺贝尔化学奖' },
  { img: '/redesign/fig-altman.webp', name: '山姆·奥特曼', text: 'OpenAI CEO，把大模型带到每个人面前' },
  { img: '/redesign/fig-ng.webp', name: '吴恩达', text: '机器学习课程与深度学习普及者' },
  { img: '/redesign/fig-kaiming.webp', name: '何恺明', text: 'ResNet，让神经网络可以很深' },
  { img: '/redesign/fig-wangxingxing.webp', name: '王兴兴', text: '宇树科技，让人形机器人走进现实' }
]

export const versions = [
  { name: 'Pro', price: '¥59', style: '客观叙述 + 知识点科普', who: 'AI 启蒙 · 普通读者', content: '20 位+ 名人完整故事 + 引子 + 结语 + 科普知识 + 互动' },
  { name: 'ProA', price: '免费', style: '艾萨克森文艺叙事风', who: '喜欢故事性阅读 · 亲子陪读', content: '20+ 位名人深度叙事 + 人物内心（14 章全文开放）' },
  { name: 'ProB', price: '¥99', style: '思维重构 · 深度思考手册', who: '信息过载的 AI 使用者', content: '7 大思维支柱 + 认知免疫自助手冊' },
  { name: 'Max', price: '¥159', style: 'Pro 版 + 技术深化', who: 'AI 爱好者', content: '32 位+ 名人总榜 + 技术演进 + 5 章深度技术扩展' },
  { name: 'Mega', price: '¥299', style: 'Max 版 + 论文精读', who: 'AI 从业者 · 研究者', content: '6 章论文解析 + AI 场景解读 + AI 应用实战' }
]

export const recommend = '推荐路径：新读者先读 Pro 版试读（免费）→ 想更系统选 Max → 想读论文与实战选 Mega'

export const scenes = [
  { img: '/redesign/scene-finance.webp', title: '财务', text: '银行流水 → 会计凭证自动生成；对账、税额校验、跨表核对' },
  { img: '/redesign/scene-hr.webp', title: '人力', text: '简历初筛、培训材料、面试题与评价提纲' },
  { img: '/redesign/scene-prod.webp', title: '生产', text: '质检识别、排产与工单、图文作业指导书' },
  { img: '/redesign/scene-media.webp', title: '自媒体', text: '选题、口播稿、配音、日更成片流水线' },
  { img: '/redesign/scene-image.webp', title: '图像生成', text: '产品图、海报、概念图、无背景素材' }
]

export const services = [
  { icon: '🧩', title: 'AI 产品', text: 'AI 名人传相关周边产品开发、联合创作' },
  { icon: '🛠️', title: 'AI 应用落地', text: 'AI 应用场景咨询、知识库搭建、MCP 工作流、智能化方案' },
  { icon: '🎓', title: 'AI 培训', text: 'AI 智能体应用培训、内容授权合作' },
  { icon: '🎤', title: 'AI 论坛', text: '邀请实战派大咖，举办线上、线下交流' }
]

export const faq = [
  { q: '《思维重构》是什么？和《AI名人传》是什么关系？', a: '《思维重构》是《AI名人传》系列的 ProB 版：它从 AI 名人的思考方式里提炼出 7 大思维支柱，讲的是在 AI 时代怎么想、怎么学、怎么判断。' },
  { q: '买了怎么发货？多久能收到？', a: '付款后 2–12 小时内，把 PDF 电子书发送到你登记的邮箱。线上走飞书表单自动发货，也可以加微信 StarSeaGo 一对一购买。' },
  { q: '是电子版还是纸质书？', a: '目前全部为 PDF 电子书，手机、电脑、平板都能读。' },
  { q: '有优惠吗？', a: '2026 年 1 月–12 月的中国法定节假日期间，全部作品半价，详见购买页。' },
  { q: '完全不懂 AI 也能读吗？', a: '可以。《AI名人传》Pro 版是零基础启蒙；《思维重构》讲的是通用的思考方法，不要求技术背景。' },
  { q: '能开发票、团购或合作吗？', a: '可以。发邮件到 3472770851@qq.com，或到「技术服务」页留言，我们一对一沟通。' }
]


export const showcase = [
  {
    no: '01',
    title: 'Hermes Agent · 会计凭证自动录入',
    desc: '演示账套：金蝶精斗云网络账套。Hermes Agent 用 CDP 工具像人一样操作网页，自动录入会计凭证 —— 提高财务录入的效率与数字准确性。',
    media: { kind: 'video', src: '/showcase/accounting.mp4', poster: '/showcase/accounting-poster.jpg' }
  },
  {
    no: '02',
    title: 'Hermes Agent · PPT 自动制作',
    desc: '《2027 年 AI 发展的 10 个观点》：自动生成 PPT 与讲解视频；PPT 里的插图由本地部署的 ComfyUI 生成（Qwen 量化模型），本地出图、减少 token 消耗。',
    media: { kind: 'file', src: '/showcase/ai-10-views.pptx', name: 'AI通用技术的10个观点.pptx', note: 'PPT · 约 12 MB · 点击下载' }
  },
  {
    no: '03',
    title: 'Hermes Agent · 猎聘自动求职',
    desc: '自动搜索岗位 → 自动投递 → 自动打招呼与简历发送，形成自动化搜索与投递闭环并生成报告；比手工搜到的岗位更多、岗位信息更准、投递情况自动汇报。',
    media: { kind: 'chips', chips: ['自动搜索', '自动投递', '自动打招呼', '简历发送', '投递报告'] }
  },
  {
    no: '04',
    title: 'Hermes Agent · 多智能体协作建站',
    desc: '本网站全部由 Hermes 自己制作 —— 本人非计算机专业，不懂网站制作与发布。从网站搭建、网页设计、域名注册、GitHub 托管到发布上线，全部由 AI 完成。',
    media: { kind: 'site', src: '/logo.png', href: 'https://star-sea-go.cn', label: 'star-sea-go.cn', note: '本网站（网页图标 / 动画人图）' }
  }
]
