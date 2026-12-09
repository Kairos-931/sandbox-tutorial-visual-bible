---
source: 教学剧本 v0.8 序章 + 当前 Demo 15 页
source_date: 2026-12-07
status: design-draft
canvas: 2560x1280
ratio: "2:1"
---

# 序章 · 逐页图像设计 v2

## 0. 这次改什么

旧版是 9 张关键帧，当前 Demo 序章实际有 15 页。v2 不再按旧 9 张图硬套，而是按 Demo 的 15 页逐页设计：

- 9 页需要生成图像；
- 4 页是数据/规则 UI，保持 DOM，不生成图；
- 1 页是晕眩转场，优先用 CSS；
- 1 页是结尾钩子，排版优先，可选一张空办公室底图。

图像只负责空间、人物、光线和物件。对白、金额、表格、按钮、世界线标签全部由 DOM 叠加。

## 1. 画布与红框安全区

- 生成画布：`2560×1280`，`2:1`。
- 实际舞台约为 `1.94:1`，因此重要内容放在中心安全区，不贴边。
- 左上 `22% × 10%` 留给世界线徽章，不放脸、手、合同关键文字。
- 底部 `8%` 不放关键细节，避免贴近对白区。
- 左右各 `6%` 视为可裁切区。
- 图内只允许 1–3 个极短的数字或词，例如 `¥1`、`500,000`、`2,999`；其余文字全部 DOM。
- 原来的世界：低饱和暖灰、冷窗光、钨丝灯、旧照片式褪色；不要金色圣光。
- 现在的世界：冷蓝灰清晨、空气干净、光线有方向；不要豪华总部和重生特效。
- 林晓固定为 25 岁女性，长黑发中分，炭灰外衬衫、白 T 恤、卡其阔腿裤、白鞋、黑表、小银耳钉。

### 1.1 原来的世界统一载体（强制）

所有 `past` 页面最终都必须是一张**旧照片实物**，不是普通电影截图。基础 prompt 之后统一追加：

```text
Present the entire frame as a physical old photograph lying on a dark surface: worn warm-white photo-paper border with slightly rounded corners, one soft crease and two fine hairline folds, visible paper fiber and faded cool-gray color, a thin shadow under the paper edge. The photograph is the whole 2:1 image; do not add a second frame inside it. Keep the physical wear subtle so faces and key props stay readable.
```

边框和纸纹不能压过人物脸部、合同、手机等关键信息；顶部和底部仍遵守安全区规则。

## 2. 十五页总表

| 页 | Demo key | 页面类型 | 这一页的主要表达 | 图像层 |
|---|---|---|---|---|
| 01 | `cover` | 封面 | 公司被 ¥1 收走 | 可选封面底图 |
| 02 | `deal1` | 叙事 | 卷总松，林晓绷；权力不对等 | 背景 plate |
| 03 | `origin` | 叙事 | 50 万到账，第一次拥有自己的办公室 | 背景 plate |
| 04 | `rivalAds` | 叙事 | 被卷王的信息流包围 | 背景 plate |
| 05 | `pastTimeline` | 数据 | 六周逐周归零 | DOM，不生图 |
| 06 | `pastReport` | 数据 | 卖得越多，亏得越多 | DOM，不生图 |
| 07 | `moment0` | 叙事 | 招牌被摘，团队和家长都走了 | 背景 plate |
| 08 | `crack` | 叙事 | 天台上安静的异常 | 整幅图 |
| 09 | `pull` | 叙事 | 被裂缝强行带走 | 整幅图 |
| 10 | `dizzy` | 转场 | 意识断片 | CSS / 可选抽象图 |
| 11 | `rebirth` | 叙事 | 陌生出租屋醒来，盘盘出现 | 背景 plate |
| 12 | `system` | 规则 | 50 万、24 周、净值、破产线 | DOM，不生图 |
| 13 | `newco` | 叙事 | 空办公室，一切重新开始 | 整幅图 |
| 14 | `card` | 任务 | 卷总破防清单 8 格 | DOM，不生图 |
| 15 | `hook0` | 结尾 | 一个人开不了公司 | 排版优先，可选底图 |

## 3. 逐页设计

### 01 · 封面 `cover`

