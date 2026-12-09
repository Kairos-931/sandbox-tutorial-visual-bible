# 提示词契约

每个画面一个 Markdown 文件，文件头使用固定字段，正文保存完整提示词。其他人生图时不需要读产品代码，只需要读这个文件。

`examples/prologue/prompts/` 是参考案例，不是唯一模板。新的画面应复制 `templates/scene-prompt.md`，并遵守本契约。

已定妆的角色以[人物视觉圣经](03-characters.md)的固定 ID、人物设定和参考图为准。定妆 Prompt 用于人物母版；场景 Prompt 复用身份锚点，镜头和世界风格仍按该页设计。

## 文件头

```yaml
---
id: A0-1-1
asset_file: A00_MAIN_P01_I01_ART_V00.png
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
- `asset_file`：按[文件名与版本约定](08-file-naming-and-versioning.md)生成的稳定文件名；`id` 只作短图号
- `characters`：使用 `docs/03-characters.md` 的固定 ID
- `status`：`planned`、`generated`、`review`、`approved`、`retired`
- `image`：`EXTERNAL://` 开头表示图片不在仓库，只在外部资产库
- `references`：按输入顺序列出 `assets/reference-manifest.csv` 中的 `ref_id`
- `actual_size`：模型实际输出尺寸，不能省略

## 正文结构

```text
Use case: cinematic narrative still
Asset ID: ...
Asset file: ...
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

同类工卡和岗位资料卡遵循[工卡与岗位资料卡](01-visual-bible.md#工卡与岗位资料卡)。在 `references` 中登记 `UI-PROFILE-A1-3-2` 作为版式参考，与人物定妆参考分开，明确不照抄样张的人物或文字。提示词写清半身像、姓名和右侧角标、教学正文、弱化且与正文左对齐的底注，以及哪些文字用于后期叠加、哪些交互留在页面。缺少样图时按文字规则制作，不另找旧档案模板替代。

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
- 同类工卡和岗位资料卡先读到人物与名字；有底注时，底注和上方正文共用左边线；
- 分支结局的成图、叠字及展示文案只使用剧情名称，不出现作为结局标签的内部编号；
- 文件名、catalog、prompt 和图片路径四处一致。
- 新 prompt 的 `asset_file` 必须符合 `A{幕}_{场景}_P{页}_I{画面}[_{状态}]_{资产}_V{版本}.{扩展名}`。
