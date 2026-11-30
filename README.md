# AndrewYU 的个人网站

这是一个无需构建工具的静态网站，可直接部署到 GitHub Pages。目标仓库名为 `andrewyuzhenyu.github.io`，首页地址为 `https://andrewyuzhenyu.github.io/`。

网页显示名称是 `AndrewYU`。站点网址由 GitHub 用户名 `AndrewYuZhenYu` 决定，显示名称可以独立修改。

## 更新内容

- 在 `content.js` 的 `projects` 中新增或修改作品。`url` 是主入口；`alternate` 和 `source` 分别是备用入口与源码地址。每个作品需要唯一的 `slug` 和 `detail`，首页卡片会指向对应的详情页；有 README 时可填写 `readme` 链接。
- 在 `content.js` 的 `links` 中添加其他网址。
- 将公开文件放入 `files/`，再在 `content.js` 的 `files` 中添加标题、说明和相对路径，例如 `files/简历.pdf`。
- 修改 `index.html` 中“关于”部分的介绍文字。

## 首次发布

1. 在 GitHub 账号 `AndrewYuZhenYu` 下创建空的公开仓库 `andrewyuzhenyu.github.io`，不要勾选自动添加 README 等初始文件。
2. 在本目录运行 `git push -u origin main`。本地仓库已经配置好 `origin`。
3. 在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，分支选 `main`，目录选 **/(root)**，然后保存。

以后把修改提交并推送到 `main`，GitHub Pages 就会更新网站。

本地预览：在此目录运行 `python3 -m http.server 8000`，然后打开 `http://localhost:8000/`。
