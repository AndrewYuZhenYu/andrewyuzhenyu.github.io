# AndrewYU · 个人数字门户

站点地址：[andrewyuzhenyu.github.io](https://andrewyuzhenyu.github.io/)。仓库名称必须与 GitHub 用户名一致，才能使用这个根域名。项目是纯 HTML、CSS 和 JavaScript，可直接由 GitHub Pages 发布，无需构建。

## 页面与功能

- 首页：个人欢迎区、已上线应用、精选项目及其他栏目入口。
- 项目中心：展示四个已上线项目，支持筛选和搜索；点击项目可进入详情页，详情提供网站、源码和可用的 README 链接。未来项目仅显示“资料待补充”，不虚构访问地址。
- 应用中心：添加、编辑、删除、收藏、置顶应用，决定哪些应用出现在首页。
- 网站导航：按分类管理链接，支持独立折叠、分类编辑和排序、条目拖拽、搜索、常用记录、三种视图、JSON 备份及 HTML 书签导入。
- 关于我、知识中心、思想与文章：公开展示页。其中知识中心连接已上线的知栈；文章页尚无正式文章。关于我页面列有三个联系邮箱。
- 顶部中文/英文切换、全站搜索、跟随系统/浅色/深色主题、手机端导航和响应式布局。

## 更新公开内容

公开项目、链接和文件统一维护在 `content.js`：

- `projects` 中的四个已上线项目及 `detail` 是项目中心和详情页的内容。新增项目需要唯一的 `slug`、有效的 `url`、`source` 和详情字段；有 README 时填写 `readme`。`icon` 填写 `core.js` 中的图标名称。应用中心会自动加入新的公开项目。
- `upcomingProjects` 用于暂未有公开入口的项目。
- `links` 用于默认公开网站链接。当前 GitHub 主页作为导航默认项。
- `files` 用于公开文件；先把文件放进 `files/`，再填入相对路径。**这里的文件会随仓库公开发布，请勿放私人文件。**
- 首页和关于我的固定介绍文字分别在相应 HTML 文件中修改；新公开文字的英文译文填写在 `i18n.js`。用户在浏览器中自行创建的条目保留其输入时的语言。
- 首页和“关于我”的头像共用 `assets/andrew-avatar.png`，替换此文件即可同时更新两处。

应用中心和网站导航中的“添加”只修改当前浏览器的 `localStorage`。其他访客和其他设备不会看到这些修改。要让一个入口成为网站的公开默认内容，请修改 `content.js` 并提交到仓库。换设备前可在网站导航导出 JSON 备份，再导入到新浏览器。导入备份会替换当前浏览器中的导航数据。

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