**作用**：第一眼只记住“¥1 收走公司”。

**画面**：俯拍一张被揉皱又摊平的收购协议，压在深色木桌上。纸角翘起，折痕吃光，金额栏留白。旁边一支廉价黑色签字笔。没有人物、没有手。

**构图**：协议占右下三分之一；左上大面积暗部留标题；一束窄暖光从右上斜切纸面；空气里有细尘。

**DOM**：`¥1` 标题、副标题、开始按钮。不要把标题画进图。

**Prompt**

```text
Top-down cinematic still of a crumpled A4 acquisition contract on a dark wooden desk, one corner lifted, deep creases catching a narrow warm desk lamp, the amount line left blank, a cheap black pen lying parallel, no hands, no people. The paper occupies the lower-right third, large dark negative space in the upper-left for a title overlay. Cold gray-blue shadows, one warm practical highlight, dust visible in the light. 2:1 horizontal composition, 2560x1280, realistic photography, fine 35mm grain, Chinese office in the 2020s. No text, no logos, no watermark, no UI, no caption. Keep the top-left 22% x 10% clear for an overlay badge.
```

### 02 · 签约室 `deal1`

**作用**：不是谈判，是宣判。主动权完全在卷总手里。

**画面**：普通中国教育公司的签约室，浅木长桌、百叶窗、黑皮椅、一盆绿植。卷总坐在远端，身体后靠，头微抬，转着笔，不笑。林晓只在左下前景出现肩部和握笔的手，头部不入画，避免占用左上世界线徽章区。

**构图**：50mm 过肩中景，卷总在中上偏右；桌面中央留空，给 DOM 合同卡；林晓前景轻微虚化。

**DOM**：合同卡 `收购协议 / 甲方 / 乙方 / 收购价 ¥1`、角色名牌、世界线标签。

**连续性**：同一张长桌、同一把椅子、同一扇百叶窗，终局反向收购必须复用。

**Prompt**

```text
Wide 2:1 cinematic still inside an ordinary Chinese education company signing room at night. JUAN, a Chinese man around 45 with a long rectangular face, side-parted short black hair, charcoal suit, black shirt and silver watch, sits at the far side of a long light-wood meeting table, leaning back, head slightly raised, cold appraising gaze, no smile, a pen held loosely between his fingers. In the near-left foreground only the shoulder, side of the head and right hand of LINXIAO are visible, slightly out of focus: a 25-year-old Chinese female founder with long center-parted black hair, charcoal-gray casual overshirt and white crew-neck T-shirt. The center of the table is empty, with clean negative space for a contract card overlay. Window blinds and one plant in the background. 50mm over-the-shoulder medium shot, eye level slightly low. Old-world low saturation, warm gray, cold window light, dim tungsten practical. No contract text, no logos, no UI, no watermark. Keep the top-left badge area clear; keep the bottom 8% free of critical detail.
```

### 03 · 第 1 周 · 办公室起点 `origin`

**作用**：第一次拥有自己的公司，有干劲但并不成熟。

**画面**：周一早上，小办公室刚租下。林晓站在中部偏左，一手手机、一手钥匙，目光从手机转向办公室。白墙、玻璃门、空白招牌位、纸箱、简单木桌、显示器、课程资料。晨光从玻璃门进来，空气有浮尘。

**构图**：35mm 中全景，人物左三分之一；右侧留出银行短信叠加区；不要让她看起来已经成功。

**DOM**：`银行通知 · 09:00 / +¥500,000 / 创业扶持贷款已到账`、世界线标签。

**Prompt**

```text
Wide 2:1 cinematic still, early Monday morning in a small newly rented education office in a Chinese city. LINXIAO, a 25-year-old Chinese female founder with long center-parted black hair, charcoal-gray casual overshirt, plain white crew-neck T-shirt, khaki wide-leg trousers, white sneakers, black wristwatch and small silver earrings, stands center-left holding a phone in one hand and keys in the other, looking from the phone toward the empty office. She is hopeful but not triumphant, like a real first-time founder. Behind her: a bare white wall, a glass door with a blank sign area, moving boxes, a simple wooden desk, a monitor and stacked course papers. Morning daylight through the glass door, dust in the air. Keep the right third clean and slightly darker for a bank-notification overlay. 35mm medium-wide, eye level. Old-world low saturation, warm gray, no golden glow. No text, no logos, no UI, no watermark.
```

