import { $, $$ } from '../lib/dom';
import { artSlot, hydrateArtSlots } from '../lib/art';
import { setupPin } from '../lib/pin';
import { actCover, head } from './common';
import { FIELD } from '../data/story';

/* ---------------- 11 第三章封面 ---------------- */
export const ch3Cover = {
  id: 's11',
  chapter: 'ch3',
  nav: '03',
  title: '智慧菜场存在哪些问题？',
  html: actCover({
    id: 's11',
    no: '03',
    kicker: '第三章',
    title: '智慧菜场存在哪些问题？',
    img: '/assets/img/resp/stall-2000.webp',
    tone: 'act-cover--dim',
    imgPos: '50% 68%',
    credit: '氛围示意 · Unsplash',
    chapter: 'ch3',
  }),
  init() {},
};

function dots(total: number, on: number, onClass = 'on') {
  let s = '';
  for (let i = 0; i < total; i++) s += `<i class="${i < on ? onClass : ''}"></i>`;
  return s;
}

const S = FIELD.screen;

/* ---------------- 12 电子大屏（4 步） ---------------- */
export const ch3Screen = {
  id: 's12',
  chapter: 'ch3',
  nav: '03',
  title: '一块大屏：能用，就有人看吗？',
  steps: 4,
  html: `
<section class="spread spread--pin" id="s12" data-screen="s12" data-chapter="ch3" data-frame="on" data-steps="4">
  <div class="pin__stage">
    <div class="spread__inner">
      ${head('12', '第三章 · 电子大屏', '一块大屏：能用，就有人看吗？')}
      <p class="lede s-lede">在这张铺展了十年的数字版图之下，纸面上的覆盖率却并没有完全变成落地的使用率。这些设备究竟是否被充分使用？真正有多少人会用？</p>
      <div class="dv__steps" id="dvSteps">
        <div class="dv__step is-active" data-step="0">
          <div class="dv__copy">
            <h3><em>①</em> 能用吗？</h3>
            <p>在我们走访的4家菜场里：<b>2家</b>的大屏需要维修或正在更新；<b>1家</b>的数据更新存在延迟或错误；<b>1家</b>的屏幕可正常使用，但放置在菜场内部的办公室里。</p>
            <p>与此同时，《菜场智慧化改造补贴政策支出绩效评价报告》中也指出：2025年，普陀区也存在1家菜场（甘泉农贸菜场）的电子大屏故障未及时修复，其数量占该区受扶持菜场的 <b>12.5%（1/8）</b>。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="screen-status">
                <img src="/assets/img/supplied/data-screen.webp" alt="水彩风格数字大屏" />
                <ul>
                  <li><b>2 家</b><span class="tag tag--warn">需维修 / 正在更新</span></li>
                  <li><b>1 家</b><span class="tag tag--warn">数据延迟或错误</span></li>
                  <li class="is-ok"><b>1 家</b><span class="tag tag--ok">正常，但在办公室</span></li>
                  <li><b>1/8</b><span>普陀 · 甘泉（报告）</span></li>
                </ul>
              </div>
              <p class="note">走访样本：4 家菜场；报告数据：普陀区《菜场智慧化改造补贴政策支出绩效评价报告》。</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="1">
          <div class="dv__copy">
            <h3><em>②</em> 有人用吗？</h3>
            <p>不同于我们的预期，尽管电子大屏的信息量丰富，但普通消费者的使用率却极低。即便是在高峰时段内：<b>停下来阅读电子大屏内容的人 ÷ 经过大屏的总人流 &lt; 5%</b>。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="dotgrid-wrap">
                <div class="dotgrid" aria-hidden="true">${dots(100, 4)}</div>
                <div class="dotgrid-label"><b>&lt; 5%</b><span>每 100 位经过的人，驻足超过 5 秒的不到 5 位</span></div>
              </div>
              <p class="note">${S.readerNote}</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="2">
          <div class="dv__copy">
            <h3><em>③</em> 为什么没人看？</h3>
            <p>对此，不同菜场的管理人员给出了几乎一致的回答：<b>买行为高度依赖稳定的熟人关系与日常习惯</b>。菜市场通常与周边区域存在强绑定关系，日常客流基本上都是熟客；常来的居民大多有固定的光顾摊位，对菜价也比较熟悉，因此在大部分情况下并不需要获取大屏幕上显示的信息。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="venn">
                <div class="venn__col"><b>大屏预设的读者</b><span>想比价、查行情、第一次来的人</span></div>
                <div class="venn__col is-real"><b>实际经过的人</b><span>周边熟客 · 固定摊位 · 熟悉菜价</span></div>
                <span class="venn__gap">错位</span>
              </div>
              <p class="note">据管理人员访谈整理。</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="3">
          <div class="dv__copy">
            <h3><em>④</em> 真的有用吗？</h3>
            <p>在部分菜场，大屏幕上“最新菜价”的滚动栏<b>仅展示市场方划定的特定摊位</b>，并未覆盖场内所有摊位；这就意味着，有时无论站在屏幕前等多久，可能也看不到自己想了解的品类价格。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="stall-map" aria-hidden="true">${Array.from({ length: 40 }, (_, i) => `<i class="${i < 7 ? 'on' : ''}"></i>`).join('')}</div>
              <div class="stall-legend"><span><i style="background:var(--carrot)"></i>被滚动栏展示的摊位</span><span><i style="background:#cfc9b8"></i>未被覆盖的摊位</span></div>
              <p class="note">摊位俯视示意（参照走访市场的平面图重绘，非真实市场布局）。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    setupPin($('#s12', root) as HTMLElement, 4, () => {});
  },
};

/* ---------------- 13 电子价目表（2 步） ---------------- */
const P = FIELD.priceTag;
export const ch3Price = {
  id: 's13',
  chapter: 'ch3',
  nav: '03',
  title: '电子价目表：配得最齐，看得最少',
  steps: 2,
  html: `
<section class="spread spread--pin" id="s13" data-screen="s13" data-chapter="ch3" data-frame="on" data-steps="2">
  <div class="pin__stage">
    <div class="spread__inner">
      ${head('13', '第三章 · 电子价目表', '电子价目表：配得最齐，看得最少')}
      <div class="dv__steps">
        <div class="dv__step is-active" data-step="0">
          <div class="dv__copy">
            <h3><em>①</em> 能用吗？</h3>
            <p>电子价目表是配备最整齐的一类设备：走访的四家菜场均已部署，<b>配备率达 100%</b>。但硬件齐全不等于实际可用：在其中一家菜场安装的 52 块屏幕中，现场仅 <b>8 块</b>正常显示，可用率约为 <b>15.4%</b>，其余屏幕均未处于正常显示状态。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="lamps-wrap">
                <div class="lamps" aria-hidden="true">${Array.from({ length: 52 }, (_, i) => `<i class="${i < 8 ? 'on' : ''}"></i>`).join('')}</div>
                <div class="lamps-big"><b>8 / 52 = 15.4%</b><span>正常显示 / 安装总数</span></div>
              </div>
              <p class="note">现场走访计数；其余 44 块均未处于正常显示状态。</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="1">
          <div class="dv__copy">
            <h3><em>②</em> 有人用吗？</h3>
            <p>根据实地走访观察，我们发现，抬头查看价目表的现象整体极为少见：在少量抬头者中，<b>以批发商为主，约占 80%</b>；普通消费者占比很低，且大多数人抬头的目的以核实价格为主；一般来说，他们询价仍以口头提问为主。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="dotgrid-wrap">
                <div class="dotgrid" aria-hidden="true">${Array.from({ length: 100 }, (_, i) => `<i class="${i < 80 ? 'alt' : i < 90 ? 'on' : ''}"></i>`).join('')}</div>
                <div class="dotgrid-label"><b>≈ 80%</b><span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--olive);margin-right:4px"></i>批发商 &nbsp; <i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--tomato);margin-right:4px"></i>普通消费者</span></div>
              </div>
              <p class="note">${P.note}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    setupPin($('#s13', root) as HTMLElement, 2, () => {});
  },
};

