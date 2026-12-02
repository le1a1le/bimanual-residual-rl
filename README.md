# Bimanual Residual RL — research website

Website: https://le1a1le.github.io/bimanual-residual-rl/

Repository: https://github.com/le1a1le/bimanual-residual-rl

本仓库只保存论文介绍页及网页视频，不包含实验训练代码。纯 HTML / CSS / JavaScript，无需安装前端依赖。

## 首次发布

1. 将本包内容推送到自己的 GitHub 仓库 `main` 分支，保留隐藏的 `.github` 文件夹。
2. 在仓库 Settings → Pages → Build and deployment 中，选择 Source: GitHub Actions。
3. 打开 Actions → Publish research website，可手动 Run workflow；后续修改 `dist/` 并提交会自动更新。
4. 成功后，部署任务会给出实际网站链接。无需填写密码或创建额外的长期密钥。

普通项目仓库的默认地址是 `https://用户名.github.io/仓库名/`。若仓库名为 `用户名.github.io`，默认地址是 `https://用户名.github.io/`。

## 后续修改

| 要修改的内容 | 文件 |
| --- | --- |
| 标题、作者、摘要、方法说明、结果表格 | `dist/index.html` |
| 字体、颜色、布局、手机样式 | `dist/styles.css` |
| 视频对应关系 | `dist/videos.js` |
| 视频播放器和切换交互 | `dist/app.js` |
| 论文和图表 | `dist/assets/` |
| 仿真视频 | `dist/videos/simulation/` |
| 真机视频 | `dist/videos/real/` |

更换视频时，保留原路径和文件名即可；更改名字时同步修改 `videos.js`。空白页面或播放器出错时，先检查路径大小写和文件是否已经提交。

简单文字可以直接在 GitHub 网页点铅笔修改并提交。较多改动可以继续让助手修改仓库，再提交发布。无需每次重新创建网站，网址保持不变。Actions 中保留部署日志；旧版文件也保留在 Git 历史中，需要恢复时以新提交还原即可。

分享用图片地址与 canonical 地址由工作流自动适配 GitHub Pages 实际地址，兼容带仓库子路径的项目页。

## 本地预览

在本目录运行 `python -m http.server 8080 --directory dist`，然后访问 http://localhost:8080 。

## 说明

- 34 个唯一视频文件，38 个展示位置；单个文件均小于 25 MB。
- 原有 ChatGPT Sites 地址与此仓库是两个独立部署。完成迁移后建议以本仓库为日常维护来源，避免两个副本各自修改。
- 页面和视频会随公开网站向访客提供；研究训练代码不在此包内。
- GitHub Pages 官方说明：https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages


## 2026-12-02 内容更新

当前论文来源：工作区 `latex-RAL/manuscript_TASE.pdf`（同名 TeX 核对摘要、表格和图注）。网站的 `dist/assets/paper.pdf` 是该 PDF 的原样副本。

- 标题采用蓝到青绿渐变，页面样式参考 BEE；四个仿真任务与两个真机任务在桌面端同一行展示。
- `dist/assets/robot-platform.webp` 对应论文 Fig. 5（源素材 `image7.png`），置于真机视频之前。
- `simulation-results.webp` 对应源素材 `tase_fig8.png`；`ablation-results.webp` 对应 `image10.png`。
- `pbc-analysis.webp` 对应 `tase_fig9_3x2.png`；`replay-analysis.webp` 对应 `tase_fig10_3x2.png`；`execution-efficiency.webp` 对应 `tase_fig12.png`。
- 真机照片、成功率图与扰动恢复图取自当前论文素材。实验结果保留四个切换页，合成图使用紧凑版式并支持点击放大。
- Citation 在 `dist/index.html` 的 `#citation` 内。标题已填入；作者、年份、arXiv 编号与 URL 保持空白。预印本上线后在此补充即可，复制按钮会自动复制更新后的内容。

修改图表时同步核对图片、表格、图注和分析文字；不要用视频文件名中的成功率替换论文统计。更新后的样式与图片使用版本参数，避免访客继续读取旧缓存。
