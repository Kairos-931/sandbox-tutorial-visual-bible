# 沙盘新手教学视觉圣经

一个公开、可复现的 AI 生图资料库，用来统一《卷王，这次换我收购你》新手教学的剧本、世界观、角色、镜头、提示词和关键帧。

这个仓库解决的不是“让 AI 随便画一张好看的图”，而是让不同的人、不同的模型、不同的时间，都能生成同一套世界里的画面。

## 项目目标

- 为新手教学每一页建立可定位的画面编号。
- 把剧本、人物、视觉规则和完整提示词放在同一个公开仓库。
- 让别人不需要读产品代码，也能在其他设备或其他生图工具上复现画面。
- 让“原来的世界”和“现在的世界”始终使用两套稳定、可辨认的视觉语言。
- 把生成图、参考图、提示词和验收状态一起维护，避免只剩图片没有依据。

## 当前进度

| 范围 | 状态 |
|---|---|
| 权威剧本 v0.8 | 已纳入 `content/script-v0.8.md` |
| 全局视觉规范 | 已纳入 `docs/01-visual-bible.md` |
| 画面编号规则 | 已纳入 `docs/02-location-numbering.md` |
| 序章 A0-1-1 至 A0-9-1 | 9 张关键帧已生成并归档 |
| 第一幕至第九幕 | 尚未开始 |
| Demo 原页面截图 | 待补 |
| 动画、转场和 UI 叠加 | 尚未开始 |

当前图片实际输出为 `1672×941`。如果正式交付要求 `2560×1440`，需要在发布前统一放大或重新输出。

## 画面预览

![A0-2-1 签约室](assets/keyframes/prologue/A0-2-1-old-photograph.png)

更多画面见 `docs/05-prologue-gallery.md`。

## 仓库结构

```text
assets/
  keyframes/       已生成的电影关键帧
  references/      人物、场景和双世界风格参考
  screenshots/     Demo 原页面截图，待补
catalog/           机器可读的场景索引
content/           权威剧本
docs/              视觉圣经、角色、模板、图鉴和路线图
prompts/           逐页完整生图提示词
scripts/           资产校验脚本
```

## 快速开始

1. 先读 `content/script-v0.8.md`，确认这一幕发生了什么。
2. 再读 `docs/01-visual-bible.md` 和 `docs/02-location-numbering.md`。
3. 从 `catalog/prologue.csv` 或 `docs/05-prologue-gallery.md` 找到画面编号。
4. 打开 `prompts/prologue/` 下对应的提示词文件。
5. 按文件中的 Reference stack 顺序附加参考图。
6. 使用任意支持参考图和 16:9 的生图工具生成。
7. 以固定文件名保存到 `assets/keyframes/prologue/`，更新索引和图鉴。
8. 运行 `node scripts/check-assets.mjs`。

## 不可破坏的规则

- 原来的世界：旧照片实物，必须有磨旧相纸边框、折角、褶痕和纸纹。
- 现在的世界：暖雾中色胶片，不使用旧照片边框。
- 同一人物在两个世界中保持脸、年龄、发型和基础服装体系。
- 人物参考图只锁定人物，不复制参考图构图。
- 底图优先留白；金额、合同、通知、台词和经营数据由后期的 HTML/CSS 或图像合成准确叠加。
- 不让模型自由生成可读中文、金额、公司名或乱码。
- 画面编号、文件命名和提示词三处必须互相对应。

## 目录入口

- 视觉规则：`docs/01-visual-bible.md`
- 编号规则：`docs/02-location-numbering.md`
- 人物视觉：`docs/03-characters.md`
- 提示词模板：`docs/04-prompt-template.md`
- 序章图鉴：`docs/05-prologue-gallery.md`
- 生产路线图：`docs/06-production-roadmap.md`
- 序章提示词：`prompts/prologue/`
- 公开前检查：`docs/07-publication-checklist.md`

## 贡献

欢迎补充人物标准照、Demo 页面截图、后续各幕提示词和生成关键帧。提交前请读 `CONTRIBUTING.md`，并确保没有把内部测试报告、账号、密钥或产品代码带进仓库。

## 授权

- 代码和脚本：MIT，见 `LICENSE`
- 剧本、文档、提示词和图片：CC BY-NC-SA 4.0，见 `LICENSE-CONTENT.md`

如果这个仓库要用于商业发行或对外课程，请先确认内容授权范围。