/* ---------------- 14 电子秤（3 步） ---------------- */
export const ch3Scale = {
  id: 's14',
  chapter: 'ch3',
  nav: '03',
  title: '电子秤：三个 100%，与一道 30% 的折损',
  steps: 3,
  html: `
<section class="spread spread--pin" id="s14" data-screen="s14" data-chapter="ch3" data-frame="on" data-steps="3">
  <div class="pin__stage">
    <div class="spread__inner">
      ${head('14', '第三章 · 电子秤', '电子秤：三个 100%，与一道 30% 的折损')}
      <div class="dv__steps">
        <div class="dv__step is-active" data-step="0">
          <div class="dv__copy">
            <h3><em>①</em> 能用吗？</h3>
            <p>作为投入最高的电子设备之一，电子秤的普及范围与使用情况确实表现优异：<b>配备率 100%、完好率 100%、使用率 100%</b>；部分以双语标注退换货、切块等商户能提供的服务及适用范围。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="rings">
                ${[
                  ['配备率', 100, '/assets/img/supplied/smart-scale.webp'],
                  ['完好率', 100, '/assets/img/supplied/service-scale.webp'],
                  ['使用率', 100, ''],
                ]
                  .map(
                    ([label, v, src]) => `
                <div class="ring">
                  <svg viewBox="0 0 60 60" aria-hidden="true"><circle class="bg" cx="30" cy="30" r="24"/><circle class="fg" cx="30" cy="30" r="24"/></svg>
                  <b>${v}%</b><span>${label}</span>
                </div>`
                  )
                  .join('')}
                <img class="scale-photo" src="/assets/img/supplied/service-scale.webp" alt="双语标注的电子秤（水彩）" />
              </div>
              <p class="note">走访 4 家菜场；右图为部分电子秤上的双语服务提示（水彩重绘）。</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="1">
          <div class="dv__copy">
            <h3><em>②</em> 折损在哪里？</h3>
            <p>不过，值得注意的是，电子秤的使用率在部分菜场内存在明显折损：在我们走访的一家菜场中，<b>30% 的电子秤屏幕初始并未朝向消费者</b>，而是侧放在两个摊位之间，顾客视线处于中断状态；需顾客开口要求后，摊主才会把秤转过来。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="side-grid" id="sideGrid" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < 3 ? 'side' : ''}"></i>`).join('')}</div>
              <div class="slider-row">
                <label for="sideRange">侧放比例</label>
                <input id="sideRange" type="range" min="0" max="100" step="10" value="30" />
                <output id="sideOut">30%</output>
              </div>
              <p class="note">10 台秤示意，拖动看看 30% 侧放是什么样。${FIELD.scale.note}</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="2">
          <div class="dv__copy">
            <h3><em>③</em> 有人用吗？</h3>
            <p>在我们走访的四家菜场中，智慧功能的使用呈现出明显两极分化：有 <b>1 家</b>仅将电子秤用于称重，未启用其他任何智慧功能；另有 <b>2 家</b>则几乎所有摊位都在使用 AI 识别功能辅助菜品销售。同一座城市、同一轮改造之下：<b>一端是 0%，另一端是 100%</b>。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="polar">
                <div class="polar__side"><b>0%</b><span>1 家 · 仅用于称重<br />未启用任何智慧功能</span></div>
                <span class="polar__mid" aria-hidden="true">⇄</span>
                <div class="polar__side is-hi"><b>100%</b><span>2 家 · 几乎所有摊位<br />使用 AI 识别辅助销售</span></div>
                <div class="polar__bar" aria-hidden="true"></div>
              </div>
              <p class="note">走访 4 家菜场样本；另有 1 家为上文出现 30% 侧放的菜场。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const section = $('#s14', root) as HTMLElement;
    setupPin(section, 3, () => {});
    const range = $('#sideRange', section) as HTMLInputElement;
    const out = $('#sideOut', section) as HTMLElement;
    const tiles = $$('#sideGrid i', section);
    range.addEventListener('input', () => {
      const v = Number(range.value);
      out.textContent = `${v}%`;
      const n = Math.round(v / 10);
      tiles.forEach((t, i) => t.classList.toggle('side', i < n));
    });
  },
};

