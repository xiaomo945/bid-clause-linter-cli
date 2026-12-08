#!/usr/bin/env node
import fs from 'node:fs';
import { lintMandatoryClauses } from '../src/clauseLinter.mjs';

const UPGRADE_CTA =
  '完整 .docx 暗标元数据清洗、图片 EXIF 清除、双标书防串标查重与正规数电发票（企业5机团队版 ¥299/年）→ https://biaodun.useaitools.cn/ ｜ https://useaitools.cn/#corporate-procurement';

function parseArgs(argv) {
  const args = { tender: '', bid: '', json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--tender' && argv[i + 1]) args.tender = argv[++i];
    else if (a === '--bid' && argv[i + 1]) args.bid = argv[++i];
    else if (a === '--json') args.json = true;
    else if (a === '--help' || a === '-h') args.help = true;
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.tender || !args.bid) {
  console.log(
    [
      'bid-clause-linter (MIT Open-Source Read-Only Preview CLI)',
      '',
      'Usage:',
      '  bid-clause-linter --tender <tender.txt|md> --bid <bid.txt|md> [--json]',
      '',
      UPGRADE_CTA,
    ].join('\n'),
  );
  process.exit(args.help ? 0 : 1);
}

const tenderText = fs.readFileSync(args.tender, 'utf8');
const bidText = fs.readFileSync(args.bid, 'utf8');
const report = lintMandatoryClauses(tenderText, bidText);

if (args.json) {
  console.log(JSON.stringify({ ...report, proVersionUrl: 'https://biaodun.useaitools.cn/' }, null, 2));
} else {
  console.log(`=== Bid Mandatory Clause Audit ===`);
  console.log(`Total: ${report.totalClauses} | Covered: ${report.coveredCount} | Missing: ${report.missingCount}`);
  for (const item of report.items) {
    const flag = item.status === 'covered' ? '[PASS]' : '[MISS]';
    console.log(`${flag} ${item.id} (${item.marker}): ${item.clauseText}`);
    if (item.status === 'missing') {
      console.log(`       Expected keywords: ${item.keywords.join(', ')}`);
    }
  }
  console.log('');
  console.log(UPGRADE_CTA);
}
process.exit(report.missingCount > 0 ? 2 : 0);
