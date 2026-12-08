# Pikachu 学习笔记

基于 **Obsidian + VitePress + GitHub Pages** 搭建的个人学习笔记站。

- 站点域名：`https://www.photonpulse.org`
- 写作方式：使用 Obsidian 直接打开本项目内的 `docs/` 目录作为笔记库（Vault）

## 常用命令

```bash
# 安装依赖
npm install

# 本地开发预览（支持热更新）
npm run docs:dev

# 构建静态站点（输出到 docs/.vitepress/dist）
npm run docs:build

# 预览构建产物
npm run docs:preview
```

## 上线到 GitHub Pages & 绑定域名步骤

### 1. 创建公开仓库并推送代码

在 GitHub 上新建一个 **Public（公开）** 仓库（例如 `pikachu-notes`），然后在本目录执行：

```bash
git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
git branch -M main
git push -u origin main
```

### 2. 开启 GitHub Pages（GitHub Actions 模式）

1. 打开你的 GitHub 仓库 → **Settings** → **Pages**。
2. 在 **Build and deployment** → **Source** 下拉框中，选择 **GitHub Actions**。
3. 在 **Custom domain** 填入 `www.photonpulse.org` 并点击 **Save**。
4. 推送到 `main` 分支后，可在仓库的 **Actions** 页面查看自动构建进度。

### 3. 配置域名 DNS 解析（域名服务商后台）

前往 `photonpulse.org` 所在的域名注册商 / DNS 控制台，添加以下记录：

| 记录类型 | 主机记录 | 记录值 | 说明 |
| --- | --- | --- | --- |
| `CNAME` | `www` | `<你的GitHub用户名>.github.io` | 绑定 `www.photonpulse.org` |

*(可选：如果希望访问根域名 `photonpulse.org` 时也自动跳转到 `www.photonpulse.org`，可以额外为主机记录 `@` 添加 GitHub Pages 的 4 条 `A` 记录：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`。)*

DNS 生效（通常几分钟内）后，回到 GitHub 仓库的 **Settings → Pages**，勾选 **Enforce HTTPS**，即可通过 `https://www.photonpulse.org` 安全访问。
