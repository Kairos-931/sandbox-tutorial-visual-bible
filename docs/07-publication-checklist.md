# 公开前检查

## 内容权利

- [ ] 剧本和人物设定由项目所有者确认可以公开。
- [ ] 生成图片、角色参考图和 Demo 截图的公开范围已确认。
- [ ] 没有使用未经授权的第三方图片、字体或品牌素材。

## 隐私与安全

- [ ] 不包含账号、密钥、Cookie、Token。
- [ ] 不包含真实客户、员工、家长或合作方隐私。
- [ ] 不包含内部测试报告、服务器地址、数据库或产品源码。
- [ ] 截图没有露出控制台、测试面板或后台地址。

## 可复现性

- [ ] 每个已发布图片都有对应 prompt 文件。
- [ ] Reference stack 顺序完整。
- [ ] 全量图片未提交到仓库；少量 `EXAMPLE://` 示例已审批并记录。
- [ ] catalog 与图片、prompt 路径一致。
- [ ] 新文件的 `asset_file` 符合[文件名与版本约定](08-file-naming-and-versioning.md)，状态和版本没有混用。
- [ ] `node scripts/check-assets.mjs` 通过。
- [ ] 实际输出尺寸和是否达到 2 倍图已记录。

## GitHub 设置

- [ ] 仓库确认为 Public。
- [ ] README 说明项目目标、使用方式和授权。
- [ ] 仓库 topics 已填写。
- [ ] GitHub Actions 校验通过。
- [ ] Issues 和 Pull Requests 已开启。
