// 在这里维护网站、其他链接和文件。文件放进 files/ 后，用相对路径填写 url。
// 分类内的公开链接会自动加入网站导航。这里仅收录各产品或出版机构的官方入口。
const curatedLinks = [
  ['ai', 'ChatGPT', 'OpenAI 通用 AI 助手', 'https://chatgpt.com/'],
  ['ai', 'Claude', 'Anthropic 对话、写作与分析助手', 'https://claude.ai/'],
  ['ai', 'Gemini', 'Google AI 助手', 'https://gemini.google.com/'],
  ['ai', 'Microsoft Copilot', '微软 AI 助手', 'https://copilot.com/'],
  ['ai', 'Perplexity', '带来源引用的 AI 搜索', 'https://www.perplexity.ai/'],
  ['ai', 'Grok', 'xAI 对话助手', 'https://grok.com/'],
  ['ai', 'DeepSeek', '深度求索 AI 对话与推理', 'https://chat.deepseek.com/'],
  ['ai', '豆包', '字节跳动 AI 助手', 'https://www.doubao.com/chat/'],
  ['ai', 'Kimi', '长文档阅读与 AI 助手', 'https://www.kimi.com/'],
  ['ai', '千问', '阿里巴巴 AI 助手', 'https://www.qianwen.com/'],
  ['ai', '腾讯元宝', '腾讯 AI 助手', 'https://yuanbao.tencent.com/'],
  ['ai', '智谱清言', '智谱 AI 对话与智能体', 'https://chatglm.cn/'],
  ['ai', '文小言', '百度 AI 助手', 'https://yiyan.baidu.com/'],
  ['ai', 'Midjourney', 'AI 图像创作', 'https://www.midjourney.com/'],
  ['ai', 'Adobe Firefly', 'Adobe 图像、视频与音频创作', 'https://firefly.adobe.com/'],
  ['ai', 'Runway', 'AI 视频与创意制作', 'https://runway.com/'],
  ['ai', 'Suno', 'AI 音乐创作', 'https://suno.com/'],
  ['ai', '即梦 AI', '字节跳动图像与视频创作', 'https://jimeng.jianying.com/'],
  ['ai', '海螺 AI', 'MiniMax 视频创作', 'https://hailuoai.video/'],
  ['ai', 'Cursor', 'AI 编程编辑器', 'https://cursor.com/'],
  ['ai', 'GitHub Copilot', 'GitHub AI 编程助手', 'https://github.com/features/copilot'],
  ['ai', 'Hugging Face', '模型、数据集与 AI 社区', 'https://huggingface.co/'],
  ['ai', 'NotebookLM', 'Google 资料研读与笔记助手', 'https://notebook.google.com/'],
  ['ai', 'ElevenLabs', 'AI 语音与音频创作', 'https://elevenlabs.io/'],
  ['research', '中国知网 CNKI', '中文期刊、学位论文与学术文献', 'https://www.cnki.net/'],
  ['research', '万方数据', '中文学术文献与知识服务', 'https://www.wanfangdata.com.cn/'],
  ['research', '维普网', '中文期刊与论文检索', 'https://www.cqvip.com/'],
  ['research', 'Google Scholar', '跨学科学术文献检索', 'https://scholar.google.com/'],
  ['research', 'PubMed', '医学与生命科学文献检索', 'https://pubmed.ncbi.nlm.nih.gov/'],
  ['research', 'arXiv', '开放获取预印本平台', 'https://arxiv.org/'],
  ['research', 'Semantic Scholar', 'AI 辅助学术论文检索', 'https://www.semanticscholar.org/'],
  ['research', 'Crossref', '学术 DOI 与文献元数据查询', 'https://www.crossref.org/'],
  ['research', 'Web of Science', '引文索引与科研分析', 'https://www.webofscience.com/'],
  ['research', 'Scopus', '学术文献摘要与引文数据库', 'https://www.scopus.com/'],
  ['research', 'Nature', '综合性科学期刊', 'https://www.nature.com/'],
  ['research', 'Science', 'AAAS 综合性科学期刊', 'https://www.science.org/'],
  ['research', 'Cell', '生命科学期刊', 'https://www.cell.com/'],
  ['research', 'The Lancet', '医学期刊', 'https://www.thelancet.com/'],
  ['research', 'NEJM', '新英格兰医学杂志', 'https://www.nejm.org/'],
  ['research', 'PNAS', '美国国家科学院院刊', 'https://www.pnas.org/'],
  ['research', 'IEEE Xplore', '工程与计算机文献平台', 'https://ieeexplore.ieee.org/'],
  ['research', 'ACM Digital Library', '计算机科学文献平台', 'https://dl.acm.org/'],
  ['research', 'SpringerLink', '期刊、图书与学术文章', 'https://link.springer.com/'],
  ['press-cn', '人民日报', '人民日报电子版', 'https://paper.people.com.cn/rmrb/paperindex.htm'],
  ['press-cn', '光明日报', '光明日报电子版', 'https://epaper.gmw.cn/gmrb/'],
  ['press-cn', '新民晚报', '新民晚报数字报', 'https://paper.xinmin.cn/'],
  ['press-cn', '经济日报', '经济日报社新闻与财经报道', 'https://www.ce.cn/'],
  ['press-cn', '中国青年报', '中国青年报电子版', 'https://zqb.cyol.com/'],
  ['press-cn', '中国日报', '中国日报英文新闻', 'https://www.chinadaily.com.cn/'],
  ['press-cn', '环球时报', '环球时报英文新闻', 'https://www.globaltimes.cn/'],
  ['press-cn', '北京日报', '京报网与北京日报电子报', 'https://www.bjd.com.cn/'],
  ['press-cn', '南方日报', '南方日报电子报', 'https://epaper.southcn.com/nfdaily/'],
  ['press-cn', '新华日报', '新华日报电子报', 'https://xh.xhby.net/'],
  ['press-cn', '澎湃新闻', '国内时事与深度报道', 'https://www.thepaper.cn/'],
  ['press-global', 'The Wall Street Journal', '华尔街日报 · 商业与财经新闻', 'https://www.wsj.com/'],
  ['press-global', 'The New York Times', '纽约时报 · 国际新闻与评论', 'https://www.nytimes.com/'],
  ['press-global', 'The Guardian', '卫报 · 英国与国际新闻', 'https://www.theguardian.com/international'],
  ['press-global', 'The Washington Post', '华盛顿邮报 · 美国与国际新闻', 'https://www.washingtonpost.com/'],
  ['press-global', 'Financial Times', '金融时报 · 全球财经新闻', 'https://www.ft.com/'],
  ['press-global', 'Reuters', '路透社 · 国际通讯社', 'https://www.reuters.com/'],
  ['press-global', 'Associated Press', '美联社 · 国际通讯社', 'https://apnews.com/'],
  ['press-global', 'BBC News', '英国广播公司国际新闻', 'https://www.bbc.com/news'],
  ['press-global', 'Bloomberg', '彭博社 · 商业与金融新闻', 'https://www.bloomberg.com/'],
  ['press-global', 'The Economist', '经济学人 · 国际时事与分析', 'https://www.economist.com/'],
  ['press-global', 'Nikkei Asia', '日经亚洲 · 亚洲经济与商业新闻', 'https://asia.nikkei.com/'],
  ['press-global', 'Le Monde', '世界报 · 法国与国际新闻', 'https://www.lemonde.fr/']
].map(([categoryId, title, detail, url]) => ({ categoryId, title, detail, url }));
window.siteContent = {
  projects: [
    {
      slug: "knowledge-base",
      name: "知栈",
      english: "HTML Knowledge Base",
      category: "学习 · 知识库",
      icon: "book",
      description: "把课程笔记整理成适合系统阅读与互动学习的知识库，涵盖章节导航、搜索和可视化内容。",
      features: ["课程导航", "互动学习", "阅读设置"],
      url: "https://andrewyuzhenyu.github.io/My_HTML_Knowledge_Base/",
      alternate: "https://ayknowledge.netlify.app/",
      source: "https://github.com/AndrewYuZhenYu/My_HTML_Knowledge_Base",
      readme: "https://github.com/AndrewYuZhenYu/My_HTML_Knowledge_Base/blob/main/README.md",
      detail: {
        lead: "把分散的课程笔记变成能检索、能探索、适合连续阅读的知识空间。",
        overview: "知栈以 Markdown 笔记作为内容来源，把大学物理、离散数学、数据结构、面向对象 C++ 与社会科学等课程整理为独立的网页。它保留原有知识结构，同时用导航、图解和交互帮助读者从一节内容走向整个专题。",
        audience: "适合希望按课程系统复习，也希望通过图形和交互理解抽象概念的读者。",
        highlights: [
          { title: "按课程探索", text: "从课程总览进入章节，使用分级导航、站内搜索和页内目录快速定位内容。" },
          { title: "图解与互动", text: "双侧思维导图可跳转正文；物理曲线、算法步骤和逻辑真值表提供可操作的理解方式。" },
          { title: "专注阅读", text: "支持公式、代码块、Callout，并可调整字号、行距、阅读宽度和主题。" }
        ],
        steps: ["打开网站并选择一门课程。", "进入章节，在目录或思维导图中选择知识点。", "阅读正文，尝试章节中的图解和交互组件。"],
        note: "阅读现有内容无需安装依赖；站点页面由仓库中的 Markdown 内容构建。"
      }
    },
    {
      slug: "lexicon-studio",
      name: "寰宇文通",
      english: "Lexicon Studio",
      category: "语言 · 学习工具",
      icon: "languages",
      description: "一个用于词表管理、词义理解和复习的英语学习工作台，支持导入词汇与 AI 辅助解析。",
      features: ["词表管理", "词义解析", "复习"],
      url: "https://andrewyuzhenyu.github.io/Lexicon_Studio/",
      alternate: "https://lexiconstudio.netlify.app/",
      source: "https://github.com/AndrewYuZhenYu/Lexicon_Studio",
      readme: "https://github.com/AndrewYuZhenYu/Lexicon_Studio/blob/main/README.md",
      detail: {
        lead: "把自己的词表、查词和复习放到同一个浏览器工作台。",
        overview: "寰宇文通将左侧词表和右侧词义深读联动起来：导入或整理词汇后，点击词条即可查询，并把生词、收藏与复习进度保留下来。未登录时也能使用本地词表；登录后可在设备间同步处理后的数据。",
        audience: "适合有个人词表、希望在阅读和复习之间快速切换的英语学习者。",
        highlights: [
          { title: "导入与整理", text: "支持 XLSX、CSV、TXT 词表，提供搜索、筛选、标记、收藏、排序及专属生词表。" },
          { title: "词义深读", text: "点击左侧词条联动右侧查询；可查看解析、历史、收藏与复习进度。" },
          { title: "本地与同步", text: "词表优先存于浏览器；登录后可通过 Firebase 同步，也可导出 CSV、XLSX 或 JSON 备份。" }
        ],
        steps: ["打开网站，先点击“查看示例”或导入自己的词表。", "点击词条，在右侧查看查询内容。", "需要生成新解析时，配置自己的 DeepSeek API Key；需要跨设备同步时，再登录账号。"],
        note: "原始导入文件在浏览器处理。新的 AI 解析需要个人 API Key 和可用的网络连接。"
      }
    },
    {
      slug: "asset-ledger",
      name: "资产簿",
      english: "Personal Asset Ledger",
      category: "个人 · 管理",
      icon: "wallet",
      description: "记录和管理个人资产的私人系统，提供分类、估值统计以及数据备份。资产内容需登录后访问。",
      features: ["资产登记", "分类统计", "云端同步"],
      url: "https://andrewyuzhenyu.github.io/PersonalAssetLedger/",
      source: "https://github.com/AndrewYuZhenYu/PersonalAssetLedger",
      detail: {
        lead: "为个人资产建立清晰、可追溯的登记与统计入口。",
        overview: "资产簿用于记录实物、现金及金融资产等个人项目，并按分类与状态查看当前在持资产的估值。它是私人使用的网站：访问资产数据需要通过指定账号登录，记录由 Firebase 云端保存。",
        audience: "适合需要长期维护个人资产清单、估值和状态变化的使用场景。",
        highlights: [
          { title: "资产总览", text: "查看当前在持资产总估值、条目数量、分类构成和最近更新。" },
          { title: "登记与管理", text: "录入名称、分类、数量、单件估值、持有状态与备注；支持搜索、筛选和排序。" },
          { title: "备份与迁移", text: "支持 JSON 备份导入与导出、CSV 导出，并保留非在持资产的历史记录。" }
        ],
        steps: ["打开网站，使用已有授权账号登录。", "从总览查看资产构成，或进入资产录入与管理。", "定期导出备份，保留可迁移的数据副本。"],
        note: "这是私人系统。没有授权账号的访客只能看到登录页，无法浏览资产数据。"
      }
    },
    {
      slug: "personal-digital-library",
      name: "藏书室",
      english: "Personal Digital Library",
      category: "个人 · 图书管理",
      icon: "library",
      description: "整理个人电子书馆藏、版本、文件与存储位置，支持本地扫描、检索统计和备份。",
      features: ["馆藏管理", "文件扫描", "数据备份"],
      url: "https://andrewyuzhenyu.github.io/PersonalDigitalLibrary/",
      source: "https://github.com/AndrewYuZhenYu/PersonalDigitalLibrary",
      readme: "https://github.com/AndrewYuZhenYu/PersonalDigitalLibrary/blob/main/README.md",
      detail: {
        lead: "把分散的电子书、版本和存储位置整理成可检索的个人馆藏。",
        overview: "藏书室以书籍为中心，分别管理出版版本、文件和存储位置。可以扫描本地目录、核对文件指纹，搜索馆藏并查看分类、格式和容量统计；还支持阅读进度、书单及数据备份。馆藏首先保存在当前浏览器，可选择登录后同步元数据。",
        audience: "适合需要整理多设备电子书、追踪重复文件和长期维护个人书目的人。",
        highlights: [
          { title: "整理馆藏", text: "登记书籍、版本、文件和存储位置，通过分类、标签、搜索与筛选快速找到内容。" },
          { title: "扫描与核对", text: "扫描本地文件或目录，计算文件指纹，识别重复文件并辅助核对 PDF、EPUB 元数据。" },
          { title: "统计与备份", text: "查看馆藏和容量统计，导出 JSON 或含封面的 ZIP 备份；可选用 Firebase 同步元数据。" }
        ],
        steps: ["打开网站，先添加书籍或扫描本地电子书目录。", "核对识别结果，整理分类、版本、文件和存储位置。", "在设置中心定期导出备份；需要跨设备管理时，可登录并启用同步。"],
        note: "馆藏默认保存在当前浏览器。原始电子书文件不会上传；即使启用同步，也只同步元数据和封面缩略图。"
      }
    },
    {
      slug: "pdfline",
      name: "PDFLine",
      english: "PDF Line Tool",
      category: "效率 · PDF 工具",
      icon: "file",
      description: "在现有 PDF 页面上绘制精确的等距横线与简易边框，并在浏览器里预览和导出。",
      features: ["精密排线", "多页设置", "本地处理"],
      url: "https://andrewyuzhenyu.github.io/PDFline/",
      alternate: "https://pdfline.netlify.app/",
      source: "https://github.com/AndrewYuZhenYu/PDFline",
      readme: "https://github.com/AndrewYuZhenYu/PDFline/blob/main/README.md",
      detail: {
        lead: "在现有 PDF 上精确添加等距横线与简易表格边框。",
        overview: "PDFLine 面向答题区、实验记录和笔记纸等场景。导入 PDF 后，可以按毫米设置画线范围与行距，为不同页面创建独立方案，在连续预览中检查效果，最后导出新 PDF。",
        audience: "适合需要在已有 PDF 页面上补充书写区域，同时尽量保留原内容和排版的使用者。",
        highlights: [
          { title: "精确排线", text: "分别设置左右边距、起点、终点、行距、线宽和颜色，还可绘制竖边框与底线。" },
          { title: "多页方案", text: "不同页码可以使用不同参数；方案支持复制、暂停、调整优先级与统一导出。" },
          { title: "本地处理", text: "PDF 在浏览器中读取与处理，预览后下载新文件，不覆盖原始 PDF。" }
        ],
        steps: ["打开网站，选择或拖入一份 PDF。", "调整画线范围、样式和适用页码，检查右侧实时预览。", "点击导出，下载添加了矢量线条的新 PDF。"],
        note: "工具不会自动避让原有文字；首次加载 PDF 组件需要网络连接。"
      }
    }
  ],
  upcomingProjects: [
    { name: "Android 课程表应用", description: "项目资料与公开入口待补充。", category: "学习工具" },
    { name: "PDF Auto Bookmark", description: "项目资料与公开入口待补充。", category: "文档工具" },
    { name: "IELTS Vocabulary", description: "项目资料与公开入口待补充。", category: "语言学习" }
  ],
  links: [
    { title: "GitHub 主页", detail: "查看所有公开仓库", url: "https://github.com/AndrewYuZhenYu", categoryId: "development", iconUrl: "https://github.githubassets.com/favicons/favicon.svg" },
    { title: "Tbox 导航", detail: "发现实用网站、工具与资源", url: "https://tboxn.com/", categoryId: "tools", iconUrl: "https://tboxn.com/favicon.ico" },
    { title: "英语真题在线", detail: "按试卷排版练习考研英语与四六级真题", url: "https://zhenti.burningvocabulary.cn/", categoryId: "learning", iconUrl: "https://zhenti.burningvocabulary.cn/favicon.ico" },
    { title: "408 真题系统", detail: "计算机考研 408 真题练习与进度追踪", url: "https://www.408os.cn/guide/", categoryId: "learning", iconUrl: "https://www.408os.cn/favicon.ico" },
    ...curatedLinks
  ],
  files: [
    { title: "个人网站导航", detail: "Markdown · 网站与项目介绍", url: "files/个人网站导航.md" }
  ]
};
