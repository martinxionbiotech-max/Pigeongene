// SERP-aware text helpers.
//
// CJK glyphs occupy roughly twice the horizontal space of a Latin character in
// a search result, so length checks have to count display width, not string
// length. Truncating by `String.length` was the reason several Chinese product
// pages shipped 240-character descriptions: 150 CJK characters is 300 width.

const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/;

export function displayWidth(value: string): number {
  let width = 0;
  for (const char of value) width += CJK.test(char) ? 2 : 1;
  return width;
}

/**
 * Fit `text` into `max` display columns without cutting mid-sentence.
 * Prefers whole sentences, then clauses, and only falls back to a hard cut
 * (with an ellipsis) when a single clause is longer than the budget.
 */
export function clampText(text: string, max: number): string {
  const value = text.trim();
  if (displayWidth(value) <= max) return value;

  let out = '';
  for (const sentence of value.split(/(?<=[。！？!?])/)) {
    if (displayWidth(out + sentence) > max) break;
    out += sentence;
  }
  if (out.trim()) return out.trim();

  for (const clause of value.split(/(?<=[，、；,;：:])/)) {
    if (displayWidth(out + clause) > max - 1) break;
    out += clause;
  }
  if (out.trim()) return `${out.trim()}…`;

  let hard = '';
  for (const char of value) {
    if (displayWidth(hard + char) > max - 1) break;
    hard += char;
  }
  return `${hard}…`;
}

/**
 * Append the brand suffix only when the result still fits `max`.
 * A title that already contains the brand (or its short form) is left alone —
 * otherwise pages such as "SENO Bird DNA Test Kit" render the brand twice.
 */
export function withBrand(title: string, brand: string, max = 60): string {
  const value = title.trim();
  const suffix = ` - ${brand}`;
  if (/(^|\s)SENO\b|赛诺/.test(value)) return value;
  if (displayWidth(value) + displayWidth(suffix) > max) return value;
  return `${value}${suffix}`;
}

/**
 * Trim to `max` display columns at a clause boundary and close the sentence,
 * so the snippet never ends mid-phrase with an ellipsis. Falls back to
 * clampText when there is no usable boundary.
 */
export function fitClause(text: string, max: number): string {
  const value = text.trim();
  if (displayWidth(value) <= max) return value;

  let out = '';
  let lastBreak = -1;
  for (const char of value) {
    if (displayWidth(out + char) > max - 1) break;
    out += char;
    if (/[，,、；;：:]/.test(char)) lastBreak = out.length;
  }
  if (lastBreak > 12) {
    const head = out.slice(0, lastBreak).replace(/[，,、；;：:]\s*$/, '');
    const cjk = CJK.test(head);
    return `${head}${cjk ? '。' : '.'}`;
  }
  return clampText(value, max);
}
