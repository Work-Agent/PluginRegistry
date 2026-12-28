# WorkStudio Plugin Registry

WorkStudio 的可安装插件清单。应用读取本仓库的 [`index.json`](index.json)；插件本体由各自仓库发布。

## 插件列表

下表由 `npm run index` 根据 `plugins/*.json` 生成，请勿手工编辑标记区间内的内容。

<!-- plugins:start -->
> 共 11 个插件，按 id 排序；版本号链接到 zip，仓库链接到源码。安装入口是 [`index.json`](index.json)。

| 插件 | 说明 | 版本 | 分类 | 标签 | 仓库 |
| --- | --- | --- | --- | --- | --- |
| **知鉴**<br>`autonomous-learning` | 从真实会话中沉淀可复用经验：回合后自动收集、人工审核启用、会话前检索注入并展示决策依据 | [0.1.0](<https://github.com/Work-Agent/AutonomousLearning/releases/download/v0.1.0/autonomous-learning-0.1.0.zip>) | 效率 | <code>experience</code> <code>skills</code> <code>learning</code> <code>memory</code> | [Work-Agent/AutonomousLearning](<https://github.com/Work-Agent/AutonomousLearning>) |
| **钉钉审批**<br>`dingtalk-oa` | 在 WorkStudio 汇总钉钉与邮件待办、会议邀请和 @ 我的消息，记录每日便签，并跟进、发起和处理钉钉审批。 | [0.3.15](<https://github.com/Work-Agent/WorkDingTalk/releases/download/v0.3.15/dingtalk-oa-0.3.15.zip>) | 效率 | <code>dingtalk</code> <code>approval</code> <code>agent</code> | [Work-Agent/WorkDingTalk](<https://github.com/Work-Agent/WorkDingTalk>) |
| **Word 文档** <code>内置</code><br>`docx` | Word 文档（.docx）：WorkStudio SDK 文档页插件。页面打开才写，Agent 写经页面队列。 | [0.3.19](<https://github.com/Work-Agent/WorkOffice/releases/download/v0.3.19/docx-0.3.19.zip>) | 文档 | <code>docx</code> <code>word</code> <code>editor</code> <code>agent</code> | [Work-Agent/WorkOffice](<https://github.com/Work-Agent/WorkOffice>) |
| **邮件** <code>内置</code><br>`email` | IMAP 同步、SMTP 发信与本地缓存的 WorkStudio 邮件插件 | [0.3.4](<https://github.com/Work-Agent/WorkEmail/releases/download/v0.3.4/email-0.3.4.zip>) | 效率 | <code>email</code> <code>imap</code> <code>smtp</code> <code>mail</code> <code>inbox</code> | [Work-Agent/WorkEmail](<https://github.com/Work-Agent/WorkEmail>) |
| **HTML 编辑器** <code>内置</code><br>`html-editor` | HTML 编辑器：源码编辑、分屏预览与保存 | [0.1.0](<https://github.com/Work-Agent/HTMLEditor/releases/download/v0.1.0/html-editor-0.1.0.zip>) | 开发 | <code>html</code> <code>editor</code> <code>preview</code> | [Work-Agent/HTMLEditor](<https://github.com/Work-Agent/HTMLEditor>) |
| **Markdown 编辑器** <code>内置</code><br>`markdown-editor` | 支持 Live Preview、表格、数学公式与 Mermaid 的 Markdown 编辑器 | [0.1.0](<https://github.com/Work-Agent/MarkdownEditor/releases/download/0.1/markdown-editor-0.1.0.zip>) | 文档 | <code>markdown</code> <code>editor</code> <code>live-preview</code> | [Work-Agent/MarkdownEditor](<https://github.com/Work-Agent/MarkdownEditor>) |
| **PDF 文档** <code>内置</code><br>`pdf` | PDF 只读查看器：PDF.js 真字节渲染 + WorkStudio SDK 资源读 / 页面命令 | [0.3.19](<https://github.com/Work-Agent/WorkOffice/releases/download/v0.3.19/pdf-0.3.19.zip>) | 文档 | <code>pdf</code> <code>viewer</code> <code>readonly</code> | [Work-Agent/WorkOffice](<https://github.com/Work-Agent/WorkOffice>) |
| **PowerPoint 演示文稿** <code>内置</code><br>`pptx` | PowerPoint 演示文稿（.pptx）：WorkStudio SDK 文档页插件。打开才写，助手写经页面队列。 | [0.3.19](<https://github.com/Work-Agent/WorkOffice/releases/download/v0.3.19/pptx-0.3.19.zip>) | 演示 | <code>pptx</code> <code>powerpoint</code> <code>slides</code> <code>agent</code> | [Work-Agent/WorkOffice](<https://github.com/Work-Agent/WorkOffice>) |
| **工作区内容搜索** <code>内置</code><br>`search` | 工作区全文搜索，包含 Office 正文与原文定位 | [0.3.19](<https://github.com/Work-Agent/WorkOffice/releases/download/v0.3.19/search-0.3.19.zip>) | 办公 | <code>search</code> | [Work-Agent/WorkOffice](<https://github.com/Work-Agent/WorkOffice>) |
| **纯文本编辑器** <code>内置</code><br>`text-editor` | 字节保真的纯文本 / 配置 / 日志编辑器：保留编码、BOM 与换行 | [0.1.0](<https://github.com/Work-Agent/TextEditor/releases/download/v0.1.0/text-editor-0.1.0.zip>) | 开发 | <code>text</code> <code>editor</code> <code>config</code> <code>yaml</code> <code>toml</code> <code>log</code> <code>encoding</code> | [Work-Agent/TextEditor](<https://github.com/Work-Agent/TextEditor>) |
| **Excel 表格** <code>内置</code><br>`xlsx` | Excel 单个工作簿（.xlsx）：WorkStudio 新插件框架 + GenOffice Sheets 页面层。命令读写，字节只由引擎产生。 | [0.3.19](<https://github.com/Work-Agent/WorkOffice/releases/download/v0.3.19/xlsx-0.3.19.zip>) | 表格 | <code>xlsx</code> <code>excel</code> <code>workbook</code> <code>agent</code> | [Work-Agent/WorkOffice](<https://github.com/Work-Agent/WorkOffice>) |
<!-- plugins:end -->

## 提交插件

1. 将插件打包成自包含 zip（依赖 bundle 进 `dist`，或随 zip 带 `node_modules`）；
2. 计算 zip 的 `sha256`；
3. 新增或更新 `plugins/<id>.json`；
4. 提交 PR，CI 会自动校验。

新插件需要人工 review；已有插件更新 `version` / `source` / `sha256` 且校验通过后会自动合并。一个 PR 可以同时更新多个 `plugins/<id>.json`（多插件仓库一次发版），每个条目都按同样的规则单独校验。第一方插件可以在各自的 release workflow 中自动提交更新。

内置资格由插件注册表决定：`index.json` 中的 `builtin` 按注册表白名单自动注入，`plugins/*.json` 不能声明该字段。

## 钉钉发布通知

公开的 `index.json` 包含新上架或升级的正式版本后，索引工作流给钉钉群发一条通知。同一批多个插件合并到同一条消息。消息包含注册表中的 ZIP 下载地址、版本变化、使用摘要和文档链接。群成员可以在 WorkStudio 打开「插件」，点「刷新」后安装或更新。

插件作者维护两处内容。

- 在该版本的 GitHub Release 写 `## 版本更新`，列出用户能感知的变化。工作流也识别 GitHub 自动生成的 `## What's Changed`。
- 在插件仓库的 README 写 `## 使用介绍` 和 `## 使用场景`。使用介绍写一段操作入口或步骤，使用场景写两到三条可直接尝试的例子。群消息优先摘录发布标签的 README，若缺少任一节则读取默认分支。缺少使用介绍时取注册表描述，缺少场景时保留文档链接。

在目标企业群添加已发布的钉钉企业内部应用机器人，并给应用开通「企业内机器人发送消息权限」。在本仓库的 GitHub Actions 配置以下值。

| 类型 | 名称 | 值 |
| --- | --- | --- |
| Secret | `DINGTALK_RELEASE_APP_KEY` | 企业内部应用的 AppKey |
| Secret | `DINGTALK_RELEASE_APP_SECRET` | 企业内部应用的 AppSecret |
| Secret | `DINGTALK_RELEASE_GROUP_ID` | 目标群的 `openConversationId` |
| Secret（可选） | `DINGTALK_RELEASE_ROBOT_CODE` | 默认取 AppKey，可以指定应用的机器人编码 |

未配置凭证和目标群时，工作流在 Actions 摘要显示预览。钉钉明确返回失败时，可在 Actions 重跑失败的通知任务。遇到发送超时或缺少回执，先检查群消息，再决定是否重跑。

本地可将变更前的索引保存为文件，生成当前索引后预览群消息。

```bash
git show HEAD:index.json > /tmp/workstudio-previous-index.json
npm run index
node scripts/notify-dingtalk.mjs /tmp/workstudio-previous-index.json --preview
```

## 条目格式

```json
{
  "id": "docx",
  "name": "Word 文档",
  "description": "读写 docx",
  "version": "0.3.1",
  "repo": "https://github.com/acme/plugin-docx",
  "source": "https://github.com/acme/plugin-docx/releases/download/v0.3.1/plugin-docx.zip",
  "sha256": "9f2c…",
  "icon": "file-text",
  "category": "文档",
  "tags": ["office"]
}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 必须等于文件名与 zip 内 `package.json` 的 `workstudio.id` |
| `name` / `description` | 是 | 展示信息 |
| `version` | 是 | semver，必须与 zip 内 `package.json` 一致 |
| `source` | 是 | 自包含 zip 的 https 地址 |
| `sha256` | 是 | zip 的 64 位小写十六进制哈希 |
| `repo` | 否 | 源码仓库，用于审计 |
| `icon` / `category` / `tags` | 否 | 展示信息 |
| `deprecated` | 否 | 标记下架，但保留条目 |

完整约束见 [`schema.json`](schema.json)。

## 本地校验

```bash
npm run validate           # 字段、id 与唯一性
npm run index              # 生成 index.json 与 README 插件列表
npm run index:check        # 检查生成文件是否最新
npm run validate:artifacts # 下载 zip 校验 sha256
```

插件代码在 WorkStudio 主进程以完整权限运行，因此只接受可审计的 `repo` 与固定版本的 https zip。
