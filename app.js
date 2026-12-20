/* ==========================================================================
   上海菜场变「智慧」的第十年 —— 交互层（原生，无依赖）
   单屏分页：进度条、目录高亮、键盘翻屏、揭示、计数、66 点、翻面卡
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqFine = window.matchMedia('(pointer: fine)');
  const reduced = () => mqReduce.matches;

  /* 1. 标题逐字揭示 ------------------------------------------------ */
  function splitLines() {
    let index = 0;
    const splitNode = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          for (const ch of Array.from(child.textContent)) {
            if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(' ')); continue; }
            const outer = document.createElement('span');
            outer.className = 'char';
            outer.style.setProperty('--i', index++);
            const inner = document.createElement('i');
            inner.textContent = ch;
            outer.appendChild(inner);
            frag.appendChild(outer);
          }
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          splitNode(child);
        }
      });
    };
    $$('[data-split-lines]').forEach((box) => {
      index = 0;
      $$('.line', box).forEach((line) => splitNode(line));
    });
  }

  /* 2. 66 个点（一个点 = 一条评价） -------------------------------- */
  function initDots() {
    const box = $('#reviewDots');
    if (!box) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 66; i++) {
      const dot = document.createElement('i');
      dot.style.setProperty('--n', i);
      frag.appendChild(dot);
    }
    box.appendChild(frag);
  }

  /* 3. 揭示 -------------------------------------------------------- */
  function initReveal() {
    $$('.flip-grid, .status-grid, .boards').forEach((group) => {
      $$('[data-reveal]', group).forEach((el, i) => el.style.setProperty('--delay', `${i * 70}ms`));
    });
    const items = $$('[data-reveal]');
    if (reduced() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    items.forEach((el) => io.observe(el));
  }

  /* 4. 数字计数 ---------------------------------------------------- */
  function animateCount(el) {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';
    const target = parseInt(el.dataset.count, 10);
    if (!Number.isFinite(target)) return;
    if (reduced()) { el.textContent = String(target); return; }
    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = String(target);
    };
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const all = $$('[data-count]');
    if (!all.length) return;
    if (reduced() || !('IntersectionObserver' in window)) {
      all.forEach((el) => { el.textContent = el.dataset.count; el.dataset.done = '1'; });
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    all.forEach((el) => io.observe(el));
  }

  /* 5. 分页：进度条 + 目录高亮 + 当前屏 ----------------------------- */
  function initDeck() {
    const slides = $$('.slide');
    const bar = $('#progressBar');
    const links = $$('.rail a');
    let prevChapter = null;
    if (!slides.length) return;

    const setCurrent = (index) => {
      slides.forEach((s, i) => s.classList.toggle('is-current', i === index));
      if (bar) bar.style.transform = `scaleX(${(index + 1) / slides.length})`;
      const chapter = slides[index].dataset.chapter;
      links.forEach((a) => a.classList.toggle('is-active', a.dataset.chapter === chapter));
      const sl = slides[index];
      const framed = !sl.classList.contains('slide--photo') && !sl.classList.contains('slide--notes');
      document.body.classList.toggle('is-framed', framed);
      document.body.dataset.chapter = chapter;
      if (window.__updateNote) window.__updateNote(sl.id);
      if (window.__updateChapbar) window.__updateChapbar(index);
      if (sl.id === 's-account-5' && window.__receiptFx) window.__receiptFx();
      prevChapter = chapter;
    };
    setCurrent(0);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = slides.indexOf(entry.target);
            if (i >= 0) setCurrent(i);
          }
        });
      }, { threshold: 0.55 });
      slides.forEach((s) => io.observe(s));
    }

    // 键盘翻屏（交互控件内不拦截）
    document.addEventListener('keydown', (e) => {
      const t = e.target;
      if (t && (t.closest('button, a, input, textarea, select') || t.isContentEditable)) return;
      const current = slides.findIndex((s) => s.classList.contains('is-current'));
      let next = null;
      if (e.key === 'PageDown' || e.key === 'ArrowDown') next = Math.min(slides.length - 1, current + 1);
      else if (e.key === 'PageUp' || e.key === 'ArrowUp') next = Math.max(0, current - 1);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = slides.length - 1;
      if (next === null || next === current) return;
      e.preventDefault();
      slides[next].scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* 6. 封面：木刻插画随指针轻微移动 -------------------------------- */
  function initCover() {
    const cover = $('#s-cover');
    const art = $('.cover__art');
    if (!cover || !art) return;
    cover.addEventListener('pointermove', (e) => {
      if (reduced() || !mqFine.matches) return;
      const r = cover.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - .5) * 10;
      const y = ((e.clientY - r.top) / r.height - .5) * 8;
      art.style.setProperty('--art-x', `${x.toFixed(1)}px`);
      art.style.setProperty('--art-y', `${y.toFixed(1)}px`);
    });
    cover.addEventListener('pointerleave', () => {
      art.style.setProperty('--art-x', '0px');
      art.style.setProperty('--art-y', '0px');
    });
  }

  /* 7. 翻面卡 ------------------------------------------------------ */
  function initFlips() {
    $$('.flip').forEach((card) => {
      card.addEventListener('click', () => {
        card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
      });
    });
  }


  /* 8. 引子 02：16 区地图 + 年份切换 ---------------------------------- */
  const MARKET_DATA = {"2022":{"杨浦区":["国和菜市场"],"嘉定区":["金郡集贸市场","丰赞农贸市场"],"静安区":["镇宁菜市场"],"普陀区":["桂巷菜市场","高陵菜市场"],"长宁区":["玉屏菜市场","新渔菜市场"],"松江区":["龙源菜市场"],"闵行区":["富国路菜市场","鑫都菜市场"],"徐汇区":["长桥菜市场"],"黄浦区":["马立斯菜市场"],"宝山区":["绿叶市集-同泰北路店"],"奉贤区":["南桥菜市场"],"浦东新区":["浦商邻里荟-孙桥店"],"虹口区":["虹湾菜市场"],"金山区":["蒙山路菜市场"],"崇明区":["天峰菜市场"],"青浦区":["华志菜市场"]},"2023":{"静安区":["平顺菜市场"],"长宁区":["美天天山菜市场"],"徐汇区":["桂东市集"],"黄浦区":["巨鹿唐家湾市集"],"杨浦区":["乐家福菜市场","国定菜市场"],"奉贤区":["正育嘉苑菜市场","易苑集贸市场"],"浦东新区":["浦商邻里荟南泉店","浦商邻里荟宣欣店","浦商邻里荟高东店","浦商邻里荟云莲店","浦商邻里荟金葵店"],"嘉定区":["嘉保菜市场","海波市集"],"崇明区":["建设菜市场"],"闵行区":["华银坊菜市场","兰坪菜市场"],"普陀区":["宜昌龙盛菜市场"],"宝山区":["绿叶市集团结店","场北菜市场"],"虹口区":["三角地邮电菜市场"],"松江区":["通波菜市场"],"金山区":["亭林菜市场"],"青浦区":["界泾港菜市场"]},"2024":{"浦东新区":["浦商邻里荟西营店","浦商邻里荟香山店","浦商生鲜绿洲店","浦商邻里荟金团店","浦商生鲜金地店","浦商邻里荟竹园店","浦商邻里荟兴村店","浦商菜市场红光店","浦商邻里荟航城市集","浦商邻里荟永泰店","浦商邻里荟浦城店","浦商生鲜环西店","浦商生鲜紫薇店","浦商生鲜南季店","浦商生鲜古棕店","浦商生鲜云绣店","浦商菜市场万祥店","浦商生鲜云荷店","浦商生鲜康楠店","浦商生鲜香楠店","浦商邻里荟益江店","浦商邻里荟川迪店","浦商邻里荟黄楼店","浦商邻里荟中港店","浦商生鲜航阳店","浦商菜市场王家宅店","浦商菜市场杨家渡店","浦商邻里荟顾东店","浦商菜市场万德店","浦商菜市场锦德店","浦商生鲜南门店","浦商邻里荟栖山店","浦商菜市场曹路店","江南山水菜市场","浦商邻里荟东港店"],"黄浦区":["巨鹿江南菜场","巨鹿马当菜场","巨鹿蒙西菜场","巨鹿泰康菜场"],"徐汇区":["广元市集","高安市集","复中市集","古泉市集","康缨市集","凌陇市集"],"长宁区":["我家菜场","美天三角场菜市场","美天程家桥菜市场","美天虹顺菜市场"],"静安区":["宝德菜场","武定菜场","余姚菜场","和宁菜场"],"普陀区":["甘泉市场","枫桥市场","洪新泰集市","真南市场","蓝田市场"],"虹口区":["三角地奎照菜场","三角地凉灵菜场"],"杨浦区":["四平同济市集","沙岗路菜市场"],"宝山区":["高跃菜市场","东林集市菜市场","月泉路菜市场","尚北路菜市场","菊泉菜市场","环北菜市场","大华二村菜市场"],"闵行区":["合中菜场","虹桥菜场","华友市集","七宝商城农贸市场（佳宝）","鲁浩市场","鲁永市场","敏众菜场","蔷薇菜场","银苑市场"],"嘉定区":["岗新集贸市场","静华集市","徐行嘉璞里市集","戬浜集贸市场"],"青浦区":["徐盈菜场"],"松江区":["嘉隆农贸市场"],"奉贤区":["百贤集贸市场","大贤农贸市场","海湾农贸市场","新贤农贸市场","青村农贸市场","泰日农贸市场","奉城集贸市场","肖塘农贸市场"],"金山区":["金山卫市场","山阳市场","枫湾路市场","城南市场"],"崇明区":["圆沙菜场","誉福菜场"]},"2025":{"浦东新区":["浦商菜市场沪东店","浦商邻里荟张桥店","浦商生鲜蔡路店","浦商菜市场康花河店","海鹏菜场","鹏海市场","公元集贸市场","周南集市","平安里市场","周浦集贸市场","周东市场","富民邻里荟三桥店","上钢菜场","富民邻里荟昌莲店","浦商生鲜高青店","兰陵集市","临沂菜场","浦商菜市场江镇店","潼港市场","思集荟菜场","秋岚市场","成真农贸","临书东生鲜农产品菜场","浦商生鲜冬融店","浦商菜市场航月店","万有菜市","吉家菜市场","浦商菜市场--福山店","浦商菜市场--瑞园店"],"黄浦区":["万有全普育菜市场"],"徐汇区":["古祥市集","嘉陵菜场","茶陵市集","双峰菜场"],"静安区":["跃康菜场","黄山菜场","康定菜场","兴泰菜场","芷江菜场","大沽菜场"],"长宁区":["虹康菜场","新遵义菜场","华山菜场","诸安浜菜场"],"普陀区":["李园市场","泰山市场","清涧市场","杏山市场","华丰市场"],"虹口区":["上海中广食集","三角地曲阳菜场","三角地大连菜场"],"杨浦区":["星杨永吉菜场","鞍山菜场","益理诚菜场"],"闵行区":["平阳集市","永通菜场","喜达多市集","珲农菜场"],"宝山区":["庙巷里市集","润通菜场","盛桥菜场"],"嘉定区":["清河菜场","马陆荣创市集","洪德集贸市场","惠嘉源集贸市场","菊胜集贸市场"],"青浦区":["绿晟农贸市场","白鹤菜场","大盈菜场","秀源路菜场","明珠路菜场","民惠菜场"],"松江区":["菜花泾农贸市场","望塔集市","富林市集","洸星菜场","车墩中心菜场"],"奉贤区":["如意市集","运河市集","鲜禾大嘴九华菜场","四团菜场","新美都菜场","胡桥菜场","优化菜场","钱桥菜场","平安菜场","鲜禾大嘴江海花园菜场","鲜禾大嘴正阳菜场"],"金山区":["万安市场","城河路市场"],"崇明区":["边玛市集","大新生态市集"]},"2026":{"浦东新区":["浦商邻里荟三林店","樱花菜场","浦乐生活浦兴店","品上生活中心菜场","浦商邻里荟江南山水店","浦乐生活玉盘市集","康叶集市","书房市集","浦商邻里荟莲溪店","浦商鲸选益江店","万有集市","浦商生鲜申城佳苑店","展凌菜场","星港菜场","浦商鲸选听民店","民生市集"],"黄浦区":["璟荟淞园市集","荟选露香园集"],"静安区":["曲沃菜场","兆基菜场","龙潭菜场"],"徐汇区":["悦申汇玖珑店","新罗秀菜场"],"长宁区":["安顺菜场","福全菜场"],"普陀区":["永昌万有新村路店","高陵集市"],"杨浦区":["心诚菜场","兴华市集"],"虹口区":["三角地车站北菜场","虹商好客广中菜场"],"闵行区":["繁兴菜食场","富国路菜场","爱博市场"],"宝山区":["绿叶菜市场月浦店","翼家菜场","春雷路菜场"],"嘉定区":["宝安农贸市场","书香嘉苑集贸市场","迎园荣创市集","裕民市集"],"青浦区":["南淀浦河菜场","赵屯菜场","凤坚塘菜场"],"奉贤区":["鲜禾大嘴育秀菜场","鲜禾大嘴新城菜场","亚川菜场"],"松江区":["泗泾北菜场"],"金山区":["金廊农贸市场"],"崇明区":["庙镇生态市集","横沙乡新岛生态市集"]}};
  const YEAR_INFO = {
    '2022': { total: 20, cap: '全市开展创建，20 家示范性智慧菜场' },
    '2023': { total: 25, cap: '纳入为民办实事项目，建成 25 家' },
    '2024': { total: 98, cap: '升级改造 98 家标准化菜市场' },
    '2025': { total: 93, cap: '升级改造 93 家标准化菜市场' },
    '2026': { total: 51, cap: '新一批 51 家升级改造菜市场名单公示' }
  };

  function initMap() {
    const box = $('[data-map]');
    if (!box) return;
    const paths = $$('.district', box);
    const nums = $$('.map-num', box);
    const slider = $('#yearRange', box);
    const ticks = $$('.map-ticks button', box);
    const playBtn = $('#mapPlay', box);
    const modeBtns = $$('.mode-btn', box);
    const pins = $$('.sample-pin', box);
    const namesList = $('#mapNames', box);
    const wrap = $('.map-wrap', box);
    const dName = $('#mapDName', box);
    const dCount = $('#mapDCount', box);
    const dUnit = $('#mapDUnit', box);
    const YEARS = ['2022', '2023', '2024', '2025', '2026'];
    let year = '2022';
    let picked = '浦东新区';
    let pickedPin = '阳普国和';
    let mode = 'years';
    let timer = null;

    const level = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : n <= 20 ? 4 : 5);

    const fillList = (items, emptyText = '本批名单无该区菜场') => {
      namesList.innerHTML = '';
      if (!items.length) {
        const li = document.createElement('li');
        li.className = 'is-empty';
        li.textContent = emptyText;
        namesList.appendChild(li);
        return;
      }
      items.forEach((n) => {
        const li = document.createElement('li');
        li.textContent = n;
        namesList.appendChild(li);
      });
    };

    const selectPin = (name) => {
      pickedPin = name;
      pins.forEach((p) => p.classList.toggle('is-picked', p.dataset.m === name));
      const pin = pins.find((p) => p.dataset.m === name);
      if (!pin) return;
      dName.textContent = pin.dataset.m;
      dCount.textContent = pin.dataset.n;
      dUnit.textContent = '条评价';
      fillList([`${pin.dataset.district} · ${pin.dataset.note}`]);
      namesList.classList.add('map-names--note');
    };

    const selectDistrict = (name) => {
      if (mode !== 'years') return;
      picked = name;
      const list = (MARKET_DATA[year] && MARKET_DATA[year][name]) || [];
      paths.forEach((p) => p.classList.toggle('is-picked', p.dataset.d === name));
      dName.textContent = name;
      dCount.textContent = String(list.length);
      dUnit.textContent = '家';
      namesList.classList.remove('map-names--note');
      fillList(list);
    };

    const setMode = (m) => {
      mode = m;
      box.dataset.mode = m;
      modeBtns.forEach((b) => {
        const on = b.dataset.mode === m;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      wrap.classList.toggle('is-samples', m === 'samples');
      if (m === 'samples') {
        $('#mapYear', box).textContent = '四家';
        $('#mapYearSuffix', box).textContent = '走访菜场';
        $('#mapTotal', box).textContent = '4';
        $('#mapTotalUnit', box).textContent = '家';
        $('#mapCap', box).textContent = '共 66 条大众点评评价 · 点按定位针查看';
        selectPin(pickedPin);
      } else {
        selectYear(year, true);
      }
    };

    const stopPlay = () => {
      if (timer) { clearInterval(timer); timer = null; }
      if (playBtn) { playBtn.setAttribute('aria-pressed', 'false'); playBtn.textContent = '▶ 播放 2022 → 2026'; }
    };

    const selectYear = (y, fromPlay = false) => {
      year = YEARS.includes(String(y)) ? String(y) : year;
      if (!fromPlay) stopPlay();
      if (slider) slider.value = year;
      ticks.forEach((t) => {
        const on = t.dataset.year === year;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-pressed', String(on));
      });
      $('#mapYear', box).textContent = year;
      $('#mapYearSuffix', box).textContent = '年 · 全市当批';
      $('#mapTotal', box).textContent = String(YEAR_INFO[year].total);
      $('#mapTotalUnit', box).textContent = '家';
      $('#mapCap', box).textContent = YEAR_INFO[year].cap;
      paths.forEach((p) => {
        const n = ((MARKET_DATA[year] || {})[p.dataset.d] || []).length;
        p.dataset.level = String(level(n));
        p.setAttribute('aria-label', `${p.dataset.d} ${n} 家`);
      });
      nums.forEach((t) => {
        const n = ((MARKET_DATA[year] || {})[t.dataset.countFor] || []).length;
        t.textContent = String(n);
        t.dataset.level = String(level(n));
      });
      selectDistrict(picked);
      if (window.__starSync) window.__starSync(year);
      if (window.__track) window.__track('years', year);
    };

    paths.forEach((p) => {
      p.setAttribute('tabindex', '0');
      p.addEventListener('click', () => selectDistrict(p.dataset.d));
      p.addEventListener('focus', () => selectDistrict(p.dataset.d));
      p.addEventListener('pointerenter', () => selectDistrict(p.dataset.d));
      p.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectDistrict(p.dataset.d); }
      });
    });

    ticks.forEach((t) => t.addEventListener('click', () => selectYear(t.dataset.year)));
    if (slider) {
      slider.addEventListener('input', () => selectYear(slider.value));
      slider.addEventListener('change', () => selectYear(slider.value));
    }
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (timer) { stopPlay(); return; }
        let i = YEARS.indexOf(year);
        if (i >= YEARS.length - 1) { selectYear('2022'); i = 0; }
        playBtn.setAttribute('aria-pressed', 'true');
        playBtn.textContent = '❚❚ 暂停';
        timer = setInterval(() => {
          i += 1;
          if (i >= YEARS.length - 1) {
            selectYear(YEARS[YEARS.length - 1], true);
            stopPlay();
          } else {
            selectYear(YEARS[i], true);
          }
        }, 1300);
      });
    }
    modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
    pins.forEach((pin) => {
      pin.addEventListener('click', () => { if (mode === 'samples') selectPin(pin.dataset.m); });
      pin.addEventListener('focus', () => { if (mode === 'samples') selectPin(pin.dataset.m); });
      pin.addEventListener('pointerenter', () => { if (mode === 'samples') selectPin(pin.dataset.m); });
    });

    window.__mapSelectDistrict = (name) => { if (mode === 'years') selectDistrict(name); };
    window.__mapSelectYear = (y) => selectYear(y);
    setMode('years');
    selectYear('2022');
  }


  const REVIEWS = [{"m":"阳普国和","d":"2026.11.4","s":"0.5","t":["价格","服务"],"x":"里面卖半成品那个女的，恶意乱收费。现在小年轻不愿意去菜场，就是这种人恶意收费，欺负人看不懂称。"},{"m":"阳普国和","d":"2026.11.6","s":"4","t":["环境","品类"],"x":"干干净净的菜场，面积挺大的，蔬菜水产熟食应有尽有"},{"m":"阳普国和","d":"2026.8.7","s":"0.5","t":["价格","服务"],"x":"这家菜场是真的贵的离谱，堪称是抢钱，一个迷你小西瓜卖十元一斤，盒马也才5块多一斤，而且态度还差的要命。这都什么年代了还有商家强买强卖，真的是黑"},{"m":"阳普国和","d":"2026.4.28","s":"4","t":["品类"],"x":"一家菜场，路边门面还有很多熟菜可以选"},{"m":"阳普国和","d":"2025.12.2","s":"5","t":["品类"],"x":"国和路这家菜场外面有蛮多熟食店的，菜场里面的摊位也蛮多的，买菜还是蛮方便的"},{"m":"阳普国和","d":"2025.11.1","s":"3.5","t":["环境","品类"],"x":"国和菜场环境挺干净的，摊位品类也很多"},{"m":"阳普国和","d":"2025.5.16","s":"5","t":["环境","价格"],"x":"市场里面品种挺多的，价格还挺实惠的，环境比较喧嚣热闹，总体感觉还可以"},{"m":"阳普国和","d":"2025.3.29","s":"0.5","t":["质量"],"x":"一小时前买了75元鱼，送的葱，到家烹调前洗了葱，手掌上留有的全是黑绿色的颜色，查询了才知道是有毒葱，太吓人了，咋有这样的摊位啊！"},{"m":"阳普国和","d":"2025.2.5","s":"4","t":["环境"],"x":"也是一个样板菜场，今年春节期间新闻频道有几秒的报道，周边全是三十年以上的成熟小区，人口密度大，因此菜场生意非常好，菜场的管理也比较走在前面，干净整洁"},{"m":"阳普国和","d":"2024.12.21","s":"4","t":["品类","价格","质量"],"x":"品类比较丰富，相比外面物价稍高，东西还是比较新鲜的"},{"m":"阳普国和","d":"2024.8.28","s":"3","t":["环境","品类","价格"],"x":"印象中的国和路菜场管理一流，干净卫生，品种繁多。但是不得不说，家常菜的成本属于不便宜的，或许贵有贵的道理吧！"},{"m":"阳普国和","d":"2024.3.15","s":"3.5","t":["价格"],"x":"算是个网红菜场了，一直上电视，菜价属于偏贵的"},{"m":"阳普国和","d":"2024.3.15","s":"5","t":["价格","环境","品类","质量"],"x":"菜品质量很好，种类也是比较多的，环境卫生还不错，价格也还可以"},{"m":"阳普国和","d":"2024.2.10","s":"0.5","t":["质量"],"x":"今天年初一想买点草莓，回到家准备清洗竟然有这么个大的已经腐烂的"},{"m":"阳普国和","d":"2023.12.12","s":"3.5","t":[],"x":"每日新闻中有介绍集市的特点与产品，有空过来验证一下"},{"m":"阳普国和","d":"2023.12.2","s":"0.5","t":["服务"],"x":"服务一塌糊涂，还搞什么外卖"},{"m":"阳普国和","d":"2023.1.29","s":"4.5","t":["品类","环境","科技"],"x":"品种丰富，被市场入口内的显示屏震撼了，分布注明，环境卫生很好"},{"m":"阳普国和","d":"2022.2.14","s":"4.5","t":["价格","质量","服务","环境"],"x":"市场价格有点高，但有品质保障，买放心，而且售后服务不错。环境不错、管理还蛮严格的"},{"m":"阳普国和","d":"2022.2.1","s":"0.5","t":["价格","服务"],"x":"态度差不说，里面的价格是周边最贵的吧？"},{"m":"花木樱花","d":"2026.7.21","s":"4","t":["价格","品类"],"x":"感觉摊位也不是很多，菜的价格也比外面稍微贵点，里面品种还是蛮多的"},{"m":"花木樱花","d":"2026.6.25","s":"5","t":["价格","环境","品类"],"x":"比超市还要干净，环境整洁敞亮，分区清晰，一应俱全。价格是比超市贵的。"},{"m":"花木樱花","d":"2026.10.30","s":"4","t":["价格","环境","品类"],"x":"整修以后环境整洁了不少，买菜还是舒适方便的，菜价水平也相对偏高。二楼以前还有粮油杂货缝纫铺等，现在被一家宁波餐厅整包了，好像有点单一了"},{"m":"花木樱花","d":"2026.11.24","s":"3.5","t":[],"x":"有一个类似于平价的区域，虽然看上去不怎么热闹吧，但感觉弄得还可以"},{"m":"花木樱花","d":"2026.11.16","s":"4.5","t":["价格","科技"],"x":"之前关了好久，重新开放的时候感觉整个feel都不一样了，很有现代化的感觉，就是价格也相对高一些"},{"m":"花木樱花","d":"2026.10.20","s":"4.5","t":["品类","环境","价格"],"x":"改建了不少时间，现在业态更丰富了，环境改善了不少。最重要的是，项目家门口的生鲜超市，菜场价格还是有优势的"},{"m":"花木樱花","d":"2026.9.20","s":"3.5","t":["价格","品类"],"x":"左手拐角海鲜贵不划算的，楼上开了个大酒楼奇奇怪怪的，以前上面卖针头线脑裁缝师傅维修布料多好可惜了。"},{"m":"花木樱花","d":"2026.9.6","s":"4","t":["环境","品类"],"x":"一楼的摊位不算太多，但是品种还算挺全的，环境挺干净的。"},{"m":"花木樱花","d":"2026.9.2","s":"3.5","t":["价格"],"x":"1楼进门右边一块是平价素菜，价格比较亲民。左边和原来一样，菜价比较高。"},{"m":"花木樱花","d":"2026.8.1","s":"5","t":["价格","服务"],"x":"大门进去右边都是性价比很高的日常蔬菜，新鲜也便宜，所有摊位服务都很好，想怎么切就给你怎么切"},{"m":"花木樱花","d":"2026.7.25","s":"4.5","t":["环境","价格","品类"],"x":"改造重开后成了花木片区的“网红菜场”，环境整洁明亮，最大亮点是平价菜区，菜价明显低于周边超市，是实打实的民生工程"},{"m":"花木樱花","d":"2026.7.22","s":"3.5","t":["价格","科技","管理"],"x":"先行营业的菜市场有“真的”平价肉摊，但仅坚持了一星期就彻底歇业了，猜是街道安排来捧场的。有所谓的平价蔬菜，其实就是处理不那么新鲜的蔬菜，但明码标价做得很好。菜市场门口有公平秤，试了下不会操作，也无工作人员可查询。有市场统一制作的价格牌，可惜时间久了，有部分看不清楚了，市场管理者也不做检查督促，久而久之是不是会不再明码标价待观察。"},{"m":"花木樱花","d":"2026.7.10","s":"0.5","t":["质量","价格"],"x":"避雷后面猪肉旁边的海鲜店，他家的虾都是死的，还贼贵"},{"m":"花木樱花","d":"2026.7.2","s":"0.5","t":["品类","管理"],"x":"花木行政区，造了一个这个段位的城市新市集是我万万没想到的，面子工程大于实用性，门面一看都是关系户，市集里几乎没有什么可买，与改造前的烟火样差一个织女星距离。这里是浦东很富裕的街道，管理者和领导们多为居民考虑考虑"},{"m":"花木樱花","d":"2026.4.20","s":"4","t":["价格","环境"],"x":"东西比以前的小贵一点，环境很好"},{"m":"花木樱花","d":"2026.3.31","s":"3.5","t":["环境"],"x":"目前大致看了一下，改造不成功，环境变化及设计落后，串味的现象也很严重。对于招商情况看上去也不行，呵呵了"},{"m":"真如高陵","d":"2026.11.14","s":"2","t":["环境","管理"],"x":"冷冷清清。开设的内容面面俱到，实际使用价值却不大，再看这次集市门面的设计，是为了漂亮还是为了砸钱？最简单的，去闻一下直达电梯里的味道，有人管理吗？"},{"m":"真如高陵","d":"2026.12.5","s":"3.5","t":["品类","环境"],"x":"专门冲着网上的网红菜场来，到了还是挺失望的。因为要开新店，区域围着绿色施工围挡，空气也不好。不过烟火气还是有的，店都在。"},{"m":"真如高陵","d":"2026.10.5","s":"5","t":["环境","品类"],"x":"不像普通菜场，更像一个干净又有氛围感的室内小镇，里面还有很多早餐小吃店"},{"m":"真如高陵","d":"2026.10.21","s":"3.5","t":["价格","品类"],"x":"价格不便宜但是一次性能买到基本的海鲜蔬果肉食"},{"m":"真如高陵","d":"2026.10.20","s":"3","t":["管理"],"x":"网红菜市场，硬件升级了，但软件还是没啥提升，既然品牌扩张了，就该管理起来"},{"m":"真如高陵","d":"2026.10.11","s":"3.5","t":["价格"],"x":"这菜场价格偏贵，以后不去了，性价比没有"},{"m":"真如高陵","d":"2026.8.4","s":"2.5","t":["价格"],"x":"这个菜市场的东西比门口路边的餐铺要贵1/5，冷冷清清，真的是市政门面工程，没啥人的和以前的高陵菜场人气差多了"},{"m":"真如高陵","d":"2026.6.18","s":"3.5","t":["环境"],"x":"改建后还是挺有特色的，门口的商铺很冷落，没太多东西逛，弄得也不是特别干净地上有点滑的"},{"m":"真如高陵","d":"2026.12.2","s":"3","t":["环境","管理"],"x":"网红市场过誉了，消费和维护都托不起高质量的网红菜场概念，产品和环境显得有点low"},{"m":"真如高陵","d":"2026.11.24","s":"5","t":["品类","环境","价格","服务"],"x":"品类特别齐全，摊位排布整齐，大部分摊主都很实在，称重公道，菜价亲民"},{"m":"真如高陵","d":"2026.11.14","s":"4.5","t":["品类"],"x":"品种丰富，早上9点来的，人不是很多"},{"m":"真如高陵","d":"2026.11.2","s":"5","t":["环境","价格"],"x":"第一次路过来打卡网红集市！进去后发现装修很复古很有老上海的风格！别的感觉价格不是便宜对比外面"},{"m":"真如高陵","d":"2026.10.25","s":"4.5","t":["品类"],"x":"菜比较多的，而且还是比较新鲜的，半成品菜蛮多的，买回来自己加工一下，比较方便的"},{"m":"真如高陵","d":"2026.10.11","s":"3.5","t":["价格","环境","品类"],"x":"这里算是一个网红市场了，卫生很干净，里面有菜、肉、海鲜各种摊位，布局也很合理，东西种类很齐全，但是价格相较一般菜场感觉要贵不少"},{"m":"真如高陵","d":"2026.10.9","s":"4.5","t":["价格","环境"],"x":"比较高规格的菜市场综合体，价格在真如属于偏高，优点环境不错，缺点整体性价比不高"},{"m":"真如高陵","d":"2026.10.3","s":"4.5","t":["环境","服务","价格"],"x":"本来冲着热闹来的，环境比较好，地面也比较干净，服务方面更是热情。没什么特别惊艳的摊位，但性价比还是比较高"},{"m":"乌中市集","d":"2026.12.19","s":"2","t":["环境","品类","价格"],"x":"超级小一个菜场，五到十分钟上下两层楼逛完，还没电梯。东西品种也不多，摆的挺好的，估计不便宜。"},{"m":"乌中市集","d":"2026.7.25","s":"5","t":["质量","价格","服务"],"x":"东西都很新鲜，价格比家附近的菜场略贵一点点。老板们的外语很流利，时不时会有老外进来转转。"},{"m":"乌中市集","d":"2026.12.7","s":"5","t":["环境","价格"],"x":"市场里很干净，蔬菜瓜果也摆得很整齐，价格比一般的菜市场要贵上一点，但卖相更好"},{"m":"乌中市集","d":"2026.12.11","s":"4.5","t":["环境"],"x":"现在热度已经没有以前那么高了，但难能可贵的是依旧保持着开业以来的干净与整洁"},{"m":"乌中市集","d":"2026.12.14","s":"4","t":["品类"],"x":"地方真的不大！虽然房子修得挺有特色，但真正体现菜市场功能的摊位并不是很多。网红打卡的不少，住在周边的老百姓真正来这里买菜的可能并不是很多。旁边要是有大型的菜市场，可能还是会更愿意去那种。"},{"m":"乌中市集","d":"2026.12.11","s":"4.5","t":["价格"],"x":"其实价格也不算贵了，比起社区菜市场甚至还便宜，不知道节假日会不会涨价"},{"m":"乌中市集","d":"2026.12.4","s":"0.5","t":["环境","管理","价格"],"x":"门头装修复古吸睛，适合拍照打卡。但菜场里面却落差巨大，纸箱、泡沫箱随意堆放，明显管理松散；且菜价偏高、菜品新鲜度一般。"},{"m":"乌中市集","d":"2026.11.24","s":"5","t":["环境","品类","管理"],"x":"整体环境非常整洁，种类很齐全，菜场一看就是管理很严格，旁边还有一个投诉机制的公示"},{"m":"乌中市集","d":"2026.11.13","s":"3","t":["环境","价格"],"x":"也就是一个非常普通的菜市场，莫名其妙带火了，现在算是比较干净卫生，里面的菜品和外面价格也差不多"},{"m":"乌中市集","d":"2026.11.7","s":"3.5","t":["环境","品类"],"x":"网红菜场，外国人都来打卡，菜场是很干净，就是品种太少了，熟菜卖相也不灵"},{"m":"乌中市集","d":"2026.11.3","s":"5","t":["环境","管理"],"x":"这家菜市场人很少，里面收拾的非常干净，能管理和经营的这么好，可见倾注了很大的精力"},{"m":"乌中市集","d":"2026.10.30","s":"4.5","t":["品类","价格"],"x":"开在梧桐区的网红菜场，品种不多，价格偏贵"},{"m":"乌中市集","d":"2026.10.8","s":"0.5","t":["服务"],"x":"花店老板非常拽，买个小菊花拍了几分钟照片，老板说你们别在这拍照，你们这样客人都不来了"},{"m":"乌中市集","d":"2026.9.21","s":"3.5","t":["品类","环境"],"x":"地方很小，各个品类就一个卖家，没有竞争也称不上集市吧。网上一直捧，说是不像传统菜场脏乱。那大概率是逛的地方不对，现在热闹点的地方，菜市场都是很干净的。这个市集就是个噱头吧，高级地段的点缀。"},{"m":"乌中市集","d":"2026.9.11","s":"3.5","t":["品类","价格"],"x":"市集里的蔬菜摊位很少，而且菜也有点焉焉的。花铺挺吸引人，看着花的品种也挺多，但是价格实在有点小贵。只是鲜花的话，叮咚和盒马的价格都比这里优惠。"}];

  /* 9. 引子 03：点选话题切换真实评论 -------------------------------- */
  function initReviews() {
    $$('[data-reviews]').forEach((box) => {
      const tabs = $$('.topic-bars [role="tab"]', box);
      const cards = $$('.review-card', box);
      const dotsBox = $('#reviewDots', box);
      const stage = $('.review-stage', box);
      if (!tabs.length) return;
      const MARKET_CLASS = { '阳普国和': 'a', '花木樱花': 'b', '真如高陵': 'c', '乌中市集': 'd' };
      const MARKET_COLOR = { a: '#B85236', b: '#7F9050', c: '#C7A34D', d: '#6C4B8E' };
      let dynamic = null;
      if (stage) {
        dynamic = document.createElement('article');
        dynamic.className = 'review-card';
        dynamic.id = 'reviewDynamic';
        dynamic.innerHTML = '<header><span class="review-topic" id="rdTopic"></span><span class="review-stars" id="rdStars"></span></header><p id="rdText"></p><footer id="rdFoot"></footer>';
        stage.appendChild(dynamic);
      }
      const dots = [];
      if (dotsBox && typeof REVIEWS !== 'undefined') {
        REVIEWS.forEach((r, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.dataset.i = String(i);
          const mk = MARKET_CLASS[r.m] || 'a';
          b.style.setProperty('--c', MARKET_COLOR[mk]);
          b.setAttribute('aria-label', `${r.m} ${r.d} ${r.s} 星`);
          b.title = `${r.m} · ${r.d} · ${r.s} 星`;
          dotsBox.appendChild(b);
          dots.push(b);
        });
      }
      const showDynamic = (i) => {
        const r = REVIEWS[i];
        if (!r || !dynamic) return;
        dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
        cards.forEach((c) => c.classList.remove('is-active'));
        $('#rdTopic', dynamic).textContent = (r.t.length ? r.t.join(' · ') : '未分类');
        $('#rdStars', dynamic).textContent = `★ ${r.s}`;
        $('#rdText', dynamic).textContent = `“${r.x}”`;
        $('#rdFoot', dynamic).textContent = `${r.m} · ${r.d} · 大众点评`;
        dynamic.classList.add('is-active');
      };
      const select = (topic, focus = false) => {
        tabs.forEach((t) => {
          const on = t.dataset.topic === topic;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          if (on && focus) t.focus();
        });
        if (dynamic) dynamic.classList.remove('is-active');
        cards.forEach((c) => c.classList.toggle('is-active', c.dataset.review === topic));
        dots.forEach((d, k) => {
          const r = REVIEWS[k];
          const hit = r.t.includes(topic) || (topic === '商品种类' && r.t.includes('品类'));
          d.classList.toggle('is-dim', !hit);
          d.classList.remove('is-on');
        });
      };
      dots.forEach((d) => d.addEventListener('click', () => showDynamic(Number(d.dataset.i))));
      tabs.forEach((tab, i) => {
        tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
        tab.addEventListener('click', () => { select(tab.dataset.topic); if (window.__track) window.__track('topics', tab.dataset.topic); });
        tab.addEventListener('keydown', (e) => {
          let next = null;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          if (next === null) return;
          e.preventDefault();
          select(tabs[next].dataset.topic, true);
          if (window.__track) window.__track('topics', tabs[next].dataset.topic);
        });
      });
      const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[tabs.length - 1];
      select(current.dataset.topic);
    });
  }

  /* 9b. 漫画分镜弹层 -------------------------------------------------- */
  const COMICS = {
    door: {
      title: '漫画分镜 · 门口问价',
      panels: [
        ['assets/img/produce.jpg', '50% 45%', '老板，这菜多少钱一斤？', '你停在摊前，先问一句。'],
        ['assets/img/hero-market.jpg', '50% 40%', '今天的青菜，多少钱？', '抬头是市场数据大屏，摊位前是熟悉的脸。'],
        ['assets/img/stall.jpg', '50% 45%', '拿好，一把青菜。', '问价、挑菜、称重、付款，拎着袋子回家。']
      ]
    },
    stall: {
      title: '漫画分镜 · 摊前找价',
      panels: [
        ['assets/img/real/price-paper.jpg', '50% 30%', '这张价目表写了青菜。', '你凑近看打印的价目表。'],
        ['assets/img/real/price-eink.jpg', '50% 40%', '屏幕上的价格，和刚才一样吗？', '电子价目屏亮着，另一种写法。'],
        ['assets/img/stall.jpg', '50% 45%', '还是问一句吧。', '选定摊位后，问一句最快。']
      ]
    },
    home: {
      title: '漫画分镜 · 回家',
      panels: [
        ['assets/img/home.jpg', '50% 55%', '青菜到家了。', '你把袋子放在厨房桌上。'],
        ['assets/img/real/receipt.jpg', '50% 25%', '小票还在口袋里。', '手机只显示付了多少钱，小票上才有重量和单价。'],
        ['assets/img/real/scan.jpg', '50% 12%', '扫一下，看看它从哪来。', '扫码显示来自批发市场；再往前，查不到了。']
      ]
    }
  };
  function initComics() {
    $$('.comic-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = COMICS[btn.dataset.comic];
        if (!c || !window.__openModal) return;
        const html = `<div class="comic-grid">${c.panels.map((p, i) => `<figure class="comic-panel"><div class="comic-panel__img" style="background-image:url('${p[0]}');background-position:${p[1]}"><span class="comic-panel__no">${i + 1}</span><span class="comic-panel__bubble">${p[2]}</span></div><figcaption>${p[3]}</figcaption></figure>`).join('')}</div><p class="comic-caption">漫画分镜仅作叙事辅助；所有数字与结论以正文与数据说明为准。</p>`;
        window.__openModal(c.title, html);
      });
    });
  }

  /* 10. 第四幕 01：流通链反向追溯动画 ------------------------------ */
  function initTrace() {
    const chain = $('.chain');
    if (!chain) return;
    const nodes = $$('.chain__node', chain);
    const play = () => {
      const lit = [3, 2, 1];
      if (reduced()) {
        nodes.forEach((n, i) => { if (i >= 1) n.classList.add('is-lit'); });
        return;
      }
      lit.forEach((idx, k) => setTimeout(() => nodes[idx] && nodes[idx].classList.add('is-lit'), 300 + k * 650));
    };
    if (!('IntersectionObserver' in window)) { play(); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { play(); io.disconnect(); }
      });
    }, { threshold: 0.45 });
    io.observe(chain);
  }


  /* 11. 通用弹层：照片放大 / 报告原文 / 评分细则 --------------------- */
  function initModal() {
    const modal = $('#modal');
    if (!modal) return;
    const titleEl = $('#modalTitle', modal);
    const bodyEl = $('#modalBody', modal);
    let lastFocus = null;

    const open = (title, html) => {
      lastFocus = document.activeElement;
      titleEl.textContent = title || '';
      bodyEl.innerHTML = html || '';
      modal.hidden = false;
      document.body.classList.add('modal-open');
      const closeBtn = $('.modal__close', modal);
      if (closeBtn) closeBtn.focus();
    };
    const close = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    window.__openModal = open;

    modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });

    $$('[data-modal-title]').forEach((btn) => {
      btn.addEventListener('click', () => open(btn.dataset.modalTitle, btn.dataset.modalBody));
    });

    $$('.zoomable').forEach((el) => {
      const img = el.querySelector('img');
      if (!img) return;
      const caption = el.dataset.caption || img.alt || '';
      const show = () => open('实拍照片', `<figure class="modal-photo"><img src="${img.getAttribute('src')}" alt="${img.alt}"><figcaption>${caption}</figcaption></figure>`);
      el.addEventListener('click', show);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); }
      });
    });
  }

  /* 12. 第二幕 01：投资色块点选明细 ---------------------------------- */
  function initInvest() {
    const detail = $('#tmDetail');
    const blocks = $$('.tm__block, .tm-mini');
    if (!detail || !blocks.length) return;
    const ITEMS = [
      ['普通智慧电子秤', '58 套 × 4000 元 = 23.2 万元 · 占 57.97%（电子秤合计 28.6 万元 · 71.46%）'],
      ['带识别功能的电子秤', '12 套 × 4500 元 = 5.4 万元 · 占 13.49%'],
      ['大数据分析平台', '1 套 × 50000 元 = 5 万元 · 占 12.49%'],
      ['智慧客流采集系统', '12 套 × 2100 元 = 2.52 万元 · 占 6.3%'],
      ['弱电布线', '1 项 × 15000 元 = 1.5 万元 · 占 3.75%'],
      ['智慧农残检测', '1 套 × 9000 元 = 0.9 万元 · 占 2.25%'],
      ['信息化管理平台', '1 套 × 5000 元 = 0.5 万元 · 占 1.25%'],
      ['市场信息公示大屏', '1 套 × 5000 元 = 0.5 万元 · 占 1.25%'],
      ['放心农贸展示系统', '1 套 × 5000 元 = 0.5 万元 · 占 1.25%']
    ];
    const select = (i) => {
      blocks.forEach((b, k) => {
        b.classList.toggle('is-picked', k === i);
        b.setAttribute('aria-pressed', String(k === i));
      });
      const [name, desc] = ITEMS[i] || ITEMS[0];
      detail.innerHTML = `<b>${name}</b><span>${desc}</span>`;
    };
    blocks.forEach((b, i) => {
      b.setAttribute('role', 'button');
      b.setAttribute('tabindex', '0');
      b.addEventListener('click', () => { select(i); if (window.__track) window.__track('costs', ITEMS[i][0]); });
      b.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); if (window.__track) window.__track('costs', ITEMS[i][0]); }
      });
    });
    select(0);
  }

  /* 13. 第四幕 01：点击流通链节点反向追溯 ---------------------------- */
  function initChain() {
    const chain = $('.chain');
    if (!chain) return;
    const nodes = $$('.chain__node', chain);
    const lightTo = (from) => {
      nodes.forEach((n, i) => n.classList.toggle('is-lit', i >= Math.max(1, from)));
    };
    nodes.forEach((n, i) => {
      n.setAttribute('tabindex', '0');
      n.setAttribute('role', 'button');
      n.addEventListener('click', () => lightTo(i));
      n.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lightTo(i); }
      });
    });
  }


  /* 14. 第二幕 02：识别流程步骤条 ------------------------------------ */
  function initFlow() {
    const box = $('[data-flow]');
    if (!box) return;
    const steps = $$('.flow7--interactive button', box);
    const count = $('#flowCount', box);
    const text = $('#flowText', box);
    const next = $('#flowNext', box);
    if (!steps.length) return;
    let cur = 0;
    const select = (i) => {
      cur = (i + steps.length) % steps.length;
      steps.forEach((b, k) => b.classList.toggle('is-on', k === cur));
      count.textContent = `第 ${cur + 1} 步 / ${steps.length}`;
      text.textContent = steps[cur].querySelector('b').textContent;
    };
    steps.forEach((b, i) => {
      b.tabIndex = i === 0 ? 0 : -1;
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % steps.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + steps.length) % steps.length;
        if (n === null) return;
        e.preventDefault();
        select(n);
        steps[n].focus();
      });
    });
    if (next) next.addEventListener('click', () => { select(cur + 1); steps[cur].focus(); });
    select(0);
  }

  /* 15. 第二幕 04：70 / 30 朝向切换 ---------------------------------- */
  function initFacing() {
    const grid = $('.scale-grid');
    if (!grid) return;
    const btns = $$('.ratio-toggle');
    const set = (r) => {
      grid.classList.toggle('focus-30', r === '30');
      grid.classList.toggle('focus-70', r === '70');
      btns.forEach((b) => {
        const on = b.dataset.ratio === r;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
    };
    btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.ratio)));
    set('70');
  }

  /* 16. 第一幕 04：S 形复盘时间线 ------------------------------------ */
  const RECAP_ITEMS = [
    ['门口大屏', '四个栏目，参考度多为低；找到青菜价，走到摊位前仍可能要再问一句。'],
    ['四块大屏', '仅一块正常展示；停留阅读者不到路过总人数的 5%。'],
    ['熟客网络', '大多数是熟客；大屏有必要，却又没那么必要。'],
    ['摊位价目表', '纸质、小黑板、电子并存；选定摊位后，问一句就够了。']
  ];
  function initRecapCurve() {
    const box = $('[data-recap]');
    if (!box) return;
    const nodes = $$('.scurve__node', box);
    const title = $('#scurveTitle', box);
    const text = $('#scurveText', box);
    if (!nodes.length) return;
    const select = (i, focus = false) => {
      nodes.forEach((n, k) => {
        const on = k === i;
        n.classList.toggle('is-on', on);
        n.setAttribute('aria-selected', String(on));
        n.tabIndex = on ? 0 : -1;
        if (on && focus) n.focus();
      });
      title.textContent = `${i + 1} · ${RECAP_ITEMS[i][0]}`;
      text.textContent = RECAP_ITEMS[i][1];
    };
    nodes.forEach((n, i) => {
      n.addEventListener('click', () => select(i));
      n.addEventListener('pointerenter', () => select(i));
      n.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % nodes.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + nodes.length) % nodes.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = nodes.length - 1;
        if (next === null) return;
        e.preventDefault();
        select(next, true);
      });
    });
    select(0);
  }


  /* 17. 自定义蔬菜光标：跟随指针，点击切换颜色 ---------------------- */
  function initCursor() {
    const el = $('#cursor');
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    document.body.classList.add('has-cursor');
    el.style.opacity = '1';
    const palettes = [
      ['#C68842', '#435C37'],
      ['#B85236', '#5A6B3D'],
      ['#B7C581', '#435C37'],
      ['#6C4B8E', '#7F9050'],
      ['#C7A34D', '#586447']
    ];
    let idx = 0;
    let popTimer = null;
    const interactive = 'a, button, [role="button"], .zoomable, .district, .sample-pin, .flip, .tm__block, .tm-mini, .ratio-toggle, .topic-bars button, .scurve__node, .chain__node, .modal__close, input[type="range"]';

    const move = (e) => {
      el.style.setProperty('--x', `${e.clientX - 17}px`);
      el.style.setProperty('--y', `${e.clientY - 21}px`);
      const t = e.target;
      const over = !!(t && t.closest && t.closest(interactive));
      el.classList.toggle('is-link', over);
      el.classList.toggle('is-native', over);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      move(e);
      const [main, leaf] = palettes[idx % palettes.length];
      idx += 1;
      el.style.setProperty('--cur-main', main);
      el.style.setProperty('--cur-leaf', leaf);
      el.classList.add('is-pop');
      clearTimeout(popTimer);
      popTimer = setTimeout(() => el.classList.remove('is-pop'), 160);
    });
    document.addEventListener('pointerleave', () => { el.style.opacity = '0'; });
    document.addEventListener('pointerenter', () => { el.style.opacity = '1'; });
  }


  /* 18. 开场 Loading：果蔬掉落 + 静音选择 + 环境音 -------------------- */
  function initLoader() {
    const loader = $('#loader');
    if (!loader) { document.body.classList.remove('is-loading'); return; }
    const fall = $('#loaderFall', loader);
    const audio = $('#ambience');
    const toggle = $('#soundToggle');
    const SYMS = ['v-tomato', 'v-carrot', 'v-leaf', 'v-eggplant', 'v-pumpkin', 'v-corn', 'v-potato', 'v-strawberry', 'v-apple', 'v-pear', 'v-broccoli', 'v-mushroom', 'v-chili', 'v-peach', 'v-lemon', 'v-garlic', 'v-basket'];
    let finished = false;
    let running = true;
    let items = [];
    let last = 0;
    let spawnAcc = 0;
    const rand = (a, b) => a + Math.random() * (b - a);

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    const makeDrop = (x, y, size) => {
      const el = document.createElement('div');
      el.className = 'drop';
      el.style.setProperty('--s', `${size}px`);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(0deg)`;
      el.innerHTML = `<svg viewBox="0 0 64 64"><use href="#${SYMS[Math.floor(Math.random() * SYMS.length)]}"/></svg>`;
      fall.appendChild(el);
      return el;
    };

    // 减少动态效果：静态摆一圈果蔬，不持续掉落
    if (reduced()) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      for (let i = 0; i < 14; i++) {
        const size = rand(34, 60);
        const x = rand(20, Math.max(40, W - size - 20));
        makeDrop(x, H - size - rand(18, 40), size);
      }
      items = [];
    } else {
      const spawn = (initial = false) => {
        if (items.length > 60) return;
        const size = rand(34, 76);
        const x = rand(8, Math.max(20, window.innerWidth - size - 8));
        const startY = initial ? rand(-size, window.innerHeight * 0.55) : -size - rand(0, 80);
        const el = makeDrop(x, startY, size);
        items.push({ el, x, y: startY, vy: rand(40, 160), vx: rand(-70, 70), rot: rand(-30, 30), vr: rand(-130, 130), size, rest: 0, fade: false, fadeT: 0 });
      };
      for (let i = 0; i < 10; i++) spawn(true);
      const frame = (ts) => {
        if (!running) return;
        const dt = Math.min(.034, (ts - last) / 1000 || .016);
        last = ts;
        const W = window.innerWidth;
        const H = window.innerHeight;
        const floor = H - 22;
        spawnAcc += dt;
        while (spawnAcc > .16) { spawnAcc -= .16; spawn(); }
        items.forEach((it) => {
          if (it.fade) {
            it.fadeT += dt;
            if (it.fadeT > .55) { it.el.remove(); it.dead = true; }
            return;
          }
          it.vy += 2100 * dt;
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          it.rot += it.vr * dt;
          if (it.x < 6) { it.x = 6; it.vx = Math.abs(it.vx) * .6; }
          if (it.x + it.size > W - 6) { it.x = W - 6 - it.size; it.vx = -Math.abs(it.vx) * .6; }
          if (it.y + it.size >= floor) {
            it.y = floor - it.size;
            if (it.vy > 170) {
              it.vy = -it.vy * .56;
              it.vx *= .84;
              it.vr *= .58;
            } else {
              it.vy = 0;
              it.vx *= .8;
              it.vr *= .6;
              if (Math.abs(it.vx) < 6) it.vx = 0;
              it.rest += dt;
              if (it.rest > 1.5 && Math.abs(it.vx) < 20) {
                it.fade = true;
                it.el.classList.add('is-fading');
              }
            }
          }
          it.el.style.transform = `translate3d(${it.x.toFixed(1)}px, ${it.y.toFixed(1)}px, 0) rotate(${it.rot.toFixed(1)}deg)`;
        });
        items = items.filter((it) => !it.dead);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    const setToggle = (on) => {
      if (!toggle) return;
      toggle.hidden = false;
      toggle.setAttribute('aria-pressed', String(on));
      toggle.setAttribute('aria-label', on ? '关闭环境音' : '开启环境音');
      toggle.title = on ? '环境音：开（点击关闭）' : '环境音：关（点击开启）';
      toggle.classList.toggle('is-on', on);
    };

    const playAudio = () => {
      if (!audio) return;
      audio.volume = 0.32;
      audio.play().then(() => setToggle(true)).catch(() => setToggle(false));
    };
    const stopAudio = () => { if (audio) audio.pause(); setToggle(false); };

    const finish = (withSound) => {
      if (finished) return;
      finished = true;
      if (withSound) playAudio(); else setToggle(false);
      loader.classList.add('is-leaving');
      document.body.classList.remove('is-loading');
      window.setTimeout(() => {
        loader.hidden = true;
        running = false;
        items.forEach((it) => it.el && it.el.remove());
        items = [];
      }, 700);
    };

    const soundBtn = $('#enterSound', loader);
    const muteBtn = $('#enterMute', loader);
    if (soundBtn) soundBtn.addEventListener('click', () => finish(true));
    if (muteBtn) muteBtn.addEventListener('click', () => finish(false));
    if (toggle) {
      toggle.addEventListener('click', () => {
        if (audio && !audio.paused) stopAudio();
        else playAudio();
      });
    }
    if (audio) audio.addEventListener('pause', () => setToggle(false));
  }


  /* 19. 每屏数据说明弹层 ---------------------------------------------- */
  const DATA_NOTES = {
    's-intro-2': {
      title: '上海 16 区改造名单 · 数据说明',
      html: '<p><b>样本：</b>2022—2026 年五批名单，共 287 条菜场记录，覆盖上海 16 个行政区（附录 1 历年进展 + 五批全名单）。</p><p><b>口径：</b>2022—2023 统计示范性智慧菜场；2024 年起统计标准化菜市场升级改造项目；2026 年为 11 月公示数据。按当批名单统计，各年不累计。</p><p><b>更新：</b>2026-12-21。2026 年完成数尚未公布，页面只显示公示数 51 家。</p>'
    },
    's-intro-3': {
      title: '66 条大众点评评价 · 数据说明',
      html: '<p><b>样本：</b>4 家菜场共 66 条评价（阳普国和 19、花木樱花 16、真如高陵 16、乌中市集 15），由小组手动收集（附录 2）。</p><p><b>方法：</b>按评论内容人工归入 7 类话题；单条可涉及多个话题，合计 129 次提及；2 条未涉及所列话题。结果仅反映本次收集的样本，不能代表全部消费者。</p><p><b>展示：</b>评论卡为原文节选，保留星级、菜场与日期。</p>'
    },
    's-find-1': {
      title: '四栏目大屏示意 · 数据说明',
      html: '<p><b>来源：</b>四家菜场现场观察与管理人员访谈；示意图据走访拍摄的大屏重绘，只保留与菜价相关的四个栏目。</p><p><b>局限：</b>不同菜场的栏目设置、采集范围、更新频率存在差异；图中不包含实时价格数据。</p>'
    },
    's-find-3': {
      title: '大屏状态与熟客网络 · 数据说明',
      html: '<p><b>样本：</b>4 家走访菜场（便利样本，不推算全市比例）。</p><p><b>口径：</b>「不到路过总人数的 5%」来自现场观察；熟客网络为关系示意，不是调研统计图。</p><p><b>来源：</b>走访观察、管理人员访谈。</p>'
    },
    's-find-4': {
      title: '三种价目表 · 数据说明',
      html: '<p><b>来源：</b>配备率来自四家菜场走访观察；更新频率与呈现情况来自商户、管理人员访谈；电子价目表可用屏幕 8/52 来自部分菜场走访统计。</p><p><b>局限：</b>样本为 4 家菜场，不推算全上海；价目表照片为实拍，价格仅作呈现方式示例。</p>'
    },
    's-scale-1': {
      title: '崇明中兴镇改造费用 · 数据说明',
      html: '<p><b>来源：</b>《中兴镇农贸市场生态市集标准化改造工程可行性研究报告》（崇明区中兴镇人民政府 2023 年 7 月公开，正文第 40—44 页）。</p><p><b>口径：</b>整体 364.96 万元 = 智慧管理系统 40.02 万元 + 其余改造及相关费用 324.94 万元；智慧系统内 9 个分项合计 40.02 万元，其中普通电子秤 23.2 万元、带识别电子秤 5.4 万元。</p><p><b>注意：</b>此处的 4000 / 4500 元为采购单价；第二幕 03 的 3750 / 4600 元为澎湃研究所 2025 年调研的售价口径，两者不同。</p>'
    },
    's-scale-2': {
      title: '电子秤配备与识别流程 · 数据说明',
      html: '<p><b>来源：</b>四家菜场走访观察；配备比例、完好率、使用率均为 100%。</p><p><b>流程：</b>依现场操作整理；并非所有商户都会使用全部功能，有商户表示只用称重和调整参数。</p>'
    },
    's-scale-3': {
      title: '电子秤成本 · 数据说明',
      html: '<p><b>来源：</b>澎湃研究所 2025 年调研：一台智慧电子秤 3750 元、AI 智慧电子秤 4600 元，由商户承担；市场业主承担智慧大屏、管理软件、巡检设备等。</p><p><b>维护与弃用：</b>普陀区绩效评价报告记录部分商户因使用不便弃用电子秤；设备老化、屏幕损坏、网络不稳定带来持续维护需求。</p>'
    },
    's-scale-4': {
      title: '秤面朝向与安心机制 · 数据说明',
      html: '<p><b>样本：</b>30% 的电子秤屏幕初始未朝向消费者，来自走访的一家菜场观察，不代表四家平均。</p><p><b>来源：</b>防篡改、统一联网信息来自菜场管理人员访谈口述；乌中市集双语服务提示为实拍。</p>'
    },
    's-account-1': {
      title: '销售记录与后台 · 数据说明',
      html: '<p><b>来源：</b>景忠英（黄浦区巨鹿马立斯菜场蔬菜摊主）2023 年采访；管理人员访谈（参考成交价计算均价或中位数，用于校准平价区定价）。</p><p><b>说明：</b>交易卡与后台表格为简化示意，不含真实交易记录。</p>'
    },
    's-account-2': {
      title: '平价菜 · 数据说明',
      html: '<p><b>主体区分：</b>180㎡、每日 80 余种来自花木幸福里樱花市集（2026 年政府开放月报道）；15%–20% 来自江桥、西郊批发市场；20 个基本品种、销量约 50%、均价比市场价低约 20% 来自浦东新区商务委 2024-08-29 报道。</p><p><b>评分细则：</b>《2024 年度浦东新区“菜篮子”工作考核方案》附件 4：管理规范 20、食品安全 15、保供稳价 35、产销对接 10、居民满意度 20。</p><p><b>推算：</b>「品种数约 30%」由 20 个基本品种 ÷ 在售六七十种推算（约 29%–33%），为约数。</p>'
    },
    's-account-3': {
      title: '数据对接 · 数据说明',
      html: '<p><b>来源：</b>普陀区 2025 年 7 月《政策支出绩效评价报告——菜场智慧化改造补贴》第 63—65 页，C313 数据对接能力权重 2 分、实得 1 分。</p><p><b>原文：</b>「桂巷市场和甘泉农贸市场接入数据，枫桥农贸市场、洪新泰集市、永昌集市蓝田店、永昌集市龙盛店、永昌集市泰山店、真如高陵集市未接入数据。」</p><p><b>补充：</b>另有 5 家仍保有当年 5 月完整销售额（据报告与脚本）；2026 年真如高陵集市再次启动升级改造。</p>'
    },
    's-account-4': {
      title: '平价菜柜审计 · 数据说明',
      html: '<p><b>来源：</b>浦东新区审计局 2025 年 9 月公开的 2024 年度本级预算执行和其他财政收支审计工作报告。</p><p><b>原文：</b>「2021 年和 2023 年分别有 48 个和 35 个平价菜柜的全年零售量未达到区文件要求，即平价菜柜年零售量不低于 50 吨」「个别基础菜品的销售单价高于指导价」；审计年度内平价菜柜平均在营数约 90 个。</p>'
    },
    's-home-1': {
      title: '小票与溯源 · 数据说明',
      html: '<p><b>来源：</b>乌中市集购买水果的购物小票与扫码结果实拍；摊位电话、人员姓名、供应商与联系人信息已打码或裁去。</p><p><b>结果：</b>扫码只显示水果来自同一家批发市场，具体产区、种植基地没有进一步信息；流通链为示意。</p>'
    },
    's-home-2': {
      title: '长宁蔬菜追溯 · 数据说明',
      html: '<p><b>来源：</b>长宁区 2022 年度菜市场建设与管理经费项目绩效评价报告（第 49 页）。</p><p><b>事实：</b>猪肉、粮油等已可通过不同方式追溯；因生产端追溯系统未建成、蔬菜品种多、摊位多、来源广、市场人手不足，无法完成蔬菜信息追溯。</p>'
    },
    's-home-3': {
      title: '顾客投诉记录 · 数据说明',
      html: '<p><b>来源：</b>四家菜场走访与纸质客诉本；照片为乌中市集顾客投诉处理台帐局部，经办人署名已裁去。</p><p><b>口径：</b>真如高陵集市约五至六成投诉涉及价格争议、商品品质次之；阳普国和菜市场投诉更多集中在菜品质量；均为走访样本记录，非全量统计。</p>'
    }
  };

  function initNotes() {
    const btn = $('#noteBtn');
    let current = null;
    const update = (slideId) => {
      if (!btn) return;
      current = DATA_NOTES[slideId] ? slideId : null;
      btn.hidden = !current;
    };
    window.__updateNote = update;
    if (btn) {
      btn.addEventListener('click', () => {
        if (!current || !window.__openModal) return;
        const note = DATA_NOTES[current];
        window.__openModal(note.title, note.html);
      });
    }
    const cur = $('.slide.is-current') || $('.slide');
    update(cur ? cur.id : '');
  }

  /* 20. 小屏顶部章节条 + 章内进度 ------------------------------------ */
  const CHAP_META = {
    cover: ['封面', '#v-basket'],
    intro: ['引子', '#v-leaf'],
    act1: ['找价', '#v-carrot'],
    act2: ['过秤', '#v-potato'],
    act3: ['算账', '#v-tomato'],
    act4: ['回家', '#v-eggplant'],
    ending: ['尾声', '#v-corn']
  };
  const SLIDE_TITLES = {
    's-cover': '封面', 's-intro-1': '熟悉的菜市场', 's-intro-2': '十年 · 16 区地图', 's-intro-3': '66 条评价',
    's-act1': '第一幕 找价', 's-find-1': '门口的屏幕', 's-find-2': '四个栏目', 's-find-3': '大屏与熟客', 's-find-4': '价目表对比', 's-find-5': '复盘与结尾',
    's-act2': '第二幕 过秤', 's-scale-1': '改造账单', 's-scale-2': '电子秤与识别流程', 's-scale-3': '成本与维护', 's-scale-4': '朝向与安心',
    's-act3': '第三幕 算账', 's-account-1': '销售记录', 's-account-2': '平价菜', 's-account-3': '数据对接', 's-account-4': '平价菜柜审计', 's-account-5': '小票转场',
    's-act4': '第四幕 回家', 's-home-1': '小票与溯源', 's-home-2': '蔬菜追溯难点', 's-home-3': '客诉本',
    's-ending-1': '尾声 · 回到菜场', 's-ending-2': '改变去了哪里', 's-notes': '数据与图片来源'
  };

  function initChapbar() {
    const bar = $('#chapbar');
    const panel = $('#chapPanel');
    const btn = $('#chapBtn');
    const slides = $$('.slide');
    if (!bar || !panel || !btn) return;
    const groups = [];
    slides.forEach((sl, i) => {
      const ch = sl.dataset.chapter;
      let g = groups.find((x) => x.ch === ch);
      if (!g) { g = { ch, items: [] }; groups.push(g); }
      g.items.push({ id: sl.id, i, title: SLIDE_TITLES[sl.id] || sl.id });
    });
    panel.innerHTML = groups.map((g) => {
      const [name, icon] = CHAP_META[g.ch] || [g.ch, '#v-leaf'];
      return `<div class="chapgroup" data-ch="${g.ch}"><button class="chapgroup__head" type="button" data-goto="${g.items[0].id}"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="${icon}"/></svg>${name}</button><ul>${g.items.map((it) => `<li><button type="button" data-goto="${it.id}" data-id="${it.id}">${it.title}</button></li>`).join('')}</ul></div>`;
    }).join('');

    const closePanel = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    const openPanel = () => { panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); panel.hidden ? openPanel() : closePanel(); });
    panel.addEventListener('click', (e) => {
      const target = e.target.closest('[data-goto]');
      if (!target) return;
      const el = document.getElementById(target.dataset.goto);
      if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      closePanel();
    });
    document.addEventListener('click', (e) => { if (!bar.contains(e.target)) closePanel(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });

    const update = (index) => {
      const sl = slides[index];
      if (!sl) return;
      const g = groups.find((x) => x.ch === sl.dataset.chapter);
      if (!g) return;
      const [name, icon] = CHAP_META[sl.dataset.chapter] || [sl.dataset.chapter, '#v-leaf'];
      const pos = g.items.findIndex((it) => it.id === sl.id) + 1;
      const pad = (n) => String(n).padStart(2, '0');
      $('#chapIcon').setAttribute('href', icon);
      $('#chapName').textContent = name;
      $('#chapProg').textContent = `${pad(pos)}/${pad(g.items.length)}`;
      panel.querySelectorAll('[data-id]').forEach((b) => b.classList.toggle('is-on', b.dataset.id === sl.id));
    };
    window.__updateChapbar = update;
    const cur = slides.findIndex((x) => x.classList.contains('is-current'));
    update(cur >= 0 ? cur : 0);
  }


  /* 21. Three.js 3D 星图：287 个菜场点 + 五年时间切片 ---------------- */
  function initStarMap() {
    const wrap = document.querySelector('#s-intro-2 .map-wrap');
    const canvas = $('#starCanvas');
    const toggle = $('#starToggle');
    const tip = $('#starTip');
    if (!wrap || !canvas || !window.THREE) return;
    if (window.matchMedia('(max-width: 900px)').matches || window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 7.4, 14.2);
    camera.lookAt(0, 0, 0);
    const group = new THREE.Group();
    scene.add(group);

    const CENTERS = {
      '黄浦区': [345, 361], '徐汇区': [321, 389], '长宁区': [290, 366], '静安区': [327, 332],
      '普陀区': [296, 339], '虹口区': [346, 329], '杨浦区': [370, 317], '闵行区': [310, 430],
      '宝山区': [303, 267], '嘉定区': [217, 285], '浦东新区': [483, 432], '金山区': [223, 573],
      '松江区': [204, 468], '青浦区': [132, 410], '奉贤区': [387, 531], '崇明区': [390, 137]
    };
    const YEARS = ['2022', '2023', '2024', '2025', '2026'];
    const COLORS = ['#C68842', '#B7C581', '#FF7A4D', '#7F9050', '#8B6BE0'];
    const pts = [];
    YEARS.forEach((y, yi) => {
      const by = MARKET_DATA[y] || {};
      Object.keys(by).forEach((d) => {
        const c = CENTERS[d] || [400, 330];
        const list = by[d] || [];
        list.forEach((name, k) => {
          const ang = k * 2.399963 + yi * 1.1;
          const rad = 0.18 + 0.55 * Math.sqrt(k + 0.6) / 2.4;
          pts.push({
            district: d, year: y, yi, name,
            x: (c[0] - 400) / 54 + Math.cos(ang) * rad,
            y: (2 - yi) * 1.85 + (k % 3) * 0.06,
            z: (c[1] - 330) / 54 + Math.sin(ang) * rad
          });
        });
      });
    });

    const N = pts.length;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const size = new Float32Array(N);
    const alpha = new Float32Array(N);
    const colorObjs = COLORS.map((c) => new THREE.Color(c));
    pts.forEach((p, i) => {
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      const c = colorObjs[p.yi];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uPR: { value: Math.min(window.devicePixelRatio || 1, 2) } },
      vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aAlpha; varying vec3 vColor; varying float vAlpha; uniform float uPR;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPR * (150.0 / max(1.0, -mv.z)); vColor = aColor; vAlpha = aAlpha; }`,
      fragmentShader: `varying vec3 vColor; varying float vAlpha;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); float a = smoothstep(0.5, 0.08, d); float core = smoothstep(0.16, 0.0, d);
          gl_FragColor = vec4(vColor + core * 0.35, a * vAlpha); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const cloud = new THREE.Points(geo, mat);
    group.add(cloud);

    let activeYear = '2022';
    let starOn = true;
    let visible = false;
    let running = false;
    let rafId = 0;
    const activeIndices = [];

    const setYear = (y) => {
      activeYear = y;
      activeIndices.length = 0;
      pts.forEach((p, i) => {
        const on = p.year === y;
        size[i] = on ? 3.4 : 1.8;
        alpha[i] = on ? 0.95 : 0.12;
        if (on) activeIndices.push(i);
      });
      geo.attributes.aSize.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
      hideTip();
    };
    window.__starSync = setYear;

    const resize = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let dragging = false, lastX = 0, lastY = 0, moved = 0;
    let rotY = -0.15, targetRotY = -0.15;
    let tilt = 0.0, targetTilt = 0.0;

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (dragging) {
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        lastX = e.clientX; lastY = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        targetRotY += dx * 0.006;
        targetTilt = Math.max(-0.35, Math.min(0.45, targetTilt + dy * 0.003));
        hideTip();
      } else {
        hover(e);
      }
    });
    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      if (moved < 5) clickPoint(e);
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointerleave', () => { dragging = false; hideTip(); });

    function hideTip() { if (tip) tip.hidden = true; }
    function nearest(e) {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      let best = -1, bestD = 22;
      const v = new THREE.Vector3();
      for (const i of activeIndices) {
        v.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).applyMatrix4(group.matrixWorld).project(camera);
        const sx = (v.x * 0.5 + 0.5) * r.width;
        const sy = (-v.y * 0.5 + 0.5) * r.height;
        const d = Math.hypot(sx - mx, sy - my);
        if (d < bestD) { bestD = d; best = i; }
      }
      return best;
    }
    function hover(e) {
      if (!starOn || wrap.classList.contains('is-samples')) { hideTip(); return; }
      const i = nearest(e);
      if (i < 0 || !tip) { hideTip(); return; }
      const p = pts[i];
      tip.innerHTML = `<b>${p.name}</b>${p.district} · ${p.year} 年当批名单`;
      tip.style.left = `${e.clientX - canvas.getBoundingClientRect().left}px`;
      tip.style.top = `${e.clientY - canvas.getBoundingClientRect().top}px`;
      tip.hidden = false;
    }
    function clickPoint(e) {
      if (!starOn || wrap.classList.contains('is-samples')) return;
      const i = nearest(e);
      if (i < 0) return;
      const p = pts[i];
      hover(e);
      if (window.__mapSelectDistrict) window.__mapSelectDistrict(p.district);
    }

    const tick = () => {
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      rotY += (targetRotY - rotY) * 0.08;
      tilt += (targetTilt - tilt) * 0.08;
      if (!dragging) targetRotY += 0.0012;
      group.rotation.y = rotY;
      group.rotation.x = tilt;
      renderer.render(scene, camera);
    };
    const start = () => { if (!running && visible && starOn) { running = true; last = performance.now(); tick(); } };
    const stop = () => { running = false; cancelAnimationFrame(rafId); };
    let last = 0;

    if (toggle) {
      toggle.hidden = false;
      toggle.setAttribute('aria-pressed', 'true');
      wrap.classList.add('is-star');
      toggle.addEventListener('click', () => {
        starOn = !starOn;
        toggle.setAttribute('aria-pressed', String(starOn));
        wrap.classList.toggle('is-star', starOn);
        hideTip();
        if (starOn) start(); else stop();
      });
    } else {
      wrap.classList.add('is-star');
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.15 });
    io.observe(wrap);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    setYear($('#yearRange') ? $('#yearRange').value : '2022');
  }

  /* 22. 今日买菜清单 HUD + 轻探索记录 ------------------------------- */
  function initHud() {
    const hud = $('#hud');
    if (!hud) return;
    const KEY = 'market-journey-v1';
    const safeLoad = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
    const safeSave = () => { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) {} };
    const progress = Object.assign({ hud: [], years: [], topics: [], costs: [] }, safeLoad());
    const HUD_ITEMS = ['ask', 'screen', 'weigh', 'pay', 'receipt'];
    const SLIDE_HUD = {
      's-intro-1': 'ask', 's-find-4': 'ask',
      's-find-1': 'screen', 's-find-2': 'screen', 's-intro-2': 'screen',
      's-scale-1': 'weigh', 's-scale-2': 'weigh',
      's-account-1': 'pay',
      's-account-5': 'receipt', 's-home-1': 'receipt'
    };
    const panel = $('#hudPanel', hud);
    const toggle = $('#hudToggle', hud);
    const count = $('#hudCount', hud);
    const meta = $('#hudMeta', hud);
    const mark = (kind, value) => {
      if (!progress[kind] || progress[kind].includes(value)) return;
      progress[kind].push(value);
      safeSave();
      render();
    };
    let prevDone = -1;
    const render = () => {
      hud.querySelectorAll('.hud__list li').forEach((li) => li.classList.toggle('is-done', progress.hud.includes(li.dataset.hud)));
      const done = progress.hud.filter((x) => HUD_ITEMS.includes(x)).length;
      count.textContent = `${done}/5`;
      if (prevDone >= 0 && done > prevDone) { toggle.classList.remove('is-pulse'); void toggle.offsetWidth; toggle.classList.add('is-pulse'); }
      prevDone = done;
      if (meta) meta.textContent = `已看 ${progress.years.length}/5 年 · ${progress.topics.length}/7 话题 · ${progress.costs.length}/9 费用项`;
    };
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute('aria-expanded', String(!panel.hidden));
    });
    const reset = $('#hudReset', hud);
    if (reset) reset.addEventListener('click', () => {
      progress.hud = []; progress.years = []; progress.topics = []; progress.costs = [];
      safeSave(); render();
    });
    window.__hudVisit = (id) => {
      const k = SLIDE_HUD[id];
      if (k && !progress.hud.includes(k)) progress.hud.push(k);
      if (id === 's-intro-2') { const y = $('#yearRange'); if (y && !progress.years.includes(y.value)) progress.years.push(y.value); }
      safeSave(); render();
    };
    window.__track = (kind, value) => mark(kind, value);
    render();
    const cur = $('.slide.is-current') || $('.slide');
    if (cur) window.__hudVisit(cur.id);
  }


  /* 23. 账本隧道：9 项费用沿 Z 轴堆叠 ------------------------------- */
  function initLedger() {
    const view = $('#ledgerView');
    const stage = $('#ledgerStage');
    const list = $('#ledgerList');
    const invest = $('#s-scale-1 .invest');
    if (!view || !stage || !list) return;
    const LEDGER = [
      ['普通智慧电子秤', '23.2 万', '58 套 × 4000 元 = 23.2 万元 · 57.97%（电子秤合计 28.6 万元 · 71.46%）'],
      ['带识别功能电子秤', '5.4 万', '12 套 × 4500 元 = 5.4 万元 · 13.49%'],
      ['大数据分析平台', '5 万', '1 套 × 50000 元 = 5 万元 · 12.49%'],
      ['智慧客流采集系统', '2.52 万', '12 套 × 2100 元 = 2.52 万元 · 6.3%'],
      ['弱电布线', '1.5 万', '1 项 × 15000 元 = 1.5 万元 · 3.75%'],
      ['智慧农残检测', '0.9 万', '1 套 × 9000 元 = 0.9 万元 · 2.25%'],
      ['信息化管理平台', '0.5 万', '1 套 × 5000 元 = 0.5 万元 · 1.25%'],
      ['市场信息公示大屏', '0.5 万', '1 套 × 5000 元 = 0.5 万元 · 1.25%'],
      ['放心农贸展示系统', '0.5 万', '1 套 × 5000 元 = 0.5 万元 · 1.25%']
    ];
    stage.innerHTML = LEDGER.map(([n, amt], i) => `<div class="ledger-layer" style="--i:${i}"><b>${n}</b><span>智慧管理系统 · 第 ${i + 1} / 9 项</span><strong>${amt}</strong></div>`).join('');
    list.innerHTML = '<p class="ledger-hint">点击条目或左侧票据，逐层查看采购数量与单价</p>' + LEDGER.map(([n, amt], i) => `<button class="ledger-item" type="button" data-i="${i}">${n}<b>${amt}</b></button>`).join('');
    const layers = $$('.ledger-layer', stage);
    const items = $$('.ledger-item', list);
    const detail = $('#tmDetail');
    let cur = 0;
    const select = (i, track = false) => {
      cur = (i + LEDGER.length) % LEDGER.length;
      layers.forEach((l, k) => {
        l.classList.toggle('is-active', k === cur);
        l.classList.toggle('is-front', k < cur);
        l.style.setProperty('--i', k < cur ? -1 : k - cur);
      });
      items.forEach((b, k) => b.classList.toggle('is-on', k === cur));
      if (detail) detail.innerHTML = `<b>${LEDGER[cur][0]}</b><span>${LEDGER[cur][2]}</span>`;
      const hint = list.querySelector('.ledger-hint');
      if (hint) hint.textContent = `${LEDGER[cur][0]}：${LEDGER[cur][2]}`;
      if (track && window.__track) window.__track('costs', LEDGER[cur][0]);
    };
    items.forEach((b, i) => b.addEventListener('click', () => select(i, true)));
    stage.addEventListener('click', () => select(cur + 1, true));
    const btns = $$('.view-btn', $('#s-scale-1'));
    btns.forEach((b) => b.addEventListener('click', () => {
      const led = b.dataset.view === 'ledger';
      btns.forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      if (invest) invest.hidden = led;
      view.hidden = !led;
      if (led) select(cur, false);
    }));
    select(0);
  }


  /* 24. 微反馈：翻牌 / 点层 / 扫码 / 小票打印的轻音与震动 ------------ */
  function initFx() {
    const audio = $('#ambience');
    let ctx = null;
    const blip = (freq = 520) => {
      if (!audio || audio.paused) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = ctx || new AC();
        if (ctx.state === 'suspended') ctx.resume();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
        o.connect(g).connect(ctx.destination);
        o.start();
        o.stop(ctx.currentTime + 0.15);
      } catch (e) { /* 音频不可用时静默 */ }
    };
    window.__blip = blip;
    window.__receiptFx = () => {
      blip(720); setTimeout(() => blip(940), 130); setTimeout(() => blip(1120), 260);
      try { if (navigator.vibrate && !reduced()) navigator.vibrate([8, 30, 8]); } catch (e) {}
    };
    document.addEventListener('click', (e) => {
      const t = e.target.closest && e.target.closest('.flip, .ledger-item, .topic-bars button, .district, .zoomable, .cta-btn, .scurve__node, .chain__node, .ratio-toggle, .ledger-stage');
      if (!t) return;
      const f = t.classList.contains('flip') ? 460 : t.classList.contains('ledger-item') || t.classList.contains('ledger-stage') ? 640 : t.classList.contains('topic-bars') ? 540 : t.classList.contains('zoomable') || t.classList.contains('cta-btn') ? 760 : 500;
      blip(f);
      if (t.classList.contains('flip')) { try { if (navigator.vibrate && !reduced()) navigator.vibrate(6); } catch (e) {} }
    });
  }

  function boot() {
    initLoader();
    splitLines();
    initDots();
    initReveal();
    initCounters();
    initDeck();
    initCover();
    initFlips();
    initMap();
    initReviews();
    initTrace();
    initModal();
    initInvest();
    initChain();
    initFlow();
    initFacing();
    initRecapCurve();
    initCursor();
    initNotes();
    initChapbar();
    initLedger();
    initFx();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
