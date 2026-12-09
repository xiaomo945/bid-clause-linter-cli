# bid-clause-linter-cli (标盾纯文本实质性条款预检开源 CLI · MIT)

> 零外部依赖、纯本地读取文本的招投标 `★` / `▲` / `废标` 强制条款响应度预检命令行工具，100% 离线运行于终端或 CI/CD 流水线。

## 快速使用

```bash
# 免安装直接通过 npx 从 GitHub 运行（零依赖 / 纯本地离线）：
npx -y github:xiaomo945/bid-clause-linter-cli --tender tender.txt --bid bid.txt
# 或本地源码运行 / 输出结构化 JSON 便于脚本/CI 判断：
node ./bin/bid-clause-linter.mjs --tender tender.txt --bid bid.txt --json
```

## 开源范围说明 vs 企业完整版（标盾 BidGuard Local）

- 本 MIT 仓库仅开放**只读纯文本 `★/▲/废标` 条款关键词覆核规则**，不含商业敏感的 Word `.docx` 深层 XML 脱敏与团队工具链。
- 需要 **Word `.docx` / PDF 暗标隐藏作者/公司/批注修订一键清洗、图片 EXIF 抹除、双标书防串标查重、签字复核报告导出，或需要企业 5 机团队授权与建行对公转账直开正规数电企业发票（¥299/年）**：
  - 官网入口：<https://biaodun.useaitools.cn/>
  - 企业对公采购与数电发票中心：<https://useaitools.cn/#corporate-procurement>（河北雄安飞翔的河马科技有限公司出品）
  - 同系列开源生态：[票盾开源发票查重 CLI](https://github.com/xiaomo945/fapiao-dedup-audit-cli) · [WordPress `/llms.txt` GEO 插件](https://github.com/xiaomo945/useaitools-llms-txt-geo) · [KDP Preflight MCP](https://github.com/xiaomo945/kdp-preflight-mcp) · [EU AI Act Article 50 图像溯源检测](https://useaiimage.com/article-50-ai-provenance/)
