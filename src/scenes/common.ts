import { breakTitle } from '../lib/break';

function respSet(src: string) {
  const m = src.match(/^(.*)-2000\.webp$/);
  if (!m) return '';
  return `srcset="${m[1]}-960.webp 960w, ${m[1]}-1440.webp 1440w, ${src} 2000w" sizes="100vw"`;
}

export function actCover(opts: {
  id: string;
  no: string;
  kicker: string;
  title: string;
  img: string;
  imgPos?: string;
  tone?: string;
  credit?: string;
  chapter: string;
}) {
  return `
<section class="spread spread--photo act-cover ${opts.tone || ''}" id="${opts.id}" data-screen="${opts.id}" data-chapter="${opts.chapter}" data-frame="off">
  <figure class="photo-bg">
    <img src="${opts.img}" ${respSet(opts.img)} alt="" loading="lazy" decoding="async" ${opts.imgPos ? `style="object-position:${opts.imgPos}"` : ''} />
  </figure>
  <div class="photo-scrim photo-scrim--act"></div>
  <div class="cover__inner">
    <span class="act-cover__no" aria-hidden="true">${opts.no}</span>
    <p class="act-cover__kicker">${opts.kicker}</p>
    <h2 class="act-cover__title title title--light">${breakTitle(opts.title)}</h2>
  </div>
</section>`;
}

export function head(no: string, kicker: string, title: string, extra = '') {
  return `
<header class="s-head">
  <div class="s-head__main">
    <span class="spread__no">${no}</span>
    <div class="s-head__title">
      <p class="kicker">${kicker}</p>
      <h2 class="title">${breakTitle(title)}</h2>
    </div>
  </div>
  ${extra}
</header>`;
}

/** 3 个小图：用于碎钞机输出列 */
export const miniViz = {
  route: `<svg viewBox="0 0 96 34" aria-hidden="true"><line class="ln" x1="10" y1="17" x2="86" y2="17" stroke="#586447" stroke-width="2"/><circle cx="12" cy="17" r="5" fill="#B7C581" stroke="#293B2D"/><circle cx="48" cy="17" r="5" fill="#C7A34D" stroke="#293B2D"/><circle cx="84" cy="17" r="5" fill="#B85236" stroke="#293B2D"/></svg>`,
  table: `<svg viewBox="0 0 96 34" aria-hidden="true"><g fill="#586447" opacity=".85"><rect class="bar" x="4" y="4" width="88" height="5"/><rect class="bar" x="4" y="14" width="66" height="5"/><rect class="bar" x="4" y="24" width="78" height="5"/></g></svg>`,
  line: `<svg viewBox="0 0 96 34" aria-hidden="true"><polyline class="ln" points="4,28 24,20 44,24 64,10 92,6" fill="none" stroke="#B85236" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  bars: `<svg viewBox="0 0 96 34" aria-hidden="true"><g fill="#B7C581" stroke="#293B2D" stroke-width=".8"><rect class="bar" x="4" y="5" width="70" height="5"/><rect class="bar" x="4" y="14" width="48" height="5"/><rect class="bar" x="4" y="23" width="32" height="5"/></g></svg>`,
};
