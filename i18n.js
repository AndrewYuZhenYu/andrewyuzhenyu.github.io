/* Public interface translation. User-created titles and descriptions remain as written. */
(function () {
  const pairs = [
    ['首页','Home'],['关于我','About'],['应用中心','Apps'],['项目中心','Projects'],['网站导航','Navigator'],['知识中心','Knowledge'],['思想与文章','Writing'],
    ['主导航','Main navigation'],['移动导航','Mobile navigation'],['打开导航','Open navigation'],['关闭导航','Close navigation'],['跳到正文','Skip to content'],['语言 / Language','Language'],
    ['AndrewYU 首页','AndrewYU home'],['搜索','Search'],['切换主题','Change theme'],['全局搜索','Global search'],['关闭搜索','Close search'],
    ['探索技术，理解世界。','Explore technology. Understand the world.'],['用好奇心持续建设。','Keep building with curiosity.'],['探索','Explore'],['关于','About'],['链接','Links'],
    ['主题：跟随系统；点击切换','Theme: system; click to change'],['主题：浅色；点击切换','Theme: light; click to change'],['主题：深色；点击切换','Theme: dark; click to change'],
    ['搜索 (⌘/Ctrl K)','Search (⌘/Ctrl K)'],['搜索项目、应用、网站或页面','Search projects, apps, sites or pages'],['按 Esc 关闭 · 仅搜索公开内容与此浏览器保存的条目','Press Esc to close · Searches public content and items saved in this browser'],
    ['输入关键词，快速找到项目、应用和页面。','Type to find projects, apps and pages.'],['没有找到匹配的内容。','No matching results.'],['项目介绍','Project details'],['应用 · 本机条目','App · saved here'],['网站 · 本机条目','Site · saved here'],['网站页面','Site page'],
    ['AndrewYU · 个人数字门户','AndrewYU · Personal Digital Hub'],['你好，我是','Hi, I’m'],['热衷于技术探索、独立开发与跨学科学习。这里是我的作品、知识和常用数字资源的统一入口。','I explore technology, build independent projects and learn across disciplines. This is one place for my work, knowledge and useful digital resources.'],
    ['了解我','About me'],['探索项目','Explore projects'],['MY APPLICATIONS / 我的应用','MY APPLICATIONS'],['常用入口，触手可及。','My apps, one click away.'],['打开应用中心','Open app center'],['暂无首页应用。可在应用中心添加或设置“显示在首页”。','No home apps yet. Add one or enable “Show on home” in the app center.'],
    ['SELECTED WORK / 精选项目','SELECTED WORK'],['正在使用的作品。','Projects in use.'],['查看全部项目','View all projects'],['EXPLORE / 更多探索','EXPLORE MORE'],['从这里继续。','Keep exploring.'],
    ['从已上线的知栈出发，按学科进入知识体系。','Start with the live knowledge base and explore subjects systematically.'],['把常用网站与自研应用集中管理在一个入口。','Keep favorite websites and my apps in one place.'],['为未来的技术笔记、研究观察和个人思考预留空间。','A space for future notes on technology, research and ideas.'],
    ['LONG TERM / 长期方向','LONG TERM'],['在技术与现实问题之间，','Between technology and real problems,'],['持续建立连接。','keep making connections.'],['打开应用','Open app'],['已上线','Live'],['查看项目','View project'],['访问网站','Visit website'],
    ['关于我 · AndrewYU','About · AndrewYU'],['ABOUT ME / 关于我','ABOUT ME'],['用持续学习，建立自己的坐标。','Finding direction through lifelong learning.'],['关注技术，也关注技术与经济、社会及真实生活的联系。','I care about technology and its connections to the economy, society and everyday life.'],
    ['AndrewYU 的城市夜景与钟楼插画头像','AndrewYU avatar illustration of a nighttime skyline and clock tower'],['北京交通大学 · 计算机相关专业','Beijing Jiaotong University · Computer-related major'],['本页目录','On this page'],['个人介绍','Profile'],['关注方向','Focus'],['开发实践','Practice'],['成长脉络','Journey'],['联系入口','Contact'],
    ['PROFILE / 个人介绍','PROFILE'],['从专业学习走向跨学科探索','From computer science to interdisciplinary exploration'],
    ['目前就读于北京交通大学计算机相关专业，是一名热衷于技术探索、独立思考与跨学科学习的本科生。主要关注计算机科学、软件工程、人工智能及金融科技等领域，同时对经济学、金融学、管理学、政治学与哲学等人文社会科学保持浓厚兴趣，致力于建立多元化、系统化的个人知识体系。','I am an undergraduate in a computer-related program at Beijing Jiaotong University. I enjoy exploring technology, thinking independently and learning across disciplines. My main interests are computer science, software engineering, AI and financial technology. I also study economics, finance, management, politics and philosophy to build a broad, structured knowledge base.'],
    ['我希望在理论与实践之间持续往返：从阅读与梳理概念出发，尝试将所学实现为清晰、可用的网页和工具。','I move between theory and practice: I read and organize ideas, then turn what I learn into clear, useful websites and tools.'],
    ['FOCUS / 关注方向','FOCUS'],['技术与金融的交叉地带','Where technology meets finance'],
    ['未来希望深入探索计算机科学与金融领域的交叉融合，尤其关注金融计算、金融科技、人工智能在金融市场中的应用，以及数字技术对全球金融体系的影响。','I hope to explore the intersection of computer science and finance, especially financial computing, financial technology, AI in financial markets, and the effect of digital technology on the global financial system.'],
    ['计算机科学','Computer Science'],['软件工程','Software Engineering'],['人工智能','Artificial Intelligence'],['金融计算','Financial Computing'],['PRACTICE / 开发实践','PRACTICE'],['把想法变为能用的产品','Turning ideas into useful products'],
    ['在技术学习方面，注重理论与实践相结合，积极开展独立软件开发、网站建设、开源项目及工具的设计与实现，希望通过计算机技术解决现实问题，并创造具有实际应用价值的产品。','I combine technical study with hands-on work through independent software development, websites, open-source projects and tools. I aim to solve real problems and create practical products.'],
    ['查看已上线项目','View live projects'],['查看已上线应用','View live apps'],['JOURNEY / 成长脉络','JOURNEY'],['持续积累','Keep learning'],['现在 · 本科阶段','Now · Undergraduate study'],['在北京交通大学学习计算机相关专业，持续建设个人知识体系与独立项目。','Studying a computer-related major at Beijing Jiaotong University while building my knowledge base and independent projects.'],
    ['长期方向','Long-term direction'],['坚持长期主义与终身学习，重视能力积累、知识迁移和国际化视野。','Committed to lifelong learning, transferable skills and an international perspective.'],['CONNECT / 联系入口','CONNECT'],['欢迎交流','Let’s connect'],['欢迎通过以下邮箱联系，也可以在 GitHub 查看公开项目和代码。','Reach me by email, or browse my public projects and code on GitHub.'],['访问 GitHub','Visit GitHub'],
    ['项目中心 · AndrewYU','Projects · AndrewYU'],['PROJECTS / 项目中心','PROJECTS'],['作品，是想法的具体形状。','Projects make ideas tangible.'],['这里整理已上线的项目与后续准备完善的条目。点击项目可阅读用途、功能和体验方式。','Browse live projects and work still being documented. Open a project to learn what it does, how it works and how to try it.'],
    ['LIVE PROJECTS / 已上线','LIVE PROJECTS'],['可直接访问的项目。','Ready to explore.'],['网站入口、备用地址与源码地址保持可用。','Find the live site, backup link and source code here.'],['搜索项目名称或介绍','Search project names or descriptions'],['搜索项目','Search projects'],['项目分类','Project categories'],['全部','All'],['查看介绍','Read details'],['备用入口','Backup link'],['没有匹配项目','No matching projects'],['试试其他关键词或分类。','Try another keyword or category.'],
    ['TO BE COMPLETED / 待完善','COMING SOON'],['更多项目，逐步补充。','More projects to come.'],['以下名称来自你的项目清单。公开介绍和链接尚未核实，暂不提供无效入口。','These projects are on my list. Public descriptions and links are still being prepared.'],['资料待补充','Details pending'],
    ['应用中心 · AndrewYU','Apps · AndrewYU'],['APPLICATION CENTER / 应用中心','APPLICATION CENTER'],['把常用应用，放在顺手的位置。','Your apps, within easy reach.'],['从这里启动个人开发的网站和在线应用。支持添加、编辑、收藏、置顶与首页快捷显示。','Launch my websites and online apps here. Add, edit, favorite, pin and show apps on the home page.'],
    ['数据保存在当前浏览器。','Saved in this browser.'],['自行添加的条目不会写进公开网站，也不会自动跨设备同步。可用 JSON 导出备份。','Items you add are not published and do not sync across devices. Export a JSON backup to keep a copy.'],['搜索应用','Search apps'],['筛选分类','Filter categories'],['排序','Sort'],['显示模式','View mode'],['自定义排序','Custom order'],['名称排序','Name'],['常用优先','Most visited'],['最近访问','Recently visited'],['导出备份','Export backup'],['添加应用','Add app'],['暂无匹配的应用','No matching apps'],['添加一个入口，或调整搜索与分类。','Add an app, or change the search and category filters.'],
    ['网站导航 · AndrewYU','Navigator · AndrewYU'],['WEB NAVIGATOR / 网站导航','WEB NAVIGATOR'],['常用网站直接展示，点击卡片即可打开；也可以搜索名称和网址。','Browse sites at a glance. Click a card to open it, or search by name and URL.'],['浏览分类','Browse categories'],['网站分类','Site categories'],['跳转到分类','Jump to category'],
    ['本机导航。','Local navigation.'],['新增的网站和访问记录仅保存在当前浏览器。需要换设备时，请先导出 JSON 备份并在另一台设备导入。','New sites and visit history stay in this browser. To move devices, export a JSON backup and import it on the other device.'],
    ['搜索网站、地址或介绍','Search sites, URLs or descriptions'],['搜索网站','Search sites'],['仅看收藏','Favorites only'],['导入','Import'],['新建分类','New category'],['添加网站','Add site'],['FILES / 文件','FILES'],['可下载的资料。','Downloadable resources.'],
    ['知识中心 · AndrewYU','Knowledge · AndrewYU'],['KNOWLEDGE CENTER / 知识中心','KNOWLEDGE CENTER'],['从零散记录，到系统理解。','From scattered notes to deeper understanding.'],['现阶段以已上线的“知栈”作为知识内容入口。这里呈现学习方向，具体笔记在知识库中阅读。','The live knowledge base is the current entry point. Explore learning areas here, then read the notes in the knowledge base.'],
    ['知栈 · HTML 知识库','Knowledge Base · HTML'],['课程笔记、双侧思维导图、公式、图解与互动学习内容。','Course notes, mind maps, formulas, diagrams and interactive learning.'],['进入知识库','Open knowledge base'],['FIELDS / 知识领域','FIELDS'],['建立可连接的知识地图。','Build a connected knowledge map.'],
    ['思想与文章 · AndrewYU','Writing · AndrewYU'],['INSIGHTS / 思想与文章','WRITING'],['记录思考，留下问题。','Notes, ideas and open questions.'],['未来将在这里整理技术研究、软件开发、金融科技与跨学科阅读的文章。','I will publish writing on technology, software development, financial technology and interdisciplinary reading here.'],['文章尚未发布','No articles yet'],['目前没有公开文章。已上线的学习内容可以先从知栈知识库阅读。','There are no public articles yet. You can read the live knowledge base in the meantime.'],['进入知识中心','Explore knowledge'],
    ['项目介绍 · AndrewYU','Project details · AndrewYU'],['返回项目中心','Back to projects'],['返回应用中心','Back to apps'],['THE PROJECT / 项目概览','THE PROJECT'],['它是做什么的','What it does'],['适合谁使用','Who it is for'],['HIGHLIGHTS / 主要功能','HIGHLIGHTS'],['从想法到体验','From idea to experience'],['GET STARTED / 如何体验','GET STARTED'],['从这里开始','How to begin'],['EXPLORE MORE / 继续探索','EXPLORE MORE'],['看看其他作品','Explore more work'],['GitHub 源码','GitHub source'],['阅读 README','Read README'],['未找到项目 · AndrewYU','Project not found · AndrewYU'],['未找到这个项目','Project not found'],['这个链接可能已经改变。请返回主页查看现有作品。','This link may have changed. Return to the home page to see current projects.'],
    ['知栈','Knowledge Base'],['学习 · 知识库','Learning · Knowledge Base'],['把课程笔记整理成适合系统阅读与互动学习的知识库，涵盖章节导航、搜索和可视化内容。','A knowledge base built from course notes, with chapter navigation, search and interactive visualizations.'],['课程导航','Course navigation'],['互动学习','Interactive learning'],['阅读设置','Reading settings'],
    ['把分散的课程笔记变成能检索、能探索、适合连续阅读的知识空间。','A searchable, explorable space for course notes and focused reading.'],
    ['知栈以 Markdown 笔记作为内容来源，把大学物理、离散数学、数据结构、面向对象 C++ 与社会科学等课程整理为独立的网页。它保留原有知识结构，同时用导航、图解和交互帮助读者从一节内容走向整个专题。','The Knowledge Base turns Markdown notes on physics, discrete mathematics, data structures, object-oriented C++ and social sciences into structured web pages. Navigation, diagrams and interactive elements connect individual lessons to larger topics.'],
    ['适合希望按课程系统复习，也希望通过图形和交互理解抽象概念的读者。','For readers who want to review courses systematically and understand abstract ideas through diagrams and interaction.'],['按课程探索','Explore by course'],['从课程总览进入章节，使用分级导航、站内搜索和页内目录快速定位内容。','Move from a course overview into chapters; use layered navigation, search and page outlines to find topics.'],['图解与互动','Diagrams and interaction'],['双侧思维导图可跳转正文；物理曲线、算法步骤和逻辑真值表提供可操作的理解方式。','Interactive mind maps link to the text. Physics curves, algorithm steps and truth tables make concepts easier to explore.'],['专注阅读','Focused reading'],['支持公式、代码块、Callout，并可调整字号、行距、阅读宽度和主题。','Supports formulas, code blocks and callouts, with adjustable font size, line spacing, reading width and theme.'],
    ['打开网站并选择一门课程。','Open the site and choose a course.'],['进入章节，在目录或思维导图中选择知识点。','Open a chapter and choose a topic from the outline or mind map.'],['阅读正文，尝试章节中的图解和交互组件。','Read the text and try its diagrams and interactive components.'],['阅读现有内容无需安装依赖；站点页面由仓库中的 Markdown 内容构建。','Existing content requires no installation; pages are built from Markdown in the repository.'],
    ['寰宇文通','Lexicon Studio'],['语言 · 学习工具','Language · Learning Tool'],['一个用于词表管理、词义理解和复习的英语学习工作台，支持导入词汇与 AI 辅助解析。','An English learning workspace for vocabulary lists, word meanings and review, with imports and AI-assisted explanations.'],['词表管理','Vocabulary lists'],['词义解析','Word explanations'],['复习','Review'],
    ['把自己的词表、查词和复习放到同一个浏览器工作台。','Bring your word lists, lookup and review into one browser workspace.'],['寰宇文通将左侧词表和右侧词义深读联动起来：导入或整理词汇后，点击词条即可查询，并把生词、收藏与复习进度保留下来。未登录时也能使用本地词表；登录后可在设备间同步处理后的数据。','Lexicon Studio connects a word list on the left with detailed explanations on the right. Import or organize words, click to look them up, and keep new words, favorites and review progress. Local lists work without signing in; processed data can sync across devices after login.'],
    ['适合有个人词表、希望在阅读和复习之间快速切换的英语学习者。','For English learners who use personal word lists and want to switch easily between reading and review.'],['导入与整理','Import and organize'],['支持 XLSX、CSV、TXT 词表，提供搜索、筛选、标记、收藏、排序及专属生词表。','Import XLSX, CSV or TXT lists, then search, filter, mark, favorite and sort words.'],['词义深读','Explore meanings'],['点击左侧词条联动右侧查询；可查看解析、历史、收藏与复习进度。','Click a word to open its explanation, history, favorites and review progress.'],['本地与同步','Local and synced'],['词表优先存于浏览器；登录后可通过 Firebase 同步，也可导出 CSV、XLSX 或 JSON 备份。','Lists are stored in the browser first. After login, Firebase sync is available, along with CSV, XLSX and JSON exports.'],
    ['打开网站，先点击“查看示例”或导入自己的词表。','Open the site and view the example or import your own list.'],['点击词条，在右侧查看查询内容。','Click a word to see its explanation on the right.'],['需要生成新解析时，配置自己的 DeepSeek API Key；需要跨设备同步时，再登录账号。','Set your own DeepSeek API key to generate new explanations; sign in to sync across devices.'],['原始导入文件在浏览器处理。新的 AI 解析需要个人 API Key 和可用的网络连接。','Imported source files are processed in the browser. New AI explanations need your API key and an internet connection.'],
    ['资产簿','Asset Ledger'],['个人 · 管理','Personal · Management'],['记录和管理个人资产的私人系统，提供分类、估值统计以及数据备份。资产内容需登录后访问。','A private asset register with categories, valuation summaries and backups. Asset data requires login.'],['资产登记','Asset records'],['分类统计','Category summaries'],['云端同步','Cloud sync'],
    ['为个人资产建立清晰、可追溯的登记与统计入口。','A clear, traceable way to record and review personal assets.'],['资产簿用于记录实物、现金及金融资产等个人项目，并按分类与状态查看当前在持资产的估值。它是私人使用的网站：访问资产数据需要通过指定账号登录，记录由 Firebase 云端保存。','Asset Ledger records physical items, cash and financial assets. It summarizes current holdings by category and status. It is a private site: asset data requires an authorized account and is stored in Firebase.'],
    ['适合需要长期维护个人资产清单、估值和状态变化的使用场景。','For keeping a long-term inventory of assets, valuations and status changes.'],['资产总览','Asset overview'],['查看当前在持资产总估值、条目数量、分类构成和最近更新。','See total value, item count, category mix and recent changes for current holdings.'],['登记与管理','Record and manage'],['录入名称、分类、数量、单件估值、持有状态与备注；支持搜索、筛选和排序。','Record names, categories, quantities, unit values, holding status and notes; search, filter and sort entries.'],['备份与迁移','Backup and export'],['支持 JSON 备份导入与导出、CSV 导出，并保留非在持资产的历史记录。','Import or export JSON backups, export CSV, and retain history for assets no longer held.'],
    ['打开网站，使用已有授权账号登录。','Open the site and sign in with an authorized account.'],['从总览查看资产构成，或进入资产录入与管理。','Review the overview or manage asset entries.'],['定期导出备份，保留可迁移的数据副本。','Export backups regularly to keep a portable copy.'],['这是私人系统。没有授权账号的访客只能看到登录页，无法浏览资产数据。','This is a private system. Visitors without an authorized account can see only the login page.'],
    ['藏书室','Digital Library'],['个人 · 图书管理','Personal · Library Management'],['整理个人电子书馆藏、版本、文件与存储位置，支持本地扫描、检索统计和备份。','Organize an ebook collection, editions, files and storage locations with local scanning, search, statistics and backups.'],['馆藏管理','Collection management'],['文件扫描','File scanning'],['数据备份','Data backup'],
    ['把分散的电子书、版本和存储位置整理成可检索的个人馆藏。','Turn scattered ebooks, editions and storage locations into a searchable personal collection.'],['藏书室以书籍为中心，分别管理出版版本、文件和存储位置。可以扫描本地目录、核对文件指纹，搜索馆藏并查看分类、格式和容量统计；还支持阅读进度、书单及数据备份。馆藏首先保存在当前浏览器，可选择登录后同步元数据。','The Digital Library manages books, editions, files and storage locations separately. Scan local folders, check file fingerprints, search the collection and review category, format and storage statistics. It also tracks reading progress and lists, and supports backups. Collection data starts in the browser; metadata sync is optional after sign-in.'],
    ['适合需要整理多设备电子书、追踪重复文件和长期维护个人书目的人。','For people organizing ebooks across devices, tracking duplicate files and maintaining a long-term catalog.'],['整理馆藏','Organize the collection'],['登记书籍、版本、文件和存储位置，通过分类、标签、搜索与筛选快速找到内容。','Record books, editions, files and storage locations, then find content using categories, tags, search and filters.'],['扫描与核对','Scan and verify'],['扫描本地文件或目录，计算文件指纹，识别重复文件并辅助核对 PDF、EPUB 元数据。','Scan local files or folders, calculate fingerprints, find duplicates and review PDF and EPUB metadata.'],['统计与备份','Statistics and backups'],['查看馆藏和容量统计，导出 JSON 或含封面的 ZIP 备份；可选用 Firebase 同步元数据。','Review collection and storage statistics, export JSON or ZIP backups with covers, and optionally sync metadata through Firebase.'],
    ['打开网站，先添加书籍或扫描本地电子书目录。','Open the site and add a book or scan a local ebook folder.'],['核对识别结果，整理分类、版本、文件和存储位置。','Review detected records and organize categories, editions, files and storage locations.'],['在设置中心定期导出备份；需要跨设备管理时，可登录并启用同步。','Export backups regularly in Settings; sign in and enable sync when managing the collection across devices.'],['馆藏默认保存在当前浏览器。原始电子书文件不会上传；即使启用同步，也只同步元数据和封面缩略图。','The collection is stored in this browser by default. Original ebooks are not uploaded; even with sync enabled, only metadata and cover thumbnails are synced.'],
    ['效率 · PDF 工具','Productivity · PDF Tool'],['在现有 PDF 页面上绘制精确的等距横线与简易边框，并在浏览器里预览和导出。','Draw precise, evenly spaced lines and simple borders on existing PDF pages, then preview and export in the browser.'],['精密排线','Precise lines'],['多页设置','Page settings'],['本地处理','Local processing'],['在现有 PDF 上精确添加等距横线与简易表格边框。','Add precise writing lines and simple table borders to an existing PDF.'],
    ['PDFLine 面向答题区、实验记录和笔记纸等场景。导入 PDF 后，可以按毫米设置画线范围与行距，为不同页面创建独立方案，在连续预览中检查效果，最后导出新 PDF。','PDFLine is designed for answer areas, lab records and note paper. Import a PDF, set line ranges and spacing in millimeters, configure pages separately, inspect the preview and export a new PDF.'],
    ['适合需要在已有 PDF 页面上补充书写区域，同时尽量保留原内容和排版的使用者。','For people who need writing space on an existing PDF while preserving its content and layout.'],['精确排线','Precise line placement'],['分别设置左右边距、起点、终点、行距、线宽和颜色，还可绘制竖边框与底线。','Set margins, start and end points, spacing, width and color; add vertical borders and bottom lines.'],['多页方案','Page-specific plans'],['不同页码可以使用不同参数；方案支持复制、暂停、调整优先级与统一导出。','Use different settings per page, copy or pause plans, change priority and export all at once.'],['PDF 在浏览器中读取与处理，预览后下载新文件，不覆盖原始 PDF。','The browser reads and processes the PDF locally. Download the result without overwriting the original.'],
    ['打开网站，选择或拖入一份 PDF。','Open the site and select or drop in a PDF.'],['调整画线范围、样式和适用页码，检查右侧实时预览。','Adjust line range, style and page selection, then check the live preview.'],['点击导出，下载添加了矢量线条的新 PDF。','Export and download the new PDF with vector lines.'],['工具不会自动避让原有文字；首次加载 PDF 组件需要网络连接。','The tool does not automatically avoid existing text. Loading PDF components initially requires a connection.'],
    ['Android 课程表应用','Android Course Schedule'],['PDF Auto Bookmark','PDF Auto Bookmark'],['IELTS Vocabulary','IELTS Vocabulary'],['项目资料与公开入口待补充。','Project details and public link pending.'],['学习工具','Learning tool'],['文档工具','Document tool'],['语言学习','Language learning'],['GitHub 主页','GitHub profile'],['查看所有公开仓库','Browse all public repositories'],['Tbox 导航','Tbox Navigator'],['发现实用网站、工具与资源','Discover useful websites, tools and resources'],['英语真题在线','English Exam Papers Online'],['按试卷排版练习考研英语与四六级真题','Practice postgraduate and CET English papers in an exam-like layout'],['408 真题系统','408 Exam Practice'],['计算机考研 408 真题练习与进度追踪','Practice computer science postgraduate exam papers and track progress'],['个人网站导航','Personal Website Guide'],['Markdown · 网站与项目介绍','Markdown · Sites and project introductions'],
    ['自研应用','My apps'],['AI 工具','AI tools'],['人工智能','Artificial Intelligence'],['软件开发','Software Development'],['科研资源','Research resources'],['学术研究','Academic Research'],['国内报刊','Chinese newspapers'],['海外报刊','International newspapers'],['金融经济','Finance & Economics'],['教育学习','Education & Learning'],['新闻资讯','News'],['云端服务','Cloud Services'],['实用工具','Utilities'],['其他','Other'],
    ['学习','Learning'],['语言','Language'],['个人','Personal'],['效率','Productivity'],['我的公开代码仓库','My public code repositories'],['分类名称','Category name'],
    ['暂无简介','No description yet'],['自研项目','My project'],['置顶','Pinned'],['打开','Open'],['收藏','Favorite'],['取消收藏','Remove favorite'],['取消置顶','Unpin'],['编辑条目','Edit item'],['添加网站','Add site'],['删除','Delete'],['编辑','Edit'],['取消','Cancel'],['保存','Save'],['关闭','Close'],['请确认操作','Confirm action'],['确认','Confirm'],['名称','Name'],['网址','URL'],['简介','Description'],['分类','Category'],['条目类型','Item type'],['应用','App'],['网站','Site'],['自定义图标地址（可选）','Custom icon URL (optional)'],['显示在首页','Show on home'],['这个入口可以做什么','What does this link do?'],
    ['条目已删除。','Item deleted.'],['条目顺序已更新。','Item order updated.'],['网格','Grid'],['紧凑','Compact'],['列表','List'],['网格模式','Grid view'],['紧凑模式','Compact view'],['列表模式','List view'],['全部分类','All categories'],['记录仅保存在此浏览器','Saved only in this browser'],['没有符合条件的收藏网站。','No matching favorite sites.'],['没有找到匹配的网站。','No matching sites found.'],['条目已移动到新分类。','Item moved to another category.'],['分类顺序已更新。','Category order updated.'],['浏览器阻止了本地保存；当前修改可能在关闭页面后丢失。','Your browser blocked local storage; changes may be lost when you close this page.'],
    ['条目已保存到当前浏览器。','Item saved in this browser.'],['编辑分类','Edit category'],['分类已保存。','Category saved.'],['JSON 备份已下载。','JSON backup downloaded.'],['文件超过 5 MB，请先拆分后再导入。','File exceeds 5 MB; split it before importing.'],['恢复 JSON 备份会替换当前浏览器中的分类、条目和设置。建议先导出当前数据。','Restoring a JSON backup replaces categories, items and settings in this browser. Export your current data first.'],['备份已恢复。','Backup restored.'],['仅支持 JSON 备份或浏览器 HTML 书签文件。','Only JSON backups and browser HTML bookmark files are supported.'],['从浏览器书签导入','Imported from browser bookmarks'],
    ['计算机科学','Computer Science'],['编程语言、数据结构、算法、系统、软件工程与人工智能。','Programming languages, data structures, algorithms, systems, software engineering and AI.'],['数学与自然科学','Mathematics & Natural Sciences'],['高等数学、线性代数、离散数学、概率统计与大学物理。','Calculus, linear algebra, discrete math, probability, statistics and physics.'],['人文社科','Humanities & Social Sciences'],['经济、金融、会计、管理、心理、法学与政治学。','Economics, finance, accounting, management, psychology, law and politics.'],['英语、词汇体系和语言表达的长期积累。','Long-term learning in English, vocabulary and expression.'],['专题研究','Research Topics'],['金融科技、金融计算、人工智能与全球金融体系。','Financial technology, financial computing, AI and global financial systems.'],
    ['AndrewYU 的个人数字门户：项目、应用、知识与网站导航的统一入口。','AndrewYU’s personal digital hub for projects, apps, knowledge and web navigation.'],['AndrewYU 的应用中心：集中启动并管理自研应用与常用在线服务。','Launch and manage AndrewYU’s apps and online services.'],['AndrewYU 的项目中心：浏览已上线的网站、开发工具和学习项目。','Browse AndrewYU’s live websites, tools and learning projects.'],['AndrewYU 的网站导航：按分类管理自研网站、开发工具与常用在线资源。','Organize AndrewYU’s websites, development tools and online resources.'],['AndrewYU 的知识中心：连接知栈 HTML 知识库与跨学科知识体系。','Explore AndrewYU’s knowledge base and interdisciplinary learning.'],['AndrewYU 的思想与文章：技术、金融科技及跨学科学习的长期记录。','Writing on technology, financial technology and interdisciplinary learning.'],['了解 AndrewYU：计算机科学、软件工程、人工智能与金融科技方向的学习和探索。','Learn about AndrewYU’s interests in computer science, software engineering, AI and financial technology.'],['了解 AndrewYU 的网站项目。','Learn about AndrewYU’s web projects.']
  ];
  const dictionary = new Map(pairs);
  let language = 'zh';
  try { language = localStorage.getItem('andrewyu.language') === 'en' ? 'en' : 'zh'; } catch {}
  const originalText = new WeakMap();
  function translate(value) {
    if (language !== 'en') return value;
    const clean = String(value).trim();
    const exact = dictionary.get(clean);
    if (exact) return String(value).replace(clean, exact);
    const patterns = [
      [/^访问 (\d+) 次$/, (_, n) => `Visited ${n} times`],
      [/^已从书签文件导入 (\d+) 个新网站。$/, (_, n) => `Imported ${n} new sites from bookmarks.`],
      [/^删除“(.+)”？此操作只影响当前浏览器，可通过备份恢复。$/, (_, name) => `Delete “${dictionary.get(name) || name}”? This affects only this browser and can be restored from a backup.`],
      [/^删除分类“(.+)”？其中的 (\d+) 个条目会移至“其他”。$/, (_, name, n) => `Delete “${dictionary.get(name) || name}”? Its ${n} items will move to “Other”.`],
      [/^(.+)：取消收藏$/, (_, name) => `${dictionary.get(name) || name}: remove favorite`],
      [/^(.+)：收藏$/, (_, name) => `${dictionary.get(name) || name}: favorite`],
      [/^(.+)：取消置顶$/, (_, name) => `${dictionary.get(name) || name}: unpin`],
      [/^(.+)：置顶$/, (_, name) => `${dictionary.get(name) || name}: pin`],
      [/^打开(.+)$/, (_, name) => `Open ${dictionary.get(name) || name}`],
      [/^编辑(.+)$/, (_, name) => `Edit ${dictionary.get(name) || name}`],
      [/^删除(.+)$/, (_, name) => `Delete ${dictionary.get(name) || name}`],
      [/^上移(.+)$/, (_, name) => `Move ${dictionary.get(name) || name} up`],
      [/^下移(.+)$/, (_, name) => `Move ${dictionary.get(name) || name} down`],
      [/^(.+)项目介绍$/, (_, name) => `${dictionary.get(name) || name} project details`],
      [/^(.+)模式$/, (_, name) => `${dictionary.get(name) || name} view`],
      [/^(.+) · AndrewYU$/, (_, name) => `${dictionary.get(name) || name} · AndrewYU`]
    ];
    for (const [pattern, replacement] of patterns) if (pattern.test(clean)) return String(value).replace(clean, clean.replace(pattern, replacement));
    return value;
  }
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(node.parentElement.tagName)) return;
      const current = node.nodeValue;
      const previous = originalText.get(node);
      const source = previous && current === previous.translated ? previous.source : current;
      const translated = translate(source);
      originalText.set(node, { source, translated });
      if (translated !== current) node.nodeValue = translated;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return;
    if (node.nodeType === Node.ELEMENT_NODE) {
      for (const attribute of ['placeholder', 'title', 'aria-label', 'alt', 'content']) {
        if (!node.hasAttribute(attribute)) continue;
        const current = node.getAttribute(attribute);
        const translated = translate(current);
        if (translated !== current) node.setAttribute(attribute, translated);
      }
    }
    for (const child of [...node.childNodes]) translateNode(child);
  }
  function apply(root = document) {
    if (language !== 'en') return;
    translateNode(root);
    if (document.documentElement.lang !== 'en') document.documentElement.lang = 'en';
    const title = translate(document.title);
    if (document.title !== title) document.title = title;
  }
  window.portalI18n = { language, translate, apply };
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    if (language === 'en') new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') apply(record.target);
        else if (record.type === 'attributes') apply(record.target);
        else for (const node of record.addedNodes) apply(node);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'alt', 'content'] });
  });
})();
