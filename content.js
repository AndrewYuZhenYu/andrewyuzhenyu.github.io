// 在这里维护网站、其他链接和文件。文件放进 files/ 后，用相对路径填写 url。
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
    { title: "GitHub 主页", detail: "查看所有公开仓库", url: "https://github.com/AndrewYuZhenYu" }
  ],
  files: [
    { title: "个人网站导航", detail: "Markdown · 网站与项目介绍", url: "files/个人网站导航.md" }
  ]
};
