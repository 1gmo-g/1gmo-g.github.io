# 个人博客网站（GitHub Pages 静态站）

一个个人自用静态博客，使用 HTML、CSS、原生 JavaScript，文章数据存放在 GitHub 数据仓库的 `posts.json`。

## 本地目录

```
blog-site/
├── index.html      # 首页：文章列表、站内搜索、分页、侧边栏
├── article.html    # 文章详情页：正文、标签、Giscus 评论、目录、相关文章、上下篇
├── category.html   # 分类页：按分类聚合与过滤
├── tags.html        # 标签页：按标签聚合与过滤
├── archive.html    # 归档页：按月份聚合历史文章
├── about.html      # 关于页
├── admin.html      # 发布后台（不被搜索引擎收录）
├── 404.html        # 缺失页面提示
├── favicon.svg     # 站点图标
├── og.svg          # 社交分享封面图
├── robots.txt      # 搜索引擎抓取规则
├── sitemap.xml     # 站点地图
├── assets/
│   ├── style.css   # 全部样式
│   ├── blog.js     # 前台渲染、分类标签、文章详情、竹叶互动
│   └── admin.js    # 后台读取/保存文章到 GitHub 数据仓库
└── README.md
```

## 数据格式

文章数据在独立仓库的 `posts.json` 中，单篇文章字段：

```json
{
  "slug": "post-slug",
  "title": "文章标题",
  "date": "2027-01-01",
  "category": "未分类",
  "excerpt": "一句话摘要",
  "tags": ["日常", "记录"],
  "cover": "",
  "body": "正文内容，支持换行、小标题、列表、引用、代码块、加粗、行内代码、链接与图片。",
  "top": false,
  "views": 0,
  "comments": 0,
  "likes": 0
}
```

## 本地维护

1. 先修改 `blog-site` 里的源码。
2. 运行 `node D:\网站制作\tools\inline-gh-site.js` 生成 `D:\网站制作\gh-site` 上线副本。
3. 运行 `node D:\网站制作\tools\generate-feed.js` 生成 `feed.xml` 与最新 `sitemap.xml`。
4. 运行 `D:\网站制作\tools\deploy-site.ps1`，通过 GitHub REST API 把 `gh-site` 更新到站点仓库。

## 说明

- 评论使用 Giscus 绑定仓库的 GitHub Discussions；评论会持久保存在 Discussions 中，需要先在仓库安装 Giscus App。
- GitHub Pages 不读取 Netlify 的 `_headers` 文件。
- 后台 GitHub 令牌只保存在当前浏览器本地，换浏览器或清理缓存后需要重新填写。
