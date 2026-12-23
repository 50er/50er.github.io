# [真新镇](https://50er.github.io/)

纯白开始的颜色

[写新文章](https://github.com/50er/50er.github.io/new/hexo-source/source/_posts) · [编辑旧文章](https://github.com/50er/50er.github.io/tree/hexo-source/source/_posts) · [更新生涯](https://github.com/50er/50er.github.io/edit/hexo-source/source/about/index.md) · [上传图片](https://github.com/50er/50er.github.io/upload/hexo-source/source/images) · [查看发布进度](https://github.com/50er/50er.github.io/actions/workflows/pages.yml)

## 在 GitHub 上写文章

1. 打开「写新文章」，给文件起名，例如 `my-trip.md`。建议文件名只用英文小写、数字和连字符，文章标题可用中文。
2. 复制下方模板并填写标题、日期和正文。日期按北京时间填写。分类和标签可以换成自己的内容，也可以删掉这两行。
3. 点 **Commit changes**，把修改提交或合并到 `hexo-source`。GitHub Actions 会生成网页并检查站内链接，成功后自动发布。
4. 在「查看发布进度」中打开最新运行记录，确认构建与发布都成功后访问[首页](https://50er.github.io/)。

```markdown
---
title: "旅行笔记"
date: "2026-12-23T16:00:00+08:00"
categories: ["记录"]
tags: ["随笔"]
---

这段文字会出现在首页摘要。

<!-- more -->

这里写正文。
```

## 改文章或图片

- 修改文章时，打开对应的 `.md` 文件并点铅笔图标。保留已有的 `permalink` 可以维持原网址。分类、标签和归档由 Hexo 生成。
- 图片放在 [source/images](source/images/) 下。例如上传 `lake.jpg` 后，可以在正文里写 `![湖边](/images/lake.jpg)`。文件名和大小写需要一致。
- 网站标题、作者和描述在 [站点配置](./_config.yml) 中。导航、头像、友链和其他主题选项在 [NexT 配置](themes/next/_config.yml) 中。
- 这是公开仓库。请勿提交密码、密钥、私人草稿或其他不希望公开的内容。写了 `published: false` 的文件在 GitHub 上依然可见。

## 构建

这个分支保存 Hexo 源码。[master](https://github.com/50er/50er.github.io/tree/master) 保留早期静态站点。日常更新只需编辑源码分支。构建流程见 [pages.yml](.github/workflows/pages.yml)，只有 `public/` 中的静态文件会发布到网站。

可选的本地预览使用 Node.js 24。先执行 `npm ci --ignore-scripts`，再执行 `npm start`。需要手动验证时执行 `npm run build` 和 `npm run check`。

主题基于 [NexT 5.1.4](https://github.com/iissnan/hexo-theme-next/tree/v5.1.4) 的 Mist 方案，已迁移到 Hexo 自带的 Nunjucks 模板引擎，附 [MIT 许可](themes/next/LICENSE)。
