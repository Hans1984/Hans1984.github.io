# Chao Wang — Academic Homepage

个人学术主页，基于 Jekyll，继续使用 GitHub Pages。正式入口为 `index.md`，字体、肖像和画作随站点自托管，图标采用内联 SVG。

## 本地预览

需要 Ruby 和 Bundler：

```sh
bundle install
bundle exec jekyll serve
```

打开终端显示的本地地址（通常为 `http://localhost:4000`）。生成文件在 `_site/`，无需提交。

## 内容维护

- `_config.yml`：姓名、邮箱、Scholar、GitHub、CV、头像、站点地址和访客计数器。
- `index.md` 包含个人介绍、教育和研究经历。在桌面端，姓名、画作和个人链接在左侧，右侧是简介与近况。论文与学术服务使用整页宽度。平板和手机采用横幅和单栏布局。
- `_data/publications.yml`：所有论文。`selected: true` 的论文显示在首页。当前精选为 10 篇一作或通讯作者论文，其余 4 篇保留在数据中。按 `year` 倒序排列，同一年份放在一起。共同一作使用 `*`，通讯作者保留 `✉️` 标记。论文标题为纯文字。页面链接统一为 **Paper / Project Page**，分别来自 `pdf` / `page`；为空时不生成链接。`pdf` 也可填写 arXiv HTML 或出版社论文页面。`doi` 和 `dataset` 仅保留为元数据，不单独显示。
- 在 `image_width` 和 `image_height` 填写插图的原始像素尺寸，避免加载图片时页面位置跳动。
- `assets/js/home.js` 控制导航高亮和插图浏览。点击插图后可再次点按放大，左右方向键按论文列表顺序切换，Esc 返回列表。禁用 JavaScript 时仍能查看全部精选论文、正文和链接。
- `_data/news.yml`：News，按时间倒序；日期用引号包裹。首页显示最新 5 条，其余可展开。
- `_data/activities.yml`：报告、委员会、组织活动及审稿记录。
- `assets/css/home.css` 控制排版、响应式布局和深浅主题。浅色页面采用暖白底色 `#FBFAF6`、松绿标题 `#143F35`、深绿链接 `#126853` 和赭红强调色 `#AB4535`。
- `assets/fonts/`：SIGGRAPH 论文模板所用的 Linux Libertine 正体、粗体与斜体，完整字形的 WOFF2；许可和来源随字体保存。
- 页首选用 Claude Monet 的《日出·印象》[*Impression, soleil levant*（1872）](https://www.marmottan.fr/notice/4014/)。[藏品图](https://www.marmottan.fr/wp-content/themes/marmottan2019/collection/full/4014.jpg)来自巴黎 Musée Marmottan Monet，保存在 `assets/img/monet-impression-sunrise.jpg`。画面在姓名和联系方式背后渐隐。桌面和手机端的取景与透明度由 CSS 中的 `.artwork img` 控制。点击图注可以查看馆藏页。更换作品时需同步修改 `index.md` 中的图片尺寸、替代文字、馆藏链接和图注。
- `_layouts/homepage.html` 和 `_includes/`：页面布局与各部分模板。

论文条目示例：

```yaml
- title: Paper title
  authors: <strong>Chao Wang ✉️</strong>, Other Authors
  conference_short: CVPR
  conference: IEEE/CVF Conference on Computer Vision and Pattern Recognition
  year: 2027
  selected: true
  pdf: https://example.com/paper.pdf
  page: https://example.com/project/
  image: /assets/img/teaser.png
  image_width: 1600
  image_height: 900
```

## 访客统计

已为此主页创建独立的 [Flag Counter 统计页](https://info.flagcounter.com/o5tE)。页面底部显示各国家/地区的访客计数、总页面浏览次数，点击图片可查看详情。国家/地区由服务商根据访问 IP 推断；VPN、拦截器及缓存会影响结果。各国访客按 24 小时窗口去重，总 pageviews 为计数图片加载次数；免费版按国家/地区汇总（美国/加拿大提供更细地区，其余省市需要 Pro）。详细图表可能需要最多 48 小时生成，连续 30 天没有新访客的免费计数器可能被服务商删除。详情以 [Flag Counter 官方说明](https://flagcounter.com/faq.html) 为准。

- 计数器没有关联邮箱或第三方账号，不需要在仓库保存密钥。
- `_config.yml` 的 `visitor_counter` 中保存公开图片和统计链接，可更换独立计数器。
- 浏览器仅在当前域名与 `_config.yml` 的 `url` 一致时加载计数图片，避免 localhost / 预览环境污染正式统计。修改域名时应同步更新 `url`。
- 统计从接入后开始，不能还原历史流量。没有 JavaScript 时可通过统计页链接查看数据。
- 嵌入图片由第三方接收访问请求；页面明确标注统计提供方。未使用旧模板的 Google Analytics ID。

## 发布

沿用当前仓库的 GitHub Pages 配置。将经过审查的改动合并到当前 Pages 使用的源分支即可。`CNAME` 保持现状；如使用自定义域名，应同时更新 `_config.yml` 的 `url`。

`html_source_file/` 为历史主题示例，已排除出 Jekyll 构建；它不是当前主页的发布入口。保留原主题 LICENSE。
