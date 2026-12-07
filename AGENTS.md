# Agent 工作约定

这是一个公开仓库。所有写入都必须假定会被外部成员阅读。

项目定位是**一致性生成协议**，不是作品集或截图仓库。核心是让别人用同一套规则在其他模型、其他设备上生成同一套画面。

## 核心、参考与生产资产

- `docs/`：核心规则。包括生成协议、视觉圣经、编号、人物和提示词契约。
- `examples/`：参考案例。序章九页关键帧和提示词属于这里，不是核心资产。
- `examples/image-examples.csv`：仓库内允许保留的图片白名单。
- `scenes/`：正式生产资产。后续每一幕最终确认的提示词和关键帧放这里。
- `assets/reference-manifest.csv`：人物和双世界参考图的逻辑 ID 和外部文件名；全量图片不进仓库，少量受控示例放 `examples/`。
- `templates/`：新画面模板。

如果示例与核心规则冲突，以核心规则为准。

## 内容边界

- 不提交账号、密钥、Cookie、内部测试报告、客户数据、产品源码或未公开经营数据。
- 不把测试脚本的运行日志当作视觉资产。
- 全量图片资产、人物参考图和 Demo 截图保存在外部；仓库只允许少量经审批的 `EXAMPLE://` 示例图。
- 剧本、提示词、参考图和生成图必须来自已确认版本，不凭记忆改写人物或数字。

## 权威来源顺序

1. `docs/00-generation-contract.md`：项目定位和一致性约束。
2. `content/script-v0.8.md`：剧情、人物、台词和经营数字。
3. `docs/01-visual-bible.md`：双世界、色彩、镜头、输出和禁则。
4. `docs/02-location-numbering.md`：画面编号、人物 ID 和沟通格式。
5. `docs/03-characters.md`：人物视觉约束。
6. `docs/04-prompt-contract.md`：prompt 文件必须包含什么。
7. `docs/05-model-agnostic-workflow.md`：跨模型生成流程。
8. `references/storyboard/`：历史分镜参考，只提供叙事和镜头，不提供 prompt 或视觉参数。

发生冲突时，先修规则文档，再改图片或提示词，不反过来。

## 工作流程

新增或修改一个画面时：

1. 先确认画面编号和 Demo 页面。
2. 从 `templates/scene-prompt.md` 创建 prompt 文件。
3. 按 Reference stack 使用参考图。
4. 生成图片。参考案例放 `examples/<act>/`，正式生产放 `scenes/<act>/`。
5. 更新对应的 catalog 和 README/图鉴。
6. 运行 `node scripts/check-assets.mjs`。
7. 在提交说明中写清楚改动的是场景、人物、规则还是示例。

## 画面规则

- 原来的世界必须使用旧照片实物风格。
- 现在的世界必须使用暖雾中色胶片，不使用旧照片边框。
- 不换脸、不擅自改变年龄、发型和固定服装。
- 底图不生成可读中文、金额、公司名或乱码。
- 人物动作服务叙事，不做夸张反派、广告模特或舞台剧表演。
- 16:9 横构图；目标尺寸 `2560×1440`，实际输出尺寸如不同必须记录。

## 文件命名

```text
A{幕}-{页}-{镜头}-{内容}.png
```

例如：

```text
A0-1-1-old-photograph.png
A0-8-1-old-photograph-sky-crack.png
```

同一个编号不能对应两个不同页面。

## 验证

至少执行：

```bash
node scripts/check-assets.mjs
```

如果修改了提示词，还要人工核对：

- Reference stack 是否存在；
- 底图是否保留 UI 留白；
- 旧照片边框是否只出现在原来的世界；
- 画面中是否出现不该出现的可读文字。
