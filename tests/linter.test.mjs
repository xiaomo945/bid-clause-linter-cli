import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { lintMandatoryClauses } from '../src/clauseLinter.mjs';

test('lintMandatoryClauses identifies covered vs missing ★/▲ tender clauses', () => {
  const tender = [
    '★1. 投标人必须提供近三年财务审计报告及完税证明，否则视为废标。',
    '▲2. 本项目工期不少于90日历天，且项目经理须提供一级建造师注册证书。',
    '一般说明：欢迎参加本项目投标。',
  ].join('\n');

  const bid = '我司已随标书附送近三年财务审计报告及完税证明。工期按招标文件要求响应。';
  const res = lintMandatoryClauses(tender, bid);

  assert.equal(res.totalClauses, 2);
  assert.equal(res.items[0].status, 'covered');
  assert.equal(res.items[1].status, 'missing');
  assert.equal(res.missingCount, 1);
});

test('CLI outputs pass/missing breakdown and corporate upgrade CTA', () => {
  const tmpDir = fs.mkdtempSync(path.resolve('.test-tmp-'));
  try {
    const tFile = path.join(tmpDir, 'tender.txt');
    const bFile = path.join(tmpDir, 'bid.txt');
    fs.writeFileSync(tFile, '★ 必须提供安全生产许可证复印件', 'utf8');
    fs.writeFileSync(bFile, '已附安全生产许可证复印件加盖公章', 'utf8');

    const out = execFileSync(process.execPath, [
      path.resolve('bin/bid-clause-linter.mjs'),
      '--tender',
      tFile,
      '--bid',
      bFile,
    ], { encoding: 'utf8' });

    assert.match(out, /Covered: 1/);
    assert.match(out, /https:\/\/biaodun\.useaitools\.cn\//);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
