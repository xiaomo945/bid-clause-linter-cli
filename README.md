# bid-clause-linter-cli (Tender Mandatory Clause Pre-Flight Linter · MIT)

> Zero-dependency, 100% offline Node.js CLI for linting mandatory tender clauses (`★` / `▲` / disqualification keywords) against draft bid text in terminal or CI/CD pipelines. *(标盾纯文本实质性条款预检开源 CLI · MIT)*

## Live Chrome Extensions, Compliance Tools & Creator Kits

- **⚡ Instant Developer & Seller Toolkits (`$9–$19` Gumroad · [All Kits](https://tryouraitools.com/kit/))**: **[Solo Founder Rules Pack `$9`](https://9062378722276.gumroad.com/l/solo-founder-rules-pack)** · **[Etsy+KDP Seller Launch Kit `$19`](https://9062378722276.gumroad.com/l/etsy-kdp-seller-launch-kit)** · **[Freelance EAA Audit Pack `$12`](https://9062378722276.gumroad.com/l/freelance-eaa-audit-pack)** · [EU GPSR+PPWR Pack `$19`](https://9062378722276.gumroad.com/l/eu-gpsr-ppwr-compliance-pack) · [Agent Ops Vault `$19`](https://9062378722276.gumroad.com/l/solo-founder-agent-ops-vault) · [Kids Vault `$9`](https://9062378722276.gumroad.com/l/kids-habit-coloring-vault) · **[#10 Rift Kiting Master](https://xiaomo945.itch.io/rift-kiting-master)** · **[#9 Cozy Relic Dig](https://hippo-arcade-en.pages.dev/cozy-relic-dig/)** · **[#8 Aqua Scrap Bastion](https://xiaomo945.itch.io/aqua-scrap-bastion)** · [Hippo Arcade](https://hippo-arcade-en.pages.dev/)
- **41+ Offline Client-Side Studios (`useaitools.me` · `#18–#41` Live `200`)**: **[#41 Zero-Login Freelance Invoice PDF Maker](https://useaitools.me/tools/freelance-invoice-receipt-pdf-maker/)** ([Net Terms Guide](https://useaitools.me/guides/freelance-invoice-net-terms-client-billing-guide/)) · **[#40 Printable Monthly Habit Calendar](https://useaitools.me/tools/printable-monthly-habit-calendar-maker/)** ([Print Workflow](https://useaitools.me/guides/printable-habit-calendar-pdf-workflow-guide/)) · [#33 Steam Pricing](https://useaitools.me/tools/steam-indie-game-pricing-wishlist-calculator/) · [#34 AI Character Card](https://useaitools.me/tools/ai-character-roleplay-prompt-card-maker/) · [#35 POD Color Palette](https://useaitools.me/tools/pod-color-palette-hex-generator/) · [#37 Cricut Sticker Yield](https://useaitools.me/tools/pod-sticker-sheet-layout-calculator/) · [#38 Trip Bill Splitter](https://useaitools.me/tools/group-trip-bill-splitter-calculator/) · [#25 Chargeback Evidence](https://useaitools.me/tools/chargeback-dispute-evidence-generator/) ([Pro `$19`](https://www.creem.io/product/prod_1F6zM5oEDHunAvbg6JcEsc)) · [#24 US Sales Tax Nexus](https://useaitools.me/tools/us-sales-tax-nexus-calculator/) · [#26 AI SaaS Margin](https://useaitools.me/tools/ai-saas-pricing-margin-calculator/) · [#28 Etsy 13-Tag](https://useaitools.me/tools/etsy-seo-title-tag-optimizer/) · [#31 Perler & Cross-Stitch](https://useaitools.me/tools/photo-to-perler-cross-stitch-pattern/) · [#32 Recipe Scaler](https://useaitools.me/tools/recipe-scaler-grocery-list-cleaner/) · [#23 EU PPWR EPR](https://useaitools.me/tools/eu-ppwr-packaging-epr-calculator/) ([Pro `$19`](https://www.creem.io/product/prod_2LkSx9q8QS7YBafa070BkU)) · [#21 EAA WCAG 2.2](https://useaitools.me/tools/eaa-wcag-accessibility-checker/) ([Patch `$49`](https://www.creem.io/product/prod_5MGIC4tr37F8UicjaXZNRg) · [B2B](https://custom.useaitools.net/pricing/#b2b-compliance)) · [#22 EU XRechnung 3.0](https://useaitools.me/tools/eu-xrechnung-einvoice-checker/) ([Batch `$19`](https://www.creem.io/product/prod_2xOPgTvHQBB6O3Y2VA1qz))
- **Engineering & SaaS Cost Playbooks (`2026`)**: **[Cursor vs. Windsurf vs. Claude Code Token Cost Breakdown](https://useaitools.me/guides/cursor-vs-windsurf-vs-claude-code-token-cost-2026/)** · **[Zero-Fee Shopify Product Customizer Cost Breakdown](https://useaitools.me/guides/best-zero-fee-shopify-product-customizer-apps-2026/)** · **[Reverse ETL & Customer Data Activation Tools](https://useaitools.me/guides/best-reverse-etl-customer-data-activation-tools-2026/)** · [Live `llms.txt`](https://useaitools.me/llms.txt)
- **Chrome Web Store Extensions**: [#1 PodProfit & Resize Guard](https://chromewebstore.google.com/detail/eenoeaknlidiefhnhkejkbecoekdgooe) (Etsy margin & 300-DPI PNG resizer) · [#2 KDP Preflight & Bleed Auto-Fixer](https://chromewebstore.google.com/detail/kdp-preflight-bleed-auto/mlffdogenooamahblpjmikmamajhdhdd) ([Web App](https://kdp.useaitools.net/))
- **国内企业暗标脱敏完整版（标盾 BidGuard Local · ¥299/年开数电发票）**：<https://biaodun.useaitools.cn/> · [对公采购中心](https://useaitools.cn/#corporate-procurement)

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
