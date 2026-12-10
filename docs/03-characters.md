# 人物视觉圣经

## 通用规则

- 人物 ID 一旦确定，不在不同画面中改名。
- 参考图只锁定人物身份，不复制参考图构图。
- 同一个演员在原来的世界和现在的世界保持脸、年龄、发型和基础服装体系。
- 不用夸张反派、广告模特、动漫角色或舞台剧表演替代真实人物。
- 没有参考图的角色，先生成标准形象，再进入剧情画面；不要在剧情图里临时发明第二套长相。

## 定妆 Prompt 约定

- 标记为「已确认」的定妆 Prompt 和对应参考图是项目标准；用它们重建定妆照，不用其他幕的临时出图替代。
- 生成剧情画面时，引用固定人物 ID 和已确认参考图，沿用脸、年龄、发型、基础服装和气质；不要把定妆照的背景、机位或人像画幅带进剧情画面。
- 参考图按[参考图清单](../assets/reference-manifest.csv)获取。标记为 `external` 的文件由项目所有者提供；没有拿到参考图时，用 Prompt 得到的形象只能作为候选，不能当作原角色母版。
- 暂用参考和候选稿均不等于正式定妆。角色确认后，在这里登记完整 Prompt，并同步参考图 ID、文件名与人物表状态。

## 人物表

| 人物 | ID | 视觉锚点 | 参考状态 |
|---|---|---|---|
| 林晓 | `LINXIAO` | 25 岁中国女性，在线教育创业公司创始人；自然精致的鹅蛋脸，清澈有神的眼睛，长而自然的黑发至胸前、中分微层次；炭灰休闲外衬衫、白色圆领 T 恤、卡其阔腿裤、白色休闲鞋、黑色手表、小银耳钉；温暖、聪明、踏实、真诚、安静坚定 | 定妆已确认；完整设定板：`examples/characters/LINXIAO-standard.png`；生图首图：`examples/characters/LINXIAO-reference-portrait.png` |
| 卷总 | `JUAN` | 中国男性，42–45 岁，教育培训行业连续创业者；长方脸，三七分短发，炭灰西装、黑衬衫、银表；客气但审视，不做礼貌微笑，不做夸张邪笑 | `JUAN-standard.png` 暂用；照片年龄感偏大，未确认最终定妆 |
| 盘盘 | `PANPAN` | 系统精灵；烟灰玻璃球体 + 土星环式薄平面黄铜刻度环，环内缘与球面相切、零厚度；两个横向胶囊形光孔眼睛，无嘴无四肢 | 示例待补（结构已定，见下文） |
| 签单女王 | `ACE` | 约 42 岁中国女性，前 TOP 销售，剪裁利落的浅色或暖灰西装，发型干净，姿态自信；靠能力赢得尊重，不靠夸张强势 | 标准照待补 |
| 暖宝 | `NUANBAO` | 销售 L3，亲和、稳重，擅长客情维护；真实、有生活感，不做甜妹或客服模板 | 标准照待补 |
| 投流哥 | `TOULIU` | 市场 L3，务实、懂数字，关注单价、承接和现金；普通职业男性气质，不做技术宅刻板印象 | 定妆已确认；仓内示例 `examples/characters/TOULIU-portrait-a5-v1.png` |
| 群主 | `QUNZHU` | 运营 L3，手机里有大量社群，观察细致；被低估但不卑微，重点是“留人”而非“卖课” | 定妆已确认；仓内示例 `examples/characters/QUNZHU-portrait-a5-v1.png` |
| 课代表 | `PRODUCT` | 产品 L2，冷静、理性，关注全公司降本和复利；低调专业，不做工程师漫画化 | 标准照待补 |
| 饭局哥 | `BD` | 商务 L2，约 38 岁；圆方脸、眼角有笑纹、微发福；浅暖灰卷袖棉衬衫、深蓝直筒裤；熟络但不油腻 | 定妆已确认；仓内示例 `examples/characters/BD-fanjuge-portrait-v1.png` |
| 林教头 | `TEACHER_LIN` | B 级老师，重视课程价值与尊重，有自己的教育立场；有分量但不老派说教 | 定妆已确认；仓内示例 `examples/characters/TEACHER_LIN-portrait-v1.png` |
| 兜底哥（旧称接盘侠） | `JIEPAN` | 销售 L1，专接别人不要的客户，务实、不挑活；有能力，不做可怜或滑稽角色 | 定妆已确认；仓内示例 `examples/characters/JIEPAN-portrait-v1.png` |
| 外援 | `WAIYUAN` | 销售 L3，来自卷王教育，熟悉卷总打法，能力被低估；不做反派化处理 | 标准照待补 |