### 04 · 卷王信息流 `rivalAds`

**作用**：压迫感来自“到处都是他”，不是来自一个反派站在面前。

**画面**：夜里小办公室几乎全暗。林晓坐在桌前，手机在中央偏右，屏幕留空给信息流叠加；她的脸被屏幕冷光照亮，表情是不以为然和轻微烦躁。显示器关闭，纸箱和资料在阴影里。

**构图**：35mm 中景，林晓在左三分之一；手机和 feed 叠加区在中央偏右；玻璃和黑屏上出现冷色矩形反光，暗示“被信息流包围”，不要真的悬浮广告。

**DOM**：手机信息流、卷总头像、广告文案、世界线标签。

**Prompt**

```text
Wide 2:1 cinematic still at night in a small Chinese education startup office. LINXIAO, a 25-year-old Chinese female founder with long center-parted black hair, charcoal-gray casual overshirt and plain white crew-neck T-shirt, sits at a wooden desk, her face lit from below-right by a phone screen, tired and unconvinced. The phone is at center-right but its screen is dark and blank for a feed overlay. The office is almost dark: monitor off, papers and moving boxes in shadow, cold rectangular reflections on the glass and dark monitor suggesting an endless feed without literal floating ads. 35mm medium shot, left third for her face, center-right clean for the phone overlay. Old-world cold gray-blue, deep shadows, no neon, no text, no logos, no UI.
```

### 05 · 六周账本 `pastTimeline`

**不生图**。数据必须可核验：周次、事件、现金曲线、破产点全部由 DOM 绘制。背景只允许极暗的纸张或桌面纹理，不能压过数据。

### 06 · 第 3 周结算 `pastReport`

**不生图**。收入、线索、成交、成本、工资、利润必须由 DOM 表格绘制。不要用生成图承载数字。

### 07 · 卷总朋友圈 `moment0`

**作用**：公司被收走之后，连招牌都被摘下来；团队和家长跟着公司走了。

**画面**：夜晚小办公室玻璃门外，招牌已经被摘下靠在墙边，字牌区域留白。两名普通工人收工具离开。林晓站在左侧边缘，拿着手机，沉默，不哭闹。画面中右留出朋友圈卡片的叠加区。

**构图**：35mm 中全景，招牌和工人占中左，林晓在左边缘，中右暗而干净给社交卡片。

**DOM**：卷总朋友圈、头像、配图框、点赞评论、世界线标签。

**Prompt**

```text
Wide 2:1 cinematic still outside a small Chinese education company glass door at night. The company sign has just been removed and leans against the wall, its lettering area blank. Two ordinary workers in plain clothes move away with tools. LINXIAO, a 25-year-old Chinese female founder with long center-parted black hair, charcoal-gray casual overshirt and white crew-neck T-shirt, stands at the left edge holding a phone, silent, not crying, not grabbing the sign. The center-right of the frame is kept dark and uncluttered for a social-media card overlay. Cold streetlight and a weak interior light, quiet humiliation, no rain, no crowd. 35mm medium-wide. Old-world desaturated gray, no text, no logos, no UI, no watermark.
```

### 08 · 天台裂缝 `crack`

**作用**：失败之后，穿越入口安静地出现。

**画面**：夜晚写字楼天台，水泥围栏、旧通风设备、远处城市灯。林晓在左下，背对镜头，身形小。天空中央偏右，两侧云层在一道窄长的裂隙旁微微错开。冷白光从深处透出，照亮缝里的薄雾与云缘，两端淡入夜空。旧相纸的折痕和磨损留在画面边缘，空中的裂隙避免纸边、纤维和闪电分叉。

**构图**：24mm 广角低机位，裂缝主导上方，人物在下方形成尺度对照；左上留给世界线徽章。

**DOM**：旁白、世界线标签。

**Prompt**

