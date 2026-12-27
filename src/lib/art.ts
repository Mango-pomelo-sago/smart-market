// 插图占位：有 public/assets/img/art/<id>.webp|png 就用图，否则显示虚线占位与槽位说明
export function artSlot(id: string, ratio: string, label: string, cls = '', alt = '', fallback = '', eager = false) {
  return `<figure class="art-slot ${cls}" data-slot="${id}" style="aspect-ratio:${ratio}">
    <img src="/assets/img/art/${id}.webp" alt="${alt || label}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" data-fallback="${fallback || `/assets/img/art/${id}.png`}" />
    <figcaption class="art-slot__ph"><b>插图占位 · ${id}</b>${label}</figcaption>
  </figure>`;
}

export function hydrateArtSlots(root: ParentNode = document) {
  const slots = Array.from(root.querySelectorAll<HTMLElement>('.art-slot'));
  for (const slot of slots) {
    const img = slot.querySelector('img') as HTMLImageElement | null;
    if (!img) continue;
    const mark = (ok: boolean) => {
      slot.classList.toggle('has-img', ok);
      slot.classList.toggle('is-empty', !ok);
    };
    img.addEventListener('load', () => mark(true), { once: true });
    img.addEventListener('error', () => {
      const fb = img.dataset.fallback;
      if (fb && !img.dataset.tried) {
        img.dataset.tried = '1';
        img.src = fb;
        return;
      }
      mark(false);
    });
    if (img.complete) mark(img.naturalWidth > 0);
  }
}

export const artSlotsManifest = [
  ['panorama-25d', '屏 03 / 05', '2.5D 数字化菜场剖面（进货登记、快检台、摊位电子秤、后台管理室、入口大屏、电子价目表、摊位）', '16:9，≥3200px'],
  ['art-chive', '屏 05②', '一把韭菜，供拖拽上秤', '1:1，1024px 透明底'],
  ['tl-2016', '屏 08', '2016 自助售菜柜、网订柜取', '4:3，≥1600px'],
  ['tl-2021', '屏 08', '2021 首批试点：智能秤、溯源大屏', '4:3，≥1600px'],
  ['tl-2023', '屏 08', '2023 示范性智慧菜场', '4:3，≥1600px'],
  ['tl-2026', '屏 08', '2026 电子价签、AI 识别秤', '4:3，≥1600px'],
  ['ch3-screen-status', '屏 12①', '故障 / 待更新的菜场电子大屏', '4:3，≥1600px'],
];
