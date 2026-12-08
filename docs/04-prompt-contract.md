# 提示词契约

每个画面一个 Markdown 文件，文件头使用固定字段，正文保存完整提示词。其他人生图时不需要读产品代码，只需要读这个文件。

`examples/prologue/prompts/` 是参考案例，不是唯一模板。新的画面应复制 `templates/scene-prompt.md`，并遵守本契约。

已定妆的角色以[人物视觉圣经](03-characters.md)的固定 ID、人物设定和参考图为准。定妆 Prompt 用于人物母版；场景 Prompt 复用身份锚点，镜头和世界风格仍按该页设计。

## 文件头

```yaml
---
id: A0-1-1
title: 序章封面 · 被揉皱的 ¥1 收购合同
act: prologue
page: 1
shot: 1
world: past
characters: []
ratio: "2:1"
target_size: "2560x1280"
actual_size: "1672x941"
image: EXTERNAL://examples/prologue/keyframes/A0-1-1-old-photograph.png
status: generated
references:
  - STYLE-PAST-OLDPHOTO
---
```

字段含义：

- `world`：`past`、`present` 或 `neutral`
- `characters`：使用 `docs/03-characters.md` 的固定 ID
- `status`：`planned`、`generated`、`review`、`approved`、`retired`
- `image`：`EXTERNAL://` 开头表示图片不在仓库，只在外部资产库
- `references`：按输入顺序列出 `assets/reference-manifest.csv` 中的 `ref_id`
- `actual_size`：模型实际输出尺寸，不能省略

## 正文结构

```text
Use case: cinematic narrative still
Asset ID: ...
World: ...
Scene: ...
Characters: ...

【剧情任务】
这一页为什么存在，玩家应该记住什么。

【场景与人物】
空间、人物动作、视线和叙事关系。

【镜头与构图】
焦段、机位、主体位置和 UI 留白。

【世界规则】
旧照片实物或暖雾中色胶片。

【文字与 UI】
明确哪些文字不能生成，哪些由后期叠加。

【禁则】
列出最容易跑偏的内容。
```

## 参考图顺序

参考图必须按提示词中的 `Input image 1 / 2 / 3` 顺序附加。不要在生图时才临时找图。

推荐顺序：

1. 人物或场景参考；
2. 世界风格参考；
3. 道具或版式参考。

## 生成要求

- 横构图 `2:1`。
- 目标规格 `2560×1280`；工具输出较小必须在 `actual_size` 记录。
- 底图不生成可读中文、金额、公司名或乱码。
- 人物脸部、手部、合同、手机和关键道具必须可读。
- 画面必须保留后期台词和 UI 的干净空间。

## 验收要求

- 与剧本人物、场景和数字一致；
- 与同幕前后画面保持同一演员、同一空间和同一光线逻辑；
- 旧照片边框只出现在原来的世界；
- UI 文字清晰，不随旧照片做旧；
- 文件名、catalog、prompt 和图片路径四处一致。