```text
Wide 2:1 cinematic still on a city rooftop at night. LINXIAO, a 25-year-old Chinese female founder with long center-parted black hair and a charcoal-gray casual overshirt, stands small at the lower left, back to camera, looking up. Slightly right of center, two layers of blue-gray clouds offset around one narrow vertical spatial fissure. Receding mist inside the gap carries soft blue-white light. The ends of the gap taper into the sky, well above the skyline. Keep its edges atmospheric and translucent, with no curled flaps, fibers, branching lightning, sparks or circular portal. Rooftop water tanks, concrete parapet and distant city lights in quiet nighttime exposure. 24mm wide angle, low camera. Old-world faded cool gray-blue, with worn photo paper and corner folds on the outer frame. Keep the top-left badge area clear. No text, UI or watermark.
```

### 09 · 被裂缝吸走 `pull`

**作用**：被强行带走，没有选择。

**画面**：同一座天台，裂缝张开成竖立光门。林晓离地，身体后仰，手臂本能张开，头发和外衬衫被风向上拉。合同纸、课程资料和灰尘形成上升螺旋。画面底部开始被冷白过曝吞掉。

**构图**：低机位中景，人物中心偏下，光门在上方；保留天台地面让超现实事件发生在真实空间。

**DOM**：旁白、世界线标签。

**Prompt**

```text
Wide 2:1 cinematic still, same city rooftop at night, the vertical tear now torn wide open into a standing gate of cold white light. LINXIAO, a 25-year-old Chinese female founder with long center-parted black hair, charcoal-gray casual overshirt and white crew-neck T-shirt, is lifted off the ground at center-lower, body arched back, arms out, hair and shirt pulled upward. Loose contract papers, course sheets and dust spiral up toward the light. The bottom edge of the frame begins to blow out to white. Keep her face readable; no monster, no tentacles, no explosion. 24mm low angle, strong upward diagonal. Old-world cold gray-blue with blown white highlights, no text, no logos, no UI.
```

### 10 · 晕眩 `dizzy`

**优先 CSS**：近黑底，同心冷蓝圆环从中心偏右扩散，中心一点暖白光斑，轻微 RGB 分离和慢速旋转。不要人物、不要物件。只有做视频或需要更强质感时才生成抽象底图。

### 11 · 出租屋醒来 `rebirth`

**作用**：陌生世界醒来，盘盘第一次出现。

**画面**：清晨廉价出租屋，窄床、泛黄百叶帘、冷白天光斜切床单。林晓半坐起，只露侧脸和手臂，长黑发散落。枕边旧手机亮着，屏幕留空。手机右上方留出盘盘悬浮的叠加区。

**构图**：35mm 中全景，人物偏左；手机在中下；中右上方干净给盘盘。

**DOM**：盘盘、手机时间、世界线标签、对白。

**Prompt**

```text
Wide 2:1 cinematic still, early morning in a strange small rental apartment in a Chinese city. LINXIAO, a 25-year-old Chinese female founder with long center-parted black hair and a plain white crew-neck T-shirt, half-sits on a narrow bed at the left, only her side face and arm visible, hair loose. Her old phone glows on the pillow at center-lower, its screen blank. A low window with yellowed blinds casts cold morning light across the bed. The space above the phone on the right is left empty for a floating system-companion overlay. Real cheap rental room, not a sci-fi lab. 35mm medium-wide, slightly high angle. Present-world cool blue-gray, clean air, quiet, no text, no logos, no UI.
```

### 12 · 规则四卡 `system`

**不生图**。`50 万 / 24 周 / 净值 / 破产线` 必须由 DOM 金边卡绘制，保证清晰和可核验。

### 13 · 空办公室 `newco`

**作用**：一切重新开始，空间是空的，但可以被组织。

**画面**：现在世界的空办公室。白墙占上半幅，一张简单木桌、黑屏显示器、歪着的转椅、插线板、右侧三个纸箱，最上面敞口。门缝一道细光切过地板，空气有浮尘。没有人物。

**构图**：35mm 广角，白墙、桌面、纸箱形成清晰空间关系；留白占六成以上。

**DOM**：旁白、世界线标签。

**Prompt**

