const TRIGGER_REGEX = /(^[★▲※\*]|★|▲|废标|否决投标|无效投标|实质性响应|必须提供|须提供|缺一不可)/;

const STOP_WORDS = new Set([
  '必须', '提供', '实质性', '响应', '否则', '视为', '无效', '投标', '投标人', '废标', '否决',
  '条款', '要求', '文件', '招标', '应当', '需要', '进行', '具备', '具有', '以及', '相关', '有效',
  '不得', '高于', '不少于', '不超过', '承诺', '完全', '一致', '证明', '材料',
]);

/**
 * Pure read-only extraction & keyword coverage linter for mandatory tender clauses (★/▲/废标).
 * Does not modify files or expose .docx rewriting internals.
 */
export function lintMandatoryClauses(tenderText, bidText) {
  if (!tenderText || !String(tenderText).trim()) {
    return {
      totalClauses: 0,
      coveredCount: 0,
      missingCount: 0,
      items: [],
    };
  }

  const normalizedBid = String(bidText || '');
  const lines = String(tenderText)
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 6);

  const items = [];
  const seen = new Set();

  for (const line of lines) {
    const m = line.match(TRIGGER_REGEX);
    if (!m) continue;
    const normalized = line.replace(/\s+/g, ' ');
    if (seen.has(normalized)) continue;
    seen.add(normalized);

    const chunks = normalized.split(/[的与及或须应且、，,。；;：:\s（）()★▲※\*]+/);
    const candidates = [];
    for (const chunk of chunks) {
      if (chunk.length < 2) continue;
      if (chunk.length <= 8) {
        candidates.push(chunk);
      } else {
        for (let i = 0; i <= chunk.length - 4; i += 3) {
          candidates.push(chunk.slice(i, i + 4));
        }
        candidates.push(chunk.slice(-4));
      }
    }

    const keywords = Array.from(
      new Set(candidates.filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok))),
    ).slice(0, 6);

    const matchedKeywords = keywords.filter((kw) => normalizedBid.includes(kw));
    const status =
      keywords.length === 0 || matchedKeywords.length >= Math.max(1, Math.ceil(keywords.length * 0.45))
        ? 'covered'
        : 'missing';

    items.push({
      id: `MC-${items.length + 1}`,
      marker: m[1] || '强制条款',
      clauseText: normalized,
      keywords,
      matchedKeywords,
      status,
    });
  }

  const coveredCount = items.filter((i) => i.status === 'covered').length;
  return {
    totalClauses: items.length,
    coveredCount,
    missingCount: items.length - coveredCount,
    items,
  };
}
