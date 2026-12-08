# Obsidian 写作规范与配置

用 Obsidian 打开本项目的 `docs/` 文件夹作为笔记库（Vault）即可开始写笔记。

## 首次使用：推荐修改的 3 个 Obsidian 设置

打开 Obsidian **设置（Settings）→ 文件与链接（Files and links）**：

1. **关闭「使用 Wiki 链接（Use [[Wikilinks]]）」**
   - 关闭后，插入内部链接和图片会自动生成 VitePress 原生支持的标准 Markdown 语法（如 `[标题](./xxx.md)`）。
2. **「新建链接格式（New link format）」选择「基于当前文件的相对路径（Relative path to file）」**
   - 无论目录层级如何调整，VitePress 都能准确解析链接和图片。
3. **「附件默认存放路径（Default location for new attachments）」选择「当前文件所在文件夹下的子文件夹（In subfolder under current folder）」**
   - 子文件夹名称填 `assets`。以后直接粘贴截图，图片会自动保存在同级 `assets/` 目录中，无需第三方图床。

::: tip 小提示
`docs/.vitepress/config.mts` 已经自动排除 `assets` 和 `.obsidian` 目录，图片文件夹不会出现在左侧导航栏中。
:::

## 日常发布流程

1. 在 Obsidian 里新建或修改 `.md` 笔记（新建文件夹会自动变成左侧分组）。
2. 在项目根目录执行：

```bash
git add .
git commit -m "docs: 更新学习笔记"
git push
```

3. 等待约 30～60 秒，GitHub Actions 会自动构建并更新到 `https://www.photonpulse.org`。

> 如果想省去敲命令，也可以在 Obsidian 社区插件市场安装免费的 **Obsidian Git** 插件，实现一键或定时自动提交推送。
