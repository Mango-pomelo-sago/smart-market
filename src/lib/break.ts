/**
 * 标题断句：按标点与显式断点 `|` 切成短语块（span.cl，inline-block，max-width: 100%）。
 * - 桌面端：短语块内 word-break: keep-all + overflow-wrap: anywhere，只在标点 / `|` 处换行，
 *   块长于整行时才在块内回退，避免「智慧菜 / 场」「悄无 / 声息」这类断词；
 * - 手机端：块内按默认中文断行（行首禁则生效，标点不会落到行首），块之间优先换行。
 * 标题文案里用 `|` 标出人工确认的断句点（如：数字化在智慧菜场|是如何运作的？）。
 */
export function breakTitle(text: string): string {
  const s = String(text || '').trim();
  if (!s) return '';
  const parts = s
    .split(/\||(?<=[，。：；？！、”’》」])/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) return s;
  return parts.map((p) => `<span class="cl">${p}</span>`).join('');
}
