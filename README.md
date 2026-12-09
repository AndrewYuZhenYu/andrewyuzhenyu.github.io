# AndrewYU · 个人数字门户

站点地址：[andrewyuzhenyu.github.io](https://andrewyuzhenyu.github.io/)。仓库名称必须与 GitHub 用户名一致，才能使用这个根域名。项目是纯 HTML、CSS 和 JavaScript，可直接由 GitHub Pages 发布，无需构建。

## 页面与功能

- 首页：个人欢迎区、已上线应用与快捷入口。底部深色区域集中展示长期方向、页面链接与联系方式。
- 主导航：首页、关于我、应用中心、网站导航。五个已上线项目的详情可从应用卡片上的介绍图标进入，详情提供网站、源码和可用的 README 链接。
- 应用中心：点击应用卡片任意非操作按钮区域即可打开网站；支持添加、编辑、删除、收藏、置顶应用，决定哪些应用出现在首页。
- 网站导航：左侧分类索引与右侧常显卡片，点击卡片直接打开网站；支持分类编辑和排序、条目拖拽、搜索、常用记录、三种视图、JSON 备份及 HTML 书签导入。预置网站图标是仓库内的 PNG 图片，不依赖外站 favicon 请求。
- 关于我列有三个联系邮箱。此前的项目中心、知识中心和文章页面保留原地址，避免已有直链失效；知识内容可直接从应用中心进入知栈。
- 顶部中文/英文切换、全站搜索、跟随系统/浅色/深色主题、手机端导航和响应式布局。

## 更新公开内容

公开项目、链接和文件统一维护在 `content.js`：

- `projects` 中的五个已上线项目及 `detail` 是项目中心和详情页的内容。新增项目需要唯一的 `slug`、有效的 `url`、`source` 和详情字段；有 README 时填写 `readme`。`icon` 填写 `core.js` 中的图标名称。应用中心会自动加入新的公开项目。
- `upcomingProjects` 用于暂未有公开入口的项目。
- `links` 用于默认公开网站链接。GitHub、Tbox 导航、英语真题在线和 408 真题系统是默认项，`curatedLinks` 还收录了 AI 工具、科研资源、国内报刊、海外报刊的官方入口。图标放在 `assets/nav-icons/<条目 ID>.png`，所有使用该条目的页面共用这张图片。
- `files` 用于公开文件；先把文件放进 `files/`，再填入相对路径。**这里的文件会随仓库公开发布，请勿放私人文件。**
- 首页和关于我的固定介绍文字分别在相应 HTML 文件中修改；新公开文字的英文译文填写在 `i18n.js`。用户在浏览器中自行创建的条目保留其输入时的语言。
- 首页和“关于我”的头像共用 `assets/andrew-avatar.png`，替换此文件即可同时更新两处。

应用中心和网站导航中的“添加”只修改当前浏览器的 `localStorage`。其他访客和其他设备不会看到这些修改。要让一个入口成为网站的公开默认内容，请修改 `content.js` 并提交到仓库。换设备前可在网站导航导出 JSON 备份，再导入到新浏览器。导入备份会替换当前浏览器中的导航数据。

### 在网页中上传图标

在网站导航或应用中心点击条目的编辑按钮，选择 PNG、JPG 或 WebP 图片，输入只允许操作此仓库且具有 **Contents: Read and write** 权限的 [GitHub fine-grained token](https://github.com/settings/personal-access-tokens/new)，然后保存。网页会把图片缩放为 128 × 128 PNG，通过 GitHub Contents API 覆盖 `assets/nav-icons/<条目 ID>.png` 并提交到 `main`。令牌只保留在当前页面的内存中，不写入 `localStorage`。GitHub Pages 完成部署后，所有页面和设备都会读取新图标。

新添加的网站条目仍只保存在当前浏览器；上传它的图标只会公开图片。要让条目本身也公开，仍需把条目加入 `content.js`。

## 本地预览与发布

```bash
cd /Users/andrewyu/WebstormProjects/andrewyuzhenyu.github.io
python3 -m http.server 8000
```

打开 `http://localhost:8000/`。修改完成后，提交并推送 `main`：

```bash
git add .
git commit -m "Update personal portal"
git push origin main
```

仓库 **Settings → Pages** 应选择 **Deploy from a branch**、`main`、`/(root)`。GitHub Pages 发布后访问上述站点地址。

## 数据与后续扩展

当前仓库是公开静态网站，没有账号登录、云端数据库、权限控制或真正的私人工作台。`localStorage` 只能保存浏览器内的个人设置和导航条目，不能当作安全存储。需要跨设备同步或私人内容时，应先配置独立的身份认证、后端和访问规则，再接入前端；不要把密钥或私人数据直接提交到此公开仓库。
