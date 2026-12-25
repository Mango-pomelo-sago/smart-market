// 插图占位：有 public/assets/img/art/<id>.webp|png 就用图，否则显示虚线占位与槽位说明
export function artSlot(id: string, ratio: string, label: string, cls = '', alt = '', fallback = '') {
  return `<figure class="art-slot ${cls}" data-slot="${id}" style="aspect-ratio:${ratio}">
    <img src="/assets/img/art/${id}.webp" alt="${alt || label}" loading="lazy" decoding="async" data-fallback="${fallback || `/assets/img/art/${id}.png`}" />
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
  ['intro-before', '屏 03', '传统菜场同机位（摊主账本、纸质票据、手写价签）', '16:9，≥2400px'],
  ['art-chive', '屏 05②', '一把韭菜 / 青菜，供拖拽上秤', '1:1，512px 透明底'],
  ['tl-2016', '屏 08', '2016 自助售菜柜、网订柜取', '4:3，1600px'],
  ['tl-2021', '屏 08', '2021 首批试点：智能秤、溯源大屏', '4:3，1600px'],
  ['tl-2023', '屏 08', '2023 示范性智慧菜场', '4:3，1600px'],
  ['tl-2026', '屏 08', '2026 电子价签、AI 识别秤', '4:3，1600px'],
  ['ch3-floorplan', '屏 12④', '菜场摊位俯视示意', '4:3，2000px'],
  ['art-mindmap-end', '屏 15③', '生产端追溯系统', '1:1，512px 透明底'],
  ['art-mindmap-wholesale', '屏 15③', '批发市场', '1:1，512px 透明底'],
  ['art-mindmap-stall', '屏 15③', '摊位', '1:1，512px 透明底'],
  ['art-mindmap-staff', '屏 15③', '市场人手不足', '1:1，512px 透明底'],
  ['icon-advice-1', '屏 22', '考核表', '1:1，256px 透明底'],
  ['icon-advice-2', '屏 22', '小票 + 价签', '1:1，256px 透明底'],
  ['icon-advice-3', '屏 22', '溯源链', '1:1，256px 透明底'],
  ['icon-advice-4', '屏 22', '价格 / 环境 / 商品', '1:1，256px 透明底'],
  ['art-closing', '屏 22', '收束插画（可选）', '16:9，2400px'],
];