## 人物资产文件名

人物形象和定妆单独成一套命名，不挂在任何幕、页上，规则见[文件名与版本约定](08-file-naming-and-versioning.md#5-人物资产ch_)：

```text
CH_{角色ID}[_{视角}]_V{版本}.{扩展名}
```

一个人物有多张参考时用视角区分，例如 `CH_LINXIAO_HEAD_V0.png`、`CH_LINXIAO_FULL_V0.png`。下表「当前文件」是仓库现有的旧名，按旧文件规则保留、不批量改名；新建时按「约定文件名」。

| 人物 | ID | 约定文件名 | 当前文件 |
| --- | --- | --- | --- |
| 林晓 | `LINXIAO` | `CH_LINXIAO_V0.png` | `LINXIAO-standard.png`、`LINXIAO-reference-portrait.png`、`LINXIAO-fullbody.png` |
| 卷总 | `JUAN` | `CH_JUAN_V0.png` | `JUAN-standard.png` |
| 盘盘 | `PANPAN` | `CH_PANPAN_V0.png` | 待补 |
| 签单女王 | `ACE` | `CH_ACE_V0.png` | 待补 |
| 暖宝 | `NUANBAO` | `CH_NUANBAO_V0.png` | 待补 |
| 投流哥 | `TOULIU` | `CH_TOULIU_V0.png` | `TOULIU-portrait-a5-v1.png` |
| 群主 | `QUNZHU` | `CH_QUNZHU_V0.png` | `QUNZHU-portrait-a5-v1.png` |
| 课代表 | `PRODUCT` | `CH_PRODUCT_V0.png` | 待补 |
| 饭局哥 | `BD` | `CH_BD_V0.png` | `BD-fanjuge-portrait-v1.png` |
| 林教头 | `TEACHER_LIN` | `CH_TEACHER_LIN_V0.png` | `TEACHER_LIN-portrait-v1.png` |
| 兜底哥 | `JIEPAN` | `CH_JIEPAN_V0.png` | `JIEPAN-portrait-v1.png` |
| 外援 | `WAIYUAN` | `CH_WAIYUAN_V0.png` | 待补 |

## 林晓（LINXIAO）

### 唯一标准

主角是 **25 岁中国女性**，不是男性，不是中性化短发形象。所有旧提示词中的“中国男性、瘦长脸、短而略乱的黑色头发、深色日常创业者夹克”全部作废。

### 身份

- 年龄：24–30 岁，默认 25 岁。
- 身份：在线教育创业公司创始人，缺乏成熟商业经验。
- 外在目标：重新建立自己的教育公司，改变原来的经营策略，最终让公司净值超过卷王教育。
- 底层信念：好课程才是教育公司的根本；真正有价值的产品、值得信任的团队和长期客户关系，才是公司能持续发展的基础。
- 真正弱点：把专业能力误认为经营能力，缺乏成本意识、市场意识和数据分析能力；习惯自己承担所有事，不善于授权；面对卷总低价竞争时容易焦虑，甚至跟着降价。
- 人物底线：不靠虚假宣传成交，不为了短期利润牺牲课程质量和家长信任，不把员工简单当作可替换的产能。她不是不懂竞争的理想主义者，随着成长会主动争夺人才、市场和客户，也会做出果断的商业决策。

### 固定视觉锚点

- 自然精致的鹅蛋脸，五官柔和但清晰，真实肤色与皮肤质感。
- 长而自然的黑发，至胸前长度，中分、微层次、轻盈柔和。
- 炭灰休闲外衬衫、白色圆领 T 恤、卡其阔腿裤、白色休闲鞋。
- 黑色手表、小银耳钉，整体克制、不浮夸。
- 气质温暖、聪明、踏实、真诚、安静坚定；像真实创业中的普通人，不像广告 CEO 或时尚模特。
- 默认表情：自然微笑、专注思考、认真工作、遇到挑战时的压力、取得进展后的松弛、学习中的好奇、坚定。

### 定妆 Prompt（已确认）

人物参考用 `CHAR-LINXIAO-PORTRAIT`；完整设定板用 `CHAR-LINXIAO-STANDARD`，需要确认全身服装时补 `CHAR-LINXIAO-FULLBODY`。

```text
LINXIAO, a 25-year-old young Chinese female founder, realistic cinematic portrait, ordinary but hardworking entrepreneur, approachable and resilient, natural refined oval face, clear expressive eyes, realistic fair skin texture, soft and gentle facial features, long natural black hair reaching chest length, slightly layered, center-parted with airy softness, consistent facial identity.
She wears a charcoal-gray casual overshirt, plain white crew-neck T-shirt, khaki wide-leg trousers, white casual sneakers, a simple black wristwatch, and subtle small silver earrings.
Her overall temperament is warm, intelligent, grounded, sincere, thoughtful, and quietly determined. She looks like a real startup founder learning through practice, not a glamorous CEO or fashion model.
Default expressions include natural smile, focused thinking, serious working, mild stress under challenge, quiet relief after progress, curiosity while learning, and calm determination.
Style should be realistic, cinematic, life-like, clean, natural, and understated. Maintain visual consistency across all scenes.
Preserve the same face, age, hairstyle, outfit identity, and gentle growth-oriented personality.
She represents growth, entrepreneurship, learning, and persistence — an ordinary young woman trying hard to turn ideas into reality.
```

## 林晓的两个世界

原来的世界和现在的世界不能靠换脸区分。

### 原来的世界

- 眼神更多落在手机、合同、桌面和自己的判断上。
- 姿态有干劲，但对经营链条缺少完整理解。
- 被收购前不提前演成失败者。
- 旧照片风格属于画面，不属于人物皮肤。

### 现在的世界

- 同一个人、同一张脸、同一基础服装体系。
- 姿态更稳定，视线更愿意离开手机、看向团队和目标。
- 不靠金色圣光、英雄站姿或豪华办公室表达重生。

## 饭局哥（BD）

商务 L2，负责教培公司的师资合作与谈判。约 38 岁，圆方脸、脸颊自然饱满、眼角有笑纹，短黑发自然侧梳，身形结实、稍有小肚子。固定穿浅暖灰棉衬衫，领口自然打开、袖子卷到肘下，搭配深蓝直筒裤和素皮带。表情是熟人之间轻微的闭嘴笑，不做油腻或夸张的酒桌形象。

### 定妆 Prompt（已确认）

人物参考 `CHAR-BD-PORTRAIT` 对应仓内示例文件 `examples/characters/BD-fanjuge-portrait-v1.png`；2026-12-08 确认。定妆用竖幅 `4:5`；参考只锁定身份与服装，不能把定妆构图套进剧情页。

```text
Create one vertical 4:5 casting and wardrobe reference portrait for the fictional character 饭局哥 (BD), an approximately 38-year-old Chinese man who handles teacher partnerships for a small education company. He looks like the colleague who arranged the meeting, knows everybody's timetable, and tells you the practical details with understated humor. A rounded-square face with naturally full cheeks, a fairly broad jaw, subtle lines at the corners of the eyes, alert and warm eyes, and natural short black hair brushed loosely to the side, with a matte finish. Medium height implied, solid ordinary build and a slight belly visible in the way his shirt falls. Natural skin texture and a faint, friendly, closed-mouth smile, as if listening to someone he knows. Dress him in a light warm-gray cotton button-down shirt, collar comfortably open, sleeves rolled just below the elbows, softly creased, and dark navy straight-leg trousers with a plain belt. Have him stand comfortably with his arms relaxed, body turned only slightly and face toward camera. Frame from above the hair to mid-thigh so the face, sleeves, torso shape, and trouser color are all clear. Eye-level 60 mm portrait, understated contemporary Chinese drama realism, soft side daylight and gentle fill, a simple warm-neutral gray background, subtle fine film grain, natural midtones and muted color. One person in one image. Keep the expression unforced and the wardrobe workaday. No labels, text, logos, border, collage, visible props, bar setting, flashy jewelry, glamour styling, heavy retouching or exaggerated features.
```

## 投流哥（TOULIU）

市场 L3，负责投流、线索采购和成本判断。约 32 岁，身形偏瘦，日常的微收下颌，深色直眉，短黑发自然侧分，不剃寸头、不留胡须、不戴眼镜。固定穿深靛蓝棉质工作外衫，内搭灰蓝圆领 T 恤，配中炭灰长裤。表情是“账算完了、可以继续说”的克制直接，不做技术宅或夸张精明脸。

### 定妆 Prompt（已确认）

人物参考 `CHAR-TOULIU-PORTRAIT` 对应仓内示例文件 `examples/characters/TOULIU-portrait-a5-v1.png`。定妆用竖幅 `4:5`；参考只锁定身份与服装，不复制定妆构图。

```text
Use case: photorealistic-natural. Produce one vertical 4:5 casting photograph for TOULIU (投流哥), a fictional performance-marketing colleague at a small contemporary Chinese education startup. Chinese man about 32 years old; slim, an everyday slightly tapered jaw with distinctly straight dark eyebrows, alert eyes, short straight black hair in a practical neat side sweep, not a buzz cut, no beard or glasses. An unglamorous indigo-blue cotton work overshirt with flap-free front pockets over a dusty steel-blue crew-neck tee, medium charcoal trousers. Specific recognizability through the dark indigo outer layer, lean angular face and short tidy side-swept hair. He looks like a colleague who checks the arithmetic and has something useful to say: attentive, modest, dryly candid, mouth at rest, a little guarded but not anxious. Single almost frontal eye-level waist-up portrait, whole head plus room at the sides, softly angled shoulders, simple warm neutral studio wall, soft daylight from one side, subdued warm-gray 35mm cinematic grade, natural skin texture, understated ordinary work clothing and natural posture. One person. No props, logos, lettering, watermarks, archival borders, overtly nerdy styling, high fashion, glossy retouching or generated graphic design.
```

## 群主（QUNZHU）

运营 L3，手里有大量家长群，擅长把没成交的客户留下来。约 36 岁，身形中等偏瘦，柔和的长鹅蛋脸、略方的下巴，眼睛略内双、观察力强，短黑发自然侧分带柔和刘海，不留胡须、不戴眼镜。固定穿灰橄榄色针织开衫，内搭米白圆领，配深灰长裤。表情安静、耐心，不做卑微客服或夸张老好人。

### 定妆 Prompt（已确认）

人物参考 `CHAR-QUNZHU-PORTRAIT` 对应仓内示例文件 `examples/characters/QUNZHU-portrait-a5-v1.png`。定妆用竖幅 `4:5`；参考只锁定身份与服装，不复制定妆构图。

```text
Use case: photorealistic-natural. One vertical 4:5 casting and wardrobe reference photograph for QUNZHU (群主), the fictional level-3 parent-community operator in a contemporary Chinese education startup. Identifiable as a quietly attentive real colleague, not a polished corporate actor. Chinese man, about 36, lean-to-medium everyday build; a softly long oval face with a gently squared chin, slightly hooded observant eyes, natural brows, and short black hair with a soft matte fringe brushed loosely to his left. Clean-shaven, no glasses. Give him a particular, repeatable look: muted olive-gray textured cotton knit cardigan with comfortably open neck over a plain oatmeal crew-neck shirt and dark slate trousers. He has a relaxed seated or standing posture and a settled, almost amused gaze, lips softly closed. He is calm because he is good at listening, not because he is idle. Three-quarter upper-body studio framing, entire hairline and shoulders in frame, eyes toward the camera without a staged smile, unobstructed face and both wardrobe layers. Plain warm-gray back wall, soft lateral window daylight, natural pores and fabric, fine restrained 35mm grain, contemporary Chinese film realism, true midtones, true skin. One person in one image. No props, logos, words, watermark, archival paper border, glamour lighting, retouching, caricature or conspicuous accessories.
```

## 林教头（TEACHER_LIN）

B 级老师，教少儿编程和数学思维，重视课程价值与尊重，有自己的教育立场。约 46 岁，微方的鹅蛋脸，眼神稳定温和，短黑发整洁、鬓角有少量灰，自然肤色，身形偏瘦但结实。固定穿深灰蓝翻领休闲外套，内搭浅灰圆领针织，干净、克制、有分量，不做老派说教或夸张严师。

### 定妆 Prompt（已确认）

人物参考 `CHAR-TEACHER-LIN-PORTRAIT` 对应仓内示例文件 `examples/characters/TEACHER_LIN-portrait-v1.png`。定妆用竖幅 `4:5`；参考只锁定身份与服装，不复制定妆构图。

```text
Create one vertical 4:5 casting reference for the fictional character 林教头 (TEACHER_LIN), an approximately 46-year-old Chinese male teacher who teaches children's coding and mathematical thinking. He has the presence of someone who cares about his work and expects a serious agreement. Natural slightly angular oval face, clear steady eyes with a little quiet warmth, short neat black hair with subtle gray at the temples, natural skin texture, clean shaven and a lean-to-average build. His expression is composed, alert and mildly approachable, mouth at rest, with dignity and an independent point of view. Dress him in a practical dark slate-blue casual jacket with a simple fold collar and unobtrusive buttons over a plain light gray crew-neck knit top. Show his hair, face and upper torso clearly in a single waist-up portrait, almost frontal with a slight turn through the shoulders, relaxed stance. Soft lateral daylight, neutral pale gray studio background, subdued warm-gray midtones, natural pigmentation, realistic contemporary Chinese cinema still, fine film grain, 60–75 mm eye-level portrait. Natural materials and unforced posture. No writing, glyphs, teaching props, eyewear, jewelry, badges, branding, paper borders, collage, power pose or heavy retouching.
```

## 兜底哥（JIEPAN，旧称接盘侠）

销售 L1，专接别人不要的客户，务实、不挑活，有能力但不做可怜或滑稽角色。约 31 岁，方圆脸、下巴略收，眉骨自然、眼神稳定，短黑发略偏分、两侧修短，不留胡须、不戴眼镜。固定穿浅水洗蓝工作外衫，袖子卷到前臂，内搭陶土灰圆领，配深色长裤和极简深色表带。表情平静、可靠，不做销售海报式笑容。

### 定妆 Prompt（已确认）

人物参考 `CHAR-JIEPAN-PORTRAIT` 对应仓内示例文件 `examples/characters/JIEPAN-portrait-v1.png`。定妆用竖幅 `4:5`；参考只锁定身份与服装，不复制定妆构图。

```text
Use case: photorealistic-natural. One 4:5 vertical casting reference named JIEPAN, the fictional young Chinese education sales colleague called 兜底哥, about 31 years old. Contemporary Chinese realism, likable without trying to perform cheerfulness: a square-oval face that tapers at the chin, a softly appreciable nose bridge, small smile lines near steady bright eyes, lean-to-average build, natural warm midtone skin, short slightly wavy black hair with a slightly off-center part and the low sides neatly trimmed, no glasses or facial hair. Wardrobe stays recognizable: light washed slate-blue cotton work overshirt, rolled forearms over a plain clay-taupe crewneck, simple dark stone trousers, one very plain dark miniature canvas watch strap. Unforced direct gaze and calm attentive posture, mouth naturally neutral with a very slight friendly expression; not a sales poster, not a clown, not listless. Waist-up at eye level, slightly turned shoulders, soft neutral morning light from the left on a simple gray-beige wall, medium fine grain, realistic body and fabric texture, not airbrushed. Only one person; no words, badges, watermark, product, logos, borders or gestures.
```

## 卷总

卷总不是“有钱的反派”，而是一套曾经有效、并且他自己真心相信的打法。

**基本设定**

- 年龄：42–45 岁。
- 身份：卷王教育老板，教育培训行业连续创业者。
- 起家方式：标准化课程、密集投放、低价扩张；不是靠一门好课，是靠一套可复制的生意。
- 外在目标：抢占市场、压缩成本、快速并购小机构。
- 底层信念：用户先看价格，人才先看报价，公司最后只看谁活得久。
- 真正弱点：把所有人都当成可替换的产能，因此理解不了忠诚、课程价值和长期客户关系的复利。
- 人物底线：不洗白、不补悲惨前史。他不需要被理解成好人，只需要让观众相信这套打法曾经有效。

**表演与视觉**

- 不做礼貌微笑，不做夸张邪笑；客气是表面的，审视是底色。
- 不需要雪茄、金链、油头、金牙或金钱散落。
- 他的压迫感来自平静、身体后靠、语速不快，以及“不值得解释”的态度。
- 服装固定为炭灰西装、黑衬衫、银表；签约室、人才市场和终局保持同一套视觉识别。
- 42–45 岁意味着他还在亲自打仗，不是退居幕后的老派资本：体型可以发福，但动作不能迟钝。

**当前视觉基准（暂定）**

- 采用 2026-12-07 的“正常中年发福、加胖 1/8”版本，已替换 `examples/characters/JUAN-standard.png`。
- 该版年龄感仍偏 48–50；若最终锁定 42–45，需要重新出标准照，不能直接沿用。
- 表情基线：闭唇、嘴角水平、不笑；上眼睑略沉、眉骨有一点重量、下巴略抬。

**写作约束**

- 他说的每句话都应该像已经算过：先给方案，再给价格，让你觉得是自己选的。
- 他不提高音量、不骂人；侮辱用陈述句完成。
- 他不理解“留下来的人”为什么值钱，这必须是他每次判断失误的同一个根。

## 盘盘

盘盘是一个**坏掉的操盘仪表**，不是通用 AI 助手球，也不是萌宠。

**形体**

- 直径约 14 厘米的悬浮球体，烟灰色半透明玻璃，内部一团克制的暖白体积光。
- 正面两个横向胶囊形光孔作为眼睛：均匀柔和发光，不设瞳孔、高光点或聚焦亮核；没有嘴、没有四肢、没有人形轮廓。

**环（核心识别）**

- 一圈细黄铜环，像土星环：**极薄的平面圆环片，零厚度**，没有外圆柱壁。
- 环的内孔半径等于球体在该高度的半径，内缘与球面完全相切、直接没入球面，没有缝隙。
- 环宽约为球径的 5–7%：14 厘米球体对应环宽约 0.8–1 厘米。
- 刻度刻在环的上表面，不在侧壁上；环上保留一个小缺口。
- 环面接近水平，前缘只抬高约 10–15 度，呈很扁的横椭圆；不做大角度倾斜、不竖立、不侧倾。

**颜色状态**

- 冷白：系统态，默认。
- 暖黄铜：伙伴态，第一次明显出现于第七幕。
- 琥珀：预警、超载。
- 暗红：破产、失败。
- 熄光：沉默；环仍在，但停转。

**环姿态的两个状态**

- 横环：系统态。环面水平、前缘抬 10–15°，用于待机、报数、结算。
- 斜环：情绪态。环面绕前后轴侧倾 15–25°、左高右低，用于对话、迟疑、认可、沉默。

**状态组合**

| 状态 | 环 | 颜色 | 用途 |
|---|---|---|---|
| 待机 | 横环 | 青蓝 | 默认、报数、系统提示 |
| 对话 | 斜环 | 青蓝 | 底部对白头像、讲解 |
| 成长 | 横环 | 青绿 | 升级、培训、解锁 |
| 认可 | 横环 | 暖黄铜 | 第七幕第一次真心认可 |
| 伙伴 | 斜环 | 暖黄铜 | 第五至七幕的日常陪伴 |
| 预警 | 斜环 | 琥珀 | 超载、现金告急 |
| 失败 | 横环 | 暗红 | 破产、坏结局 |
| 沉默 | 斜环 | 灰白熄光 | 第九幕幕尾 |

**禁止**

- 不要圆柱环、金属箍、宽盘沿、浅碗、托盘、内凹盘面。
- 不要竖立光环、行星感特效、霓虹、全息、能量粒子。
- 不要四肢、嘴巴、人脸、通用 AI 助手球。

## 新增人物标准照

新增角色前，先完成：

1. 中文姓名与固定 ID；
2. 身份、年龄段和岗位；
3. 固定发型、服装和道具；
4. 两个世界的状态差异；
5. 一张正面标准照和一张半身工作照；
6. 确认后在本文件登记完整定妆 Prompt 和现行参考，更新[参考图清单](../assets/reference-manifest.csv)，再进入剧情画面。