```text
Wide 2:1 cinematic still inside an empty newly rented office in the present world. A bare white wall fills the upper half; one simple wooden desk with a black monitor, a slightly tilted office chair, a power strip, and three cardboard boxes at the right corner, the top one open. A thin line of light under the door cuts across the floor, dust in the air. No people. The room feels empty but organizable, not abandoned. 35mm wide, eye level. Present-world cool neutral gray-blue, soft morning light, no golden glow, no text, no logos, no UI.
```

### 14 · 卷总破防清单 `card`

**不生图**。8 格任务卡、进度、锁定/解锁状态全部 DOM。背景只允许极暗的金属或纸面纹理，不影响文字。

### 15 · 结尾钩子 `hook0`

**排版优先**。可复用 `newco` 的空办公室底图，压暗后在中央放结尾句。不要另外生成一张有人物的大图；这一页的主角是那句“一个人开不了公司”。

## 4. 连续性与参考

- 林晓：`CHAR-LINXIAO-PORTRAIT` + `CHAR-LINXIAO-FULLBODY`
- 卷总：`CHAR-JUAN-STANDARD`、`CHAR-JUAN-SIGNING-ROOM`
- 旧照片材质：只参考 `STYLE-PAST-OLDPHOTO` 的纸纹和褪色，不参考其中的人物
- 现在的世界：`STYLE-PRESENT-WARMFILM`
- 旧关键帧：仅参考构图、光线和 UI 留白，不作为人物参考

## 5. 生成顺序

1. 先出 02 签约室、03 办公室、08 天台三张，锁定人物、空间和光线。
2. 再出 04 信息流、07 朋友圈、09 被吸走，确认旧世界连续性。
3. 再出 11 出租屋、13 空办公室，确认新世界。
4. 最后出 01 封面；它只负责气质，不承担人物一致性。

### 5.1 已生成锚点（2026-12-07）

工具实际输出 `1774×887`（严格 2:1），正式交付按 `2560×1280` 统一放大或重出。

例外：`A0-1-1` 按用户确认为历史已认可版本，直接沿用原图，不再重生成；该图为 `1672×941`（16:9），展示时只做安全区裁切，不重画。

待重做：`A0-2-1` 的卷总形象不符合当前设定，用户明确本轮先不重构，保持现状待后续统一处理。

| 页 | 文件 | 用途 |
|---|---|---|
| 01 `cover` | `examples/prologue/keyframes-v2/A0-1-1-cover.png` | 沿用历史已认可封面：收购合同 + `¥1` + 底部文案；1672×941 旧画幅，展示时按安全区裁切 |
| 02 `deal1` | `examples/prologue/keyframes-v2/A0-2-1-deal1.png` | 锁定签约室、卷总表演、林晓前景只露肩手 |
| 03 `origin` | `examples/prologue/keyframes-v2/A0-3-1-origin.png` | 锁定女性林晓、旧照片边框、右侧银行通知留白 |
| 04 `rivalAds` | `examples/prologue/keyframes-v2/A0-4-1-rival-ads.png` | 夜间办公室，手机屏幕留白给信息流 |
| 07 `moment0` | `examples/prologue/keyframes-v2/A0-7-1-moment0.png` | 摘牌与工人离场，右侧留朋友圈卡片区 |
| 08 `crack` | `examples/prologue/keyframes-v2/A0-8-1-crack.png` | 历史构图参考。裂缝造型以第 08 页新描述为准 |
| 09 `pull` | `examples/prologue/keyframes-v2/A0-9-1-pull.png` | 被光门强行拉起，人物惊恐而非升华 |
| 11 `rebirth` | `examples/prologue/keyframes-v2/A0-11-1-rebirth.png` | 出租屋醒来，右上留给盘盘 |
| 13 `newco` | `examples/prologue/keyframes-v2/A0-13-1-newco.png` | 空办公室，作为结尾钩子的可复用底图 |

## 6. 验收

- [ ] 红框内没有底部对白
- [ ] 左上世界线徽章区干净
- [ ] 人物脸、发型、服装与 LINXIAO 母版一致
- [ ] 卷总与 JUAN 标准一致
- [ ] 旧世界低饱和暖灰，新世界冷蓝灰，没有混色
- [ ] 图内没有可读中文、金额、表格或乱码
- [ ] 关键道具不被裁切
- [ ] 2:1 画幅，中心安全区完整