/* ---------------- 15 溯源小票（3 步） ---------------- */
const R = FIELD.receipt;
export const ch3Receipt = {
  id: 's15',
  chapter: 'ch3',
  nav: '03',
  title: '溯源小票：打不出来，也几乎没人要',
  steps: 3,
  html: `
<section class="spread spread--pin" id="s15" data-screen="s15" data-chapter="ch3" data-frame="on" data-steps="3">
  <div class="pin__stage">
    <div class="spread__inner">
      ${head('15', '第三章 · 溯源小票', '溯源小票：打不出来，也几乎没人要')}
      <div class="dv__steps">
        <div class="dv__step is-active" data-step="0">
          <div class="dv__copy">
            <h3><em>①</em> 有人用吗？</h3>
            <p>在我们走访的 4 家菜场中，小票服务呈现出明显的缺位：<b>1 家菜场无法打印小票</b>；<b>3 家菜场不会主动向顾客提供小票</b>，仅在顾客明确提出要求时才会给出，但顾客要求小票这一事件的发生概率<b>接近 0%</b>。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="tags-row">
                <span class="tag tag--warn">1 家 · 无法打印小票</span>
                <span class="tag tag--dim">3 家 · 仅明确索要时才提供</span>
              </div>
              <div class="big-text">≈ 0%</div>
              <p class="note" style="text-align:center">顾客主动索要小票的概率。${R.note}</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="1">
          <div class="dv__copy">
            <h3><em>②</em> 多大程度上有用？</h3>
            <p>不同品类农产品的溯源深度存在明显差异：<b>蔬菜、水果</b>的溯源链条大多止步于批发市场，<b>肉类</b>则可依据实际取得的小票追溯至屠宰场环节。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="depth">
                <div class="depth__row"><b>蔬菜、水果</b><div class="depth__chain"><span>摊位</span><i>→</i><span class="end">批发市场</span><i>→</i><span class="stop">止步</span></div></div>
                <div class="depth__row"><b>肉类</b><div class="depth__chain"><span>摊位</span><i>→</i><span>批发市场</span><i>→</i><span class="end">屠宰场</span></div></div>
              </div>
              <p class="note">依据实地取得的小票与扫码结果整理；肉类示例见屏 06（高陵-五丰上食 → 上海五丰上食）。</p>
            </div>
          </div>
        </div>
        <div class="dv__step" data-step="2">
          <div class="dv__copy">
            <h3><em>③</em> 为什么止步批发市场？</h3>
            <p>而针对蔬菜溯源止步于批发市场的原因，结合走访与政府报告可知：目前<b>生产端追溯系统尚未建设完成</b>，加上蔬菜品种多、摊位多、来源广、市场人手不足，因此，无法完成蔬菜信息追溯，至多追溯至批发市场。</p>
          </div>
          <div class="dv__viz">
            <div class="dv__card">
              <div class="mindmap">
                <span class="mindmap__center">蔬菜溯源 → 至多到批发市场</span>
                <span class="mindmap__n is-block"><i>×</i>生产端追溯系统尚未建成</span>
                <span class="mindmap__n"><i>多</i>蔬菜品种多</span>
                <span class="mindmap__n"><i>摊</i>摊位多、来源广</span>
                <span class="mindmap__n"><i>人</i>市场人手不足</span>
              </div>
              <p class="note">长宁区 2022 年度菜市场建设与管理经费项目绩效评价报告（第 49 页）+ 走访。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    setupPin($('#s15', root) as HTMLElement, 3, () => {});
  },
};

/* ---------------- 16 供需端矛盾 ---------------- */
const SD = FIELD.supply;
export const ch3Supply = {
  id: 's16',
  chapter: 'ch3',
  nav: '03',
  title: '“没法用，不想用”',
  html: `
<section class="spread" id="s16" data-screen="s16" data-chapter="ch3" data-frame="on">
  <div class="spread__inner">
    ${head('16', '第三章 · 供需端矛盾', '“没法用，不想用”')}
    <div class="sd__grid">
      <div class="sd__diagram">
        <div class="sd__beam">
          <svg viewBox="0 0 620 250" role="img" aria-label="三方天平示意：消费者、商户与考核">
            <line x1="310" y1="40" x2="310" y2="190" stroke="#293B2D" stroke-width="3" />
            <path d="M250 205 H370 L390 225 H230 Z" fill="#B85236" stroke="#293B2D" stroke-width="2" />
            <g transform="rotate(-8 310 55)">
              <line x1="70" y1="55" x2="550" y2="55" stroke="#293B2D" stroke-width="4" stroke-linecap="round" />
              <circle cx="70" cy="55" r="10" fill="#B7C581" stroke="#293B2D" stroke-width="2" />
              <circle cx="550" cy="55" r="10" fill="#C7A34D" stroke="#293B2D" stroke-width="2" />
              <line x1="70" y1="65" x2="70" y2="110" stroke="#293B2D" stroke-width="1.5" />
              <line x1="550" y1="65" x2="550" y2="110" stroke="#293B2D" stroke-width="1.5" />
              <path d="M15 110 H125 L110 140 H30 Z" fill="#F4EEDD" stroke="#293B2D" stroke-width="2" />
              <path d="M495 110 H605 L590 140 H510 Z" fill="#F4EEDD" stroke="#293B2D" stroke-width="2" />
              <text x="70" y="131" text-anchor="middle" font-size="15" font-weight="700" fill="#293B2D">消费者</text>
              <text x="550" y="131" text-anchor="middle" font-size="15" font-weight="700" fill="#293B2D">商户</text>
            </g>
            <rect x="258" y="16" width="104" height="26" fill="#293B2D" />
            <text x="310" y="34" text-anchor="middle" font-size="13" fill="#F4EEDD">考核 · 设备配置</text>
          </svg>
          <div class="sd__nodes">
            <div class="sd__node"><b>消费者</b>要价格、环境、商品本身<strong>60% / 30%</strong></div>
            <div class="sd__node is-alt"><b>商户</b>担运维与设备成本<strong>2.26 / 3</strong></div>
            <div class="sd__node"><b>长宁</b>培训 + 补贴后使用率<strong>40% → 85%</strong></div>
          </div>
        </div>
      </div>
      <div class="sd__copy">
        <div class="sd__nums">
          <div><b>${SD.merchantSat} / 3</b>商户满意度（n=${SD.merchantN}）</div>
          <div><b>${SD.customerSat} / 3</b>顾客满意度（n=${SD.customerN}）</div>
          <div><b>${SD.occupancy}</b>真如高陵出租率（改造前后）</div>
          <div><b>未显著提升</b>改造后客流（普陀区绩效报告）</div>
        </div>
        <p class="note">数据来源：普陀区《菜场智慧化改造补贴政策支出绩效评价报告》；长宁数据见中国日报 2025-07-25。问卷样本量较小（商户 15 份、顾客 14 份），仅作参考。</p>
        <p class="concl">没法用、不想用——这是智慧菜场几乎所有设备品类共同面对的问题。前者或许可以依赖投入与运维进行整改，但要想解决后者，就需要追问：消费者到底需要什么呢？</p>
      </div>
    </div>
  </div>
</section>`,
  init() {},
};
