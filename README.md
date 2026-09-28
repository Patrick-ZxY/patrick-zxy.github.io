# Personal Portfolio & Local Studio

周曦源 / Xiyuan Zhou 的简约双语个人主页，使用 GitHub Pages 发布。当前公开版本包含已确认的个人介绍、头像、项目、经历、教育与获奖。

- 网站：https://patrick-zxy.github.io/
- 仓库：https://github.com/Patrick-ZxY/patrick-zxy.github.io

## 本机打开

需要 Node.js 22 或更新版本，不需要安装额外依赖。Windows 双击 `启动工作台.cmd`，或在此目录执行：

```sh
npm run dev
```

- 公开预览：http://127.0.0.1:4173/
- 本地管理：http://127.0.0.1:4173/studio

工作台仅监听本机地址。关闭窗口会停止管理服务；GitHub Pages 上的网站不受影响。

## 使用顺序

1. 在“个人资料”上传头像、填写中英文介绍。
2. 在“经历资料库”整理项目、经历、教育、获奖。
3. 创建展示版本，勾选内容、调整顺序、预览草稿。
4. 确认后点击“生成发布内容”。可选择同时作为默认首页。
5. 在“岗位简历”填写 JD，选择素材、生成初稿、手动改写并导出 PDF。
6. 如需对外提供下载，在展示版本中绑定已生成 PDF，重新生成发布内容。
7. 提交并推送公开文件到 GitHub，等待 Actions 完成部署。当前主页已关闭示例标识。

资料修改不会自动更新公开内容。发布的是一个独立快照。

JD 功能为本地关键词匹配和素材整理，不使用在线 AI。可复制包含所选素材的改写提示词到你选择的 AI 工具，再将结果粘贴回正文。不会自动发送任何资料。

PDF 使用本机 Chrome / Edge 的打印引擎生成，中文字可选择、自动分页。未找到浏览器时，使用“打印预览”中的“另存为 PDF”。可通过 `PORTFOLIO_BROWSER` 环境变量指定 Chromium 浏览器可执行文件。英文简历使用独立英文材料；正文中的 `## ` 表示章节标题。

## GitHub Pages 发布

把 **当前 github-site 目录本身** 作为 GitHub 仓库根目录，不要推送上级整个工作区。

```sh
npm run check
npm run build
```

仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。推送 `main` 后，内置工作流会只上传 `dist`。支持 `https://用户名.github.io/仓库名/` 形式的项目路径。

公开链接示例：`https://用户名.github.io/仓库名/?v=版本标识&lang=zh`。语言切换保留版本标识。把网站地址填入工作台“发布与备份”后，可复制完整分享链接。

本仓库使用用户主页地址 `https://patrick-zxy.github.io/`，不需要添加仓库名路径。每次更新公开内容后执行 `git add`、`git commit` 和 `git push`，部署结果可在仓库 Actions 中查看。只在本机点击“生成发布内容”不会自动更新线上网站。

官方说明：https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## 资料边界

- `.private/`：完整本机资料、JD、备注、未公开 PDF；已通过 `.gitignore` 排除。
- `studio/` 与 `scripts/`：工作台程序源代码，可进仓库，但不会部署到 Pages。
- `public/`：已确认公开的展示快照与 PDF，可进入仓库。
- `dist/`：最终公开网站，无管理端、API 或私人资料。

公开仓库历史和已下载文件不能靠停用链接撤回。停用会移除未来构建中的页面和不再引用的 PDF，但仍须推送更新到 GitHub。`noindex` 与随机链接不是访问密码。

本机资料请定期导出备份，备份文件不要放入公开仓库。恢复备份只恢复编辑资料，不改动现有公开快照；需要重新生成要更新的版本。

默认无在线账号系统、无服务器、无收费 API。管理工作台在个人电脑运行，访客通过 GitHub Pages 访问公开页面。
