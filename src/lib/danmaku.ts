export interface DmItem {
  html: string;
  tech: boolean;
  market: string;
  topics: string[];
}

export interface Danmaku {
  setPool: (pool: DmItem[]) => void;
  setSpeed: (n: number) => void;
  setPaused: (p: boolean) => void;
  destroy: () => void;
}

export function createDanmaku(stage: HTMLElement, pool: DmItem[]): Danmaku {
  const layer = document.createElement('div');
  layer.className = 'dm__layer';
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden';
  stage.appendChild(layer);
  let poolNow = pool.slice();
  let speed = 1;
  let paused = false;
  let last = performance.now();
  let spawnAcc = 0;
  const items: { el: HTMLDivElement; x: number; y: number; v: number; w: number; lane: number }[] = [];
  let laneUse: number[] = [];
  let laneCount = 0;
  let seq = 0;

  const measure = () => {
    laneCount = Math.max(4, Math.floor(layer.clientHeight / 36));
    if (laneUse.length !== laneCount) laneUse = new Array(laneCount).fill(0);
  };

  const spawn = () => {
    if (!poolNow.length) return;
    measure();
    if (layer.clientWidth < 120) return;
    const it = poolNow[seq % poolNow.length];
    seq += Math.floor(1 + Math.random() * 2);
    const el = document.createElement('div');
    el.className = 'dm__item' + (it.tech ? ' is-tech' : '');
    el.innerHTML = it.html;
    el.style.top = '-999px';
    el.style.left = '0';
    layer.appendChild(el);
    const w = el.offsetWidth || 260;
    // 只在「尾部已让出足够空间」的轨道里选，同一轨道不重叠
    const maxRight = new Array(laneCount).fill(-Infinity);
    for (const p of items) maxRight[p.lane] = Math.max(maxRight[p.lane], p.x + p.w);
    let lane = -1;
    let minUse = Infinity;
    for (let i = 0; i < laneCount; i++) {
      if (maxRight[i] < layer.clientWidth - 24 && laneUse[i] < minUse) { minUse = laneUse[i]; lane = i; }
    }
    if (lane === -1) { el.remove(); return; }
    laneUse[lane] = performance.now();
    const laneH = Math.min(34, layer.clientHeight / laneCount);
    const y = lane * laneH + 4;
    el.style.top = `${y}px`;
    const v = 72 + Math.random() * 30 + Math.min(60, w / 20);
    items.push({ el, x: layer.clientWidth + 10, y, v, w, lane });
  };

  let raf = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!paused) {
      spawnAcc += dt;
      const interval = 0.62;
      while (spawnAcc > interval) {
        spawnAcc -= interval;
        spawn();
      }
      for (let i = items.length - 1; i >= 0; i--) {
        const p = items[i];
        p.x -= p.v * speed * dt;
        p.el.style.transform = `translateX(${p.x}px)`;
        if (p.x + p.w < -20) {
          p.el.remove();
          items.splice(i, 1);
        }
      }
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  // 首屏先铺几条
  window.setTimeout(() => { for (let i = 0; i < 6; i++) { spawn(); items[items.length - 1].x += 200 + i * 160; } }, 60);

  return {
    setPool(p) {
      poolNow = p.slice();
      items.forEach((p2) => p2.el.remove());
      items.length = 0;
      seq = 0;
    },
    setSpeed(n) { speed = n; },
    setPaused(p) {
      paused = p;
      last = performance.now();
    },
    destroy() {
      cancelAnimationFrame(raf);
      layer.remove();
    },
  };
}
