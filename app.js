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
      if (m === 'samples') selectPin(pickedPin);
      else selectDistrict(picked);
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
      $('#mapTotal', box).textContent = String(YEAR_INFO[year].total);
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

    setMode('years');
    selectYear('2022');
  }


  /* 9. 引子 03：点选话题切换真实评论 -------------------------------- */
  function initReviews() {
    $$('[data-reviews]').forEach((box) => {
      const tabs = $$('.topic-bars [role="tab"]', box);
      const cards = $$('.review-card', box);
      if (!tabs.length) return;
      const select = (topic, focus = false) => {
        tabs.forEach((t) => {
          const on = t.dataset.topic === topic;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          if (on && focus) t.focus();
        });
        cards.forEach((c) => c.classList.toggle('is-active', c.dataset.review === topic));
      };
      tabs.forEach((tab, i) => {
        tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
        tab.addEventListener('click', () => select(tab.dataset.topic));
        tab.addEventListener('keydown', (e) => {
          let next = null;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          if (next === null) return;
          e.preventDefault();
          select(tabs[next].dataset.topic, true);
        });
      });
      const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[tabs.length - 1];
      select(current.dataset.topic);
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
      ['电子秤', '58 套普通 × 4000 元（23.2 万元）+ 12 套带识别 × 4500 元（5.4 万元）= 28.6 万元 · 占智慧系统 71.46%'],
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
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); }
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

  function boot() {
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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
