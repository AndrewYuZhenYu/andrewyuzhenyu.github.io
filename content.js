// 在这里维护网站、其他链接和文件。文件放进 files/ 后，用相对路径填写 url。
window.siteContent = {
  projects: [
    {
      name: "知栈",
      english: "HTML Knowledge Base",
      category: "学习 · 知识库",
      symbol: "知",
      description: "把课程笔记整理成适合系统阅读与互动学习的知识库，涵盖章节导航、搜索和可视化内容。",
      features: ["课程导航", "互动学习", "阅读设置"],
      url: "https://andrewyuzhenyu.github.io/My_HTML_Knowledge_Base/",
      alternate: "https://ayknowledge.netlify.app/",
      source: "https://github.com/AndrewYuZhenYu/My_HTML_Knowledge_Base"
    },
    {
      name: "寰宇文通",
      english: "Lexicon Studio",
      category: "语言 · 学习工具",
      symbol: "文",
      description: "一个用于词表管理、词义理解和复习的英语学习工作台，支持导入词汇与 AI 辅助解析。",
      features: ["词表管理", "词义解析", "复习"],
      url: "https://andrewyuzhenyu.github.io/Lexicon_Studio/",
      alternate: "https://lexiconstudio.netlify.app/",
      source: "https://github.com/AndrewYuZhenYu/Lexicon_Studio"
    },
    {
      name: "资产簿",
      english: "Personal Asset Ledger",
      category: "个人 · 管理",
      symbol: "簿",
      description: "记录和管理个人资产的私人系统，提供分类、估值统计以及数据备份。资产内容需登录后访问。",
      features: ["资产登记", "分类统计", "云端同步"],
      url: "https://andrewyuzhenyu.github.io/PersonalAssetLedger/",
      source: "https://github.com/AndrewYuZhenYu/PersonalAssetLedger"
    },
    {
      name: "PDFLine",
      english: "PDF Line Tool",
      category: "效率 · PDF 工具",
      symbol: "线",
      description: "在现有 PDF 页面上绘制精确的等距横线与简易边框，并在浏览器里预览和导出。",
      features: ["精密排线", "多页设置", "本地处理"],
      url: "https://andrewyuzhenyu.github.io/PDFline/",
      alternate: "https://pdfline.netlify.app/",
      source: "https://github.com/AndrewYuZhenYu/PDFline"
    }
  ],
  links: [
    { title: "GitHub 主页", detail: "查看所有公开仓库", url: "https://github.com/AndrewYuZhenYu" }
  ],
  files: [
    { title: "个人网站导航", detail: "Markdown · 网站与项目介绍", url: "files/个人网站导航.md" }
  ]
};
