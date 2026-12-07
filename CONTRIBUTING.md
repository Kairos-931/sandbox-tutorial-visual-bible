# Contributing

## 先理解定位

这个仓库的核心是生成协议，不是作品集。提交一张新图前，先确认它是否能让别人复现同样的风格和人物。

## 提交前

- 确认画面编号来自 `docs/02-location-numbering.md`。
- 确认剧情来自 `content/script-v0.8.md`，不要用旧截图或旧版本数字覆盖剧本。
- 确认没有把内部测试报告、账号、密钥、客户数据或产品代码带进来。
- 参考案例放 `examples/`，正式生产资产放 `scenes/`，不要混在一起。
- 全量图片资产放外部资产库；仓库只接受少量、经审批的 `EXAMPLE://` 示例图。
- 历史分镜放 `references/`，不要从历史分镜里恢复旧 prompt 或旧画幅参数。

## 新增一个画面

1. 从 `templates/scene-prompt.md` 复制一份提示词文件。
2. 填入 Asset ID、幕、页面、世界、人物、参考图和目标文件。
3. 按现有模板补全完整提示词。
4. 生成图片，使用约定的文件名。
5. 参考案例更新 `examples/prologue/catalog.csv` 或对应示例索引。
6. 正式生产资产更新 `scenes/` 和对应 catalog/图鉴。
7. 运行 `node scripts/check-assets.mjs`。
8. 提交 Pull Request，并在描述中列出改动编号。

## 修改已有画面

- 先在 prompt 文件中记录修改原因。
- 保留原图或旧版本记录，不要静默覆盖别人正在评审的资产。
- 不改变人物身份、双世界规则和画面编号。
- 如果修改了全局规则，先改 `docs/01-visual-bible.md`，再批量改图片。

## PR 检查清单

- [ ] 编号、文件名、prompt 文件三处一致
- [ ] 参考图顺序已经写入 prompt 文件
- [ ] 原来的世界使用旧照片实物风格
- [ ] 现在的世界没有旧照片边框
- [ ] 底图没有不该出现的可读文字
- [ ] 示例和正式生产资产没有混放
- [ ] 图鉴和 catalog 已更新
- [ ] `node scripts/check-assets.mjs` 通过
