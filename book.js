/* ==========================================================================
   上海菜场变「智慧」的第十年 —— 绘本叙事交互层
   GSAP / ScrollTrigger / SplitText / Draggable / Lenis 均为本地 vendor；
   库失效、移动端或 prefers-reduced-motion 时自动降级为可读长卷。
   ========================================================================== */
(() => {
  "use strict";

  const MARKET_DATA = {
    2022: {
      杨浦区: ["国和菜市场"],
      嘉定区: ["金郡集贸市场", "丰赞农贸市场"],
      静安区: ["镇宁菜市场"],
      普陀区: ["桂巷菜市场", "高陵菜市场"],
      长宁区: ["玉屏菜市场", "新渔菜市场"],
      松江区: ["龙源菜市场"],
      闵行区: ["富国路菜市场", "鑫都菜市场"],
      徐汇区: ["长桥菜市场"],
      黄浦区: ["马立斯菜市场"],
      宝山区: ["绿叶市集-同泰北路店"],
      奉贤区: ["南桥菜市场"],
      浦东新区: ["浦商邻里荟-孙桥店"],
      虹口区: ["虹湾菜市场"],
      金山区: ["蒙山路菜市场"],
      崇明区: ["天峰菜市场"],
      青浦区: ["华志菜市场"],
    },
    2023: {
      静安区: ["平顺菜市场"],
      长宁区: ["美天天山菜市场"],
      徐汇区: ["桂东市集"],
      黄浦区: ["巨鹿唐家湾市集"],
      杨浦区: ["乐家福菜市场", "国定菜市场"],
      奉贤区: ["正育嘉苑菜市场", "易苑集贸市场"],
      浦东新区: [
        "浦商邻里荟南泉店",
        "浦商邻里荟宣欣店",
        "浦商邻里荟高东店",
        "浦商邻里荟云莲店",
        "浦商邻里荟金葵店",
      ],
      嘉定区: ["嘉保菜市场", "海波市集"],
      崇明区: ["建设菜市场"],
      闵行区: ["华银坊菜市场", "兰坪菜市场"],
      普陀区: ["宜昌龙盛菜市场"],
      宝山区: ["绿叶市集团结店", "场北菜市场"],
      虹口区: ["三角地邮电菜市场"],
      松江区: ["通波菜市场"],
      金山区: ["亭林菜市场"],
      青浦区: ["界泾港菜市场"],
    },
    2024: {
      浦东新区: [
        "浦商邻里荟西营店",
        "浦商邻里荟香山店",
        "浦商生鲜绿洲店",
        "浦商邻里荟金团店",
        "浦商生鲜金地店",
        "浦商邻里荟竹园店",
        "浦商邻里荟兴村店",
        "浦商菜市场红光店",
        "浦商邻里荟航城市集",
        "浦商邻里荟永泰店",
        "浦商邻里荟浦城店",
        "浦商生鲜环西店",
        "浦商生鲜紫薇店",
        "浦商生鲜南季店",
        "浦商生鲜古棕店",
        "浦商生鲜云绣店",
        "浦商菜市场万祥店",
        "浦商生鲜云荷店",
        "浦商生鲜康楠店",
        "浦商生鲜香楠店",
        "浦商邻里荟益江店",
        "浦商邻里荟川迪店",
        "浦商邻里荟黄楼店",
        "浦商邻里荟中港店",
        "浦商生鲜航阳店",
        "浦商菜市场王家宅店",
        "浦商菜市场杨家渡店",
        "浦商邻里荟顾东店",
        "浦商菜市场万德店",
        "浦商菜市场锦德店",
        "浦商生鲜南门店",
        "浦商邻里荟栖山店",
        "浦商菜市场曹路店",
        "江南山水菜市场",
        "浦商邻里荟东港店",
      ],
      黄浦区: ["巨鹿江南菜场", "巨鹿马当菜场", "巨鹿蒙西菜场", "巨鹿泰康菜场"],
      徐汇区: [
        "广元市集",
        "高安市集",
        "复中市集",
        "古泉市集",
        "康缨市集",
        "凌陇市集",
      ],
      长宁区: [
        "我家菜场",
        "美天三角场菜市场",
        "美天程家桥菜市场",
        "美天虹顺菜市场",
      ],
      静安区: ["宝德菜场", "武定菜场", "余姚菜场", "和宁菜场"],
      普陀区: ["甘泉市场", "枫桥市场", "洪新泰集市", "真南市场", "蓝田市场"],
      虹口区: ["三角地奎照菜场", "三角地凉灵菜场"],
      杨浦区: ["四平同济市集", "沙岗路菜市场"],
      宝山区: [
        "高跃菜市场",
        "东林集市菜市场",
        "月泉路菜市场",
        "尚北路菜市场",
        "菊泉菜市场",
        "环北菜市场",
        "大华二村菜市场",
      ],
      闵行区: [
        "合中菜场",
        "虹桥菜场",
        "华友市集",
        "七宝商城农贸市场（佳宝）",
        "鲁浩市场",
        "鲁永市场",
        "敏众菜场",
        "蔷薇菜场",
        "银苑市场",
      ],
      嘉定区: ["岗新集贸市场", "静华集市", "徐行嘉璞里市集", "戬浜集贸市场"],
      青浦区: ["徐盈菜场"],
      松江区: ["嘉隆农贸市场"],
      奉贤区: [
        "百贤集贸市场",
        "大贤农贸市场",
        "海湾农贸市场",
        "新贤农贸市场",
        "青村农贸市场",
        "泰日农贸市场",
        "奉城集贸市场",
        "肖塘农贸市场",
      ],
      金山区: ["金山卫市场", "山阳市场", "枫湾路市场", "城南市场"],
      崇明区: ["圆沙菜场", "誉福菜场"],
    },
    2025: {
      浦东新区: [
        "浦商菜市场沪东店",
        "浦商邻里荟张桥店",
        "浦商生鲜蔡路店",
        "浦商菜市场康花河店",
        "海鹏菜场",
        "鹏海市场",
        "公元集贸市场",
        "周南集市",
        "平安里市场",
        "周浦集贸市场",
        "周东市场",
        "富民邻里荟三桥店",
        "上钢菜场",
        "富民邻里荟昌莲店",
        "浦商生鲜高青店",
        "兰陵集市",
        "临沂菜场",
        "浦商菜市场江镇店",
        "潼港市场",
        "思集荟菜场",
        "秋岚市场",
        "成真农贸",
        "临书东生鲜农产品菜场",
        "浦商生鲜冬融店",
        "浦商菜市场航月店",
        "万有菜市",
        "吉家菜市场",
        "浦商菜市场--福山店",
        "浦商菜市场--瑞园店",
      ],
      黄浦区: ["万有全普育菜市场"],
      徐汇区: ["古祥市集", "嘉陵菜场", "茶陵市集", "双峰菜场"],
      静安区: [
        "跃康菜场",
        "黄山菜场",
        "康定菜场",
        "兴泰菜场",
        "芷江菜场",
        "大沽菜场",
      ],
      长宁区: ["虹康菜场", "新遵义菜场", "华山菜场", "诸安浜菜场"],
      普陀区: ["李园市场", "泰山市场", "清涧市场", "杏山市场", "华丰市场"],
      虹口区: ["上海中广食集", "三角地曲阳菜场", "三角地大连菜场"],
      杨浦区: ["星杨永吉菜场", "鞍山菜场", "益理诚菜场"],
      闵行区: ["平阳集市", "永通菜场", "喜达多市集", "珲农菜场"],
      宝山区: ["庙巷里市集", "润通菜场", "盛桥菜场"],
      嘉定区: [
        "清河菜场",
        "马陆荣创市集",
        "洪德集贸市场",
        "惠嘉源集贸市场",
        "菊胜集贸市场",
      ],
      青浦区: [
        "绿晟农贸市场",
        "白鹤菜场",
        "大盈菜场",
        "秀源路菜场",
        "明珠路菜场",
        "民惠菜场",
      ],
      松江区: [
        "菜花泾农贸市场",
        "望塔集市",
        "富林市集",
        "洸星菜场",
        "车墩中心菜场",
      ],
      奉贤区: [
        "如意市集",
        "运河市集",
        "鲜禾大嘴九华菜场",
        "四团菜场",
        "新美都菜场",
        "胡桥菜场",
        "优化菜场",
        "钱桥菜场",
        "平安菜场",
        "鲜禾大嘴江海花园菜场",
        "鲜禾大嘴正阳菜场",
      ],
      金山区: ["万安市场", "城河路市场"],
      崇明区: ["边玛市集", "大新生态市集"],
    },
    2026: {
      浦东新区: [
        "浦商邻里荟三林店",
        "樱花菜场",
        "浦乐生活浦兴店",
        "品上生活中心菜场",
        "浦商邻里荟江南山水店",
        "浦乐生活玉盘市集",
        "康叶集市",
        "书房市集",
        "浦商邻里荟莲溪店",
        "浦商鲸选益江店",
        "万有集市",
        "浦商生鲜申城佳苑店",
        "展凌菜场",
        "星港菜场",
        "浦商鲸选听民店",
        "民生市集",
      ],
      黄浦区: ["璟荟淞园市集", "荟选露香园集"],
      静安区: ["曲沃菜场", "兆基菜场", "龙潭菜场"],
      徐汇区: ["悦申汇玖珑店", "新罗秀菜场"],
      长宁区: ["安顺菜场", "福全菜场"],
      普陀区: ["永昌万有新村路店", "高陵集市"],
      杨浦区: ["心诚菜场", "兴华市集"],
      虹口区: ["三角地车站北菜场", "虹商好客广中菜场"],
      闵行区: ["繁兴菜食场", "富国路菜场", "爱博市场"],
      宝山区: ["绿叶菜市场月浦店", "翼家菜场", "春雷路菜场"],
      嘉定区: ["宝安农贸市场", "书香嘉苑集贸市场", "迎园荣创市集", "裕民市集"],
      青浦区: ["南淀浦河菜场", "赵屯菜场", "凤坚塘菜场"],
      奉贤区: ["鲜禾大嘴育秀菜场", "鲜禾大嘴新城菜场", "亚川菜场"],
      松江区: ["泗泾北菜场"],
      金山区: ["金廊农贸市场"],
      崇明区: ["庙镇生态市集", "横沙乡新岛生态市集"],
    },
  };

  const YEAR_INFO = {
    2022: { total: 20, cap: "全市开展创建，20 家示范性智慧菜场" },
    2023: { total: 25, cap: "纳入为民办实事项目，建成 25 家" },
    2024: { total: 98, cap: "升级改造 98 家标准化菜市场" },
    2025: { total: 93, cap: "升级改造 93 家标准化菜市场" },
    2026: { total: 51, cap: "新一批 51 家升级改造菜市场名单公示" },
  };
  const YEARS = ["2022", "2023", "2024", "2025", "2026"];
  const CHAP_META = {
    intro: ["引子", "#v-leaf"],
    find: ["找价", "#v-carrot"],
    scale: ["过秤", "#v-potato"],
    account: ["算账", "#v-tomato"],
    home: ["回家", "#v-eggplant"],
    ending: ["尾声", "#v-corn"],
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => mqReduce.matches;
  const clamp = (n) => Math.max(0, Math.min(1, n));

  /* ---------- 图片兜底 ---------- */
  function imageFallback(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.failed) return;
    img.dataset.failed = "true";
    const note = document.createElement("span");
    note.className = "image-description";
    note.textContent = img.alt || "图片暂未载入";
    img.after(note);
  }
  document.addEventListener("error", (e) => imageFallback(e.target), true);
  $$("img").forEach((img) => {
    if (img.complete && !img.naturalWidth) imageFallback(img);
  });

  /* ---------- 弹层 ---------- */
  let lastFocus = null;
  function openModal(title, html) {
    const modal = $("#modal");
    if (!modal) return;
    lastFocus = document.activeElement;
    $("#modalTitle").textContent = title;
    $("#modalBody").innerHTML = html;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const close = $(".modal__close", modal);
    if (close) close.focus();
  }
  function closeModal() {
    const modal = $("#modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initModal() {
    document.addEventListener("click", (e) => {
      const closer = e.target.closest("[data-close]");
      if (closer) {
        closeModal();
        return;
      }
      const mb = e.target.closest("[data-modal-title]");
      if (mb) openModal(mb.dataset.modalTitle, mb.dataset.modalBody || "");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
      if (
        (e.key === "Enter" || e.key === " ") &&
        e.target.matches &&
        e.target.matches("[data-zoom]")
      ) {
        e.preventDefault();
        e.target.click();
      }
    });
  }

  /* ---------- 声音 ---------- */
  function initSound() {
    const audio = $("#ambience");
    const button = $("#soundToggle");
    if (!audio || !button) return;
    function sync() {
      const label = audio.paused ? "开启环境音" : "关闭环境音";
      button.classList.toggle("is-on", !audio.paused);
      button.setAttribute("aria-pressed", String(!audio.paused));
      button.setAttribute("aria-label", label);
      button.title = label;
    }
    window.__setAmbience = (on) => {
      if (!on) {
        audio.pause();
        return Promise.resolve();
      }
      audio.volume = 0.32;
      return audio.play().catch(() => {});
    };
    button.addEventListener("click", () => {
      if (audio.paused) window.__setAmbience(true);
      else window.__setAmbience(false);
    });
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    sync();
  }

  /* ---------- 开场页：加载门控 + 果蔬掉落 + 环境音选择 ---------- */
  function initLoader() {
    const loader = $("#loader");
    if (!loader) {
      document.body.classList.remove("is-loading");
      return;
    }
    const fall = $("#loaderFall", loader);
    const soundBtn = $("#enterSound", loader);
    const muteBtn = $("#enterMute", loader);
    const note = $("#loaderNote", loader);
    const background = Array.from(
      document.querySelectorAll(
        ".book, .skip, .rail, .chapbar, .sound-toggle, .note-btn",
      ),
    );
    background.forEach((el) => {
      el.inert = true;
    });
    const produce = ["tomato", "carrot", "bok-choy"];
    const MAX_DROPS = 16;
    let finished = false;
    let running = true;
    let rafId = 0;
    let items = [];
    let last = 0;
    let spawnAcc = 0;
    const rand = (a, b) => a + Math.random() * (b - a);

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const makeDrop = (x, y, size) => {
      const el = document.createElement("div");
      el.className = "drop";
      el.style.setProperty("--s", `${size}px`);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      const img = document.createElement("img");
      img.src =
        "assets/img/prints/" +
        produce[Math.floor(Math.random() * produce.length)] +
        ".webp";
      img.alt = "";
      el.append(img);
      fall.appendChild(el);
      return el;
    };

    if (reduced()) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      for (let i = 0; i < 12; i++) {
        const size = rand(34, 60);
        makeDrop(
          rand(20, Math.max(40, W - size - 20)),
          H - size - rand(18, 40),
          size,
        );
      }
    } else {
      const spawn = (initial = false) => {
        if (items.length >= MAX_DROPS) return;
        const size = rand(34, 76);
        const x = rand(8, Math.max(20, window.innerWidth - size - 8));
        const startY = initial
          ? rand(-size, window.innerHeight * 0.55)
          : -size - rand(0, 80);
        const el = makeDrop(x, startY, size);
        items.push({
          el,
          x,
          y: startY,
          vy: rand(40, 160),
          vx: rand(-70, 70),
          rot: rand(-30, 30),
          vr: rand(-130, 130),
          size,
          rest: 0,
          fade: false,
          fadeT: 0,
        });
      };
      for (let i = 0; i < 8; i++) spawn(true);
      const frameStep = (ts) => {
        rafId = 0;
        if (!running || document.hidden) return;
        const dt = Math.min(0.034, (ts - last) / 1000 || 0.016);
        last = ts;
        const W = window.innerWidth;
        const H = window.innerHeight;
        const floor = H - 22;
        spawnAcc += dt;
        while (spawnAcc > 0.24) {
          spawnAcc -= 0.24;
          spawn();
        }
        for (const it of items) {
          if (it.fade) {
            it.fadeT += dt;
            if (it.fadeT > 0.55) {
              it.el.remove();
              it.dead = true;
            }
            continue;
          }
          it.vy += 2100 * dt;
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          it.rot += it.vr * dt;
          if (it.x < 6) {
            it.x = 6;
            it.vx = Math.abs(it.vx) * 0.6;
          }
          if (it.x + it.size > W - 6) {
            it.x = W - 6 - it.size;
            it.vx = -Math.abs(it.vx) * 0.6;
          }
          if (it.y + it.size >= floor) {
            it.y = floor - it.size;
            if (it.vy > 170) {
              it.vy = -it.vy * 0.56;
              it.vx *= 0.84;
              it.vr *= 0.58;
            } else {
              it.vy = 0;
              it.vx *= 0.8;
              it.vr *= 0.6;
              if (Math.abs(it.vx) < 6) it.vx = 0;
              it.rest += dt;
              if (it.rest > 1.5 && Math.abs(it.vx) < 20) {
                it.fade = true;
                it.el.classList.add("is-fading");
              }
            }
          }
          it.el.style.transform = `translate3d(${it.x.toFixed(1)}px, ${it.y.toFixed(1)}px, 0) rotate(${it.rot.toFixed(1)}deg)`;
        }
        if (items.some((it) => it.dead)) items = items.filter((it) => !it.dead);
        rafId = requestAnimationFrame(frameStep);
      };
      rafId = requestAnimationFrame(frameStep);
      document.addEventListener("visibilitychange", () => {
        if (!running) return;
        if (document.hidden) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (!rafId) {
          last = performance.now();
          rafId = requestAnimationFrame(frameStep);
        }
      });
    }

    /* 加载门控：字体 + 首屏图就绪（或超时兜底）后开放按钮 */
    const coverImg = $(".basket-plate img");
    const decodeCover =
      coverImg && coverImg.decode
        ? coverImg.decode().catch(() => {})
        : Promise.resolve();
    const fontsReady =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();
    const gate = new Promise((resolve) => {
      let done = false;
      const open = () => {
        if (done) return;
        done = true;
        resolve();
      };
      Promise.all([fontsReady, decodeCover]).then(open);
      window.setTimeout(open, 1800);
    });
    gate.then(() => {
      if (finished) return;
      [soundBtn, muteBtn].forEach((b) => {
        if (b) b.disabled = false;
      });
      if (note) note.textContent = "准备好了。";
      if (muteBtn && document.activeElement === document.body)
        muteBtn.focus({ preventScroll: true });
    });

    const finish = (withSound) => {
      if (finished) return;
      finished = true;
      if (window.__setAmbience) window.__setAmbience(!!withSound);
      running = false;
      cancelAnimationFrame(rafId);
      if (window.__lenisStart) {
        window.__lenisStart();
        window.__lenisStart = null;
      }
      loader.classList.add("is-leaving");
      document.body.classList.remove("is-loading");
      window.setTimeout(
        () => {
          loader.hidden = true;
          background.forEach((el) => {
            el.inert = false;
          });
          document
            .querySelector(".cover-enter")
            ?.focus({ preventScroll: true });
          items.forEach((it) => it.el && it.el.remove());
          items = [];
        },
        reduced() ? 0 : 700,
      );
    };
    if (soundBtn) soundBtn.addEventListener("click", () => finish(true));
    if (muteBtn) muteBtn.addEventListener("click", () => finish(false));
  }

  /* ---------- 数据说明 ---------- */
  function initNotes() {
    const btn = $("#noteBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const notes = $("#notes .notes-inner");
      if (notes) openModal("数据与图片来源", notes.innerHTML);
    });
  }

  const COLS = [
    {
      name: "实时交易统计",
      kind: "滚动表格",
      facts: [
        ["数据内容", "单价、交易时间"],
        ["覆盖范围", "所有摊位"],
        [
          "更新机制",
          "按购买情况实时滚动更新，同步率高度依赖电子秤与网络稳定度",
        ],
      ],
      verdict: "低",
      why: "更新机制决定了较难找到特定菜品。",
    },
    {
      name: "蔬菜价格走势",
      kind: "折线图",
      facts: [
        ["数据内容", "历史走势参考价"],
        ["覆盖范围", "特定品类数据（以采样为主）"],
        ["更新机制", "按周更新"],
      ],
      verdict: "低",
      why: "只可判断涨跌大方向。",
    },
    {
      name: "最新菜价",
      kind: "滚动表格",
      facts: [
        ["价格性质", "当天菜品采集价 / 上报价"],
        ["覆盖范围", "部分菜场为全部摊位，部分菜场为市场方划定的部分特定摊位"],
        ["更新机制", "滚动展示"],
      ],
      verdict: "中",
      why: "部分菜场未必包含目标摊位。",
    },
    {
      name: "平价菜公示",
      kind: "滚动表格",
      facts: [
        ["价格性质", "平价区菜品采集价（平价专柜指导价或政策公示口径）"],
        ["覆盖范围", "平价区特定摊位"],
        ["更新机制", "滚动展示"],
      ],
      verdict: "低",
      why: "未必包含目标摊位。",
    },
  ];
  const pageList = $$(".edition-page");
  const gatePages = $$("[data-gate]");
  const progressKey = "market-editorial-progress-v2";
  let completed = 0;
  let openingDone = false;
  let activePage = pageList[0];
  let messageTimer;
  try {
    const saved = JSON.parse(sessionStorage.getItem(progressKey) || "{}");
    completed = Number.isInteger(saved.completed)
      ? Math.max(0, Math.min(4, saved.completed))
      : 0;
    openingDone = saved.opening === true || completed > 0;
  } catch {
    /* Reading remains available when storage is disabled. */
  }

  function announce(message) {
    const output = $("#navigationMessage");
    output.textContent = message;
    output.classList.add("visible");
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => output.classList.remove("visible"), 3500);
  }
  function saveProgress() {
    try {
      sessionStorage.setItem(
        progressKey,
        JSON.stringify({ completed, opening: openingDone }),
      );
    } catch {
      /* Use the in-memory state. */
    }
  }
  function syncPages() {
    const lastAllowed = !openingDone
      ? pageList.indexOf($("#intro-story"))
      : gatePages[completed]
        ? pageList.indexOf(gatePages[completed])
        : pageList.length - 1;
    pageList.forEach((page, index) => {
      page.hidden = index > lastAllowed;
    });
    $$(".act").forEach((act) => {
      act.hidden = !act.querySelector(".edition-page:not([hidden])");
    });
    gatePages.forEach((page, index) => {
      const done = index < completed;
      page.dataset.complete = String(done);
      const status = $(".gate-status", page);
      status.classList.toggle("completed", done);
      status.textContent = done
        ? "✓ 已探索完成，后续内容与本章目录已解锁。"
        : "点选图中信息，完成探索后继续。";
    });
    $$(".rail a").forEach((link) => {
      const index = ["find", "scale", "account", "home"].indexOf(
        link.dataset.act,
      );
      const unlocked =
        link.dataset.act === "intro"
          ? openingDone
          : link.dataset.act === "ending"
            ? completed === 4
            : index < completed;
      link.setAttribute("aria-disabled", String(!unlocked));
      link.title = unlocked
        ? link.textContent.trim()
        : "完成对应章节探索后解锁";
    });
    saveProgress();
    updateNavigation();
  }
  function finishGate(key) {
    const index = gatePages.findIndex((page) => page.dataset.gate === key);
    if (index === completed) {
      completed++;
      syncPages();
      announce("本章已解锁，可以继续阅读。");
    }
  }
  function goTo(page) {
    if (!page) return;
    if (page.closest("[hidden]")) {
      announce("请先完成当前页面的探索。");
      return;
    }
    page.scrollIntoView({
      behavior: reduced() ? "instant" : "smooth",
      block: "start",
    });
    $(".rail").classList.remove("is-open");
    $(".rail-tab").setAttribute("aria-expanded", "false");
  }
  function updateNavigation() {
    const index = pageList.indexOf(activePage);
    $("#pagePosition").textContent =
      String(index + 1).padStart(2, "0") + " / " + pageList.length;
    $("#pagePrev").disabled = index === 0;
    $("#pageNext").disabled = index === pageList.length - 1;
    $$(".rail a").forEach((link) =>
      link.classList.toggle(
        "is-active",
        link.dataset.act === activePage.dataset.act,
      ),
    );
    document.body.classList.toggle(
      "is-framed",
      activePage.dataset.frame === "on",
    );
    document.body.classList.toggle(
      "is-photo",
      activePage.classList.contains("chapter-cover"),
    );
    document.body.dataset.act = activePage.dataset.act;
    $("#progressBar").style.transform =
      "scaleX(" + index / (pageList.length - 1) + ")";
  }
  function initNavigation() {
    const names = {
      intro: "序幕",
      find: "第一幕 · 找价",
      scale: "第二幕 · 过秤",
      account: "第三幕 · 算账",
      home: "第四幕 · 回家",
      ending: "尾声",
    };
    pageList.forEach((page) => {
      const label = $(".chapter-label", page);
      if (label) label.textContent = names[page.dataset.act];
    });
    function next(direction) {
      goTo(pageList[pageList.indexOf(activePage) + direction]);
    }
    $("#pageNext").onclick = () => next(1);
    $("#pagePrev").onclick = () => next(-1);
    $(".rail-tab").onclick = () => {
      const open = $(".rail").classList.toggle("is-open");
      $(".rail-tab").setAttribute("aria-expanded", String(open));
    };
    document.addEventListener("click", (event) => {
      const nextButton = event.target.closest("[data-next]");
      if (nextButton) {
        next(1);
        return;
      }
      const destination = event.target.closest("[data-goto]");
      if (destination) {
        goTo(document.getElementById(destination.dataset.goto));
        return;
      }
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      if (link.getAttribute("aria-disabled") === "true") {
        announce("完成对应章节探索后，目录将解锁。");
        return;
      }
      const target = document.getElementById(link.hash.slice(1));
      goTo(target?.matches(".act") ? $(".edition-page", target) : target);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") $(".rail").classList.remove("is-open");
      if (
        !["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(event.key) ||
        event.target.closest(
          "button,input,select,textarea,[contenteditable]",
        ) ||
        !$("#modal").hidden ||
        !$("#loader").hidden
      )
        return;
      event.preventDefault();
      next(["ArrowDown", "PageDown"].includes(event.key) ? 1 : -1);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.target.hidden) continue;
          activePage = entry.target;
          updateNavigation();
          activePage.dispatchEvent(new Event("pageenter"));
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );
    pageList.forEach((page) => observer.observe(page));
    syncPages();
  }

  function initOpening() {
    const scenes = [
      {
        line: "“老板，这菜多少钱一斤？”",
        image: "../supplied/vendor-weighing",
        hint: "轻点菜摊，听一声问价",
        kind: "stall",
      },
      {
        line: "问价、挑菜、称重、付款，提着袋子回家。",
        image: "../illustrated/kitchen-trace",
        hint: "轻点菜篮，继续往里走",
        kind: "basket",
      },
      {
        line: "熟悉的菜市场里，多了些新东西。",
        image: "bok-choy",
        hint: "轻点青菜，看看它落在哪里",
        kind: "greens",
      },
      {
        line: "电子秤",
        image: "../supplied/smart-scale",
        hint: "轻点电子秤，展开下一件设备",
        kind: "device",
      },
      {
        line: "市场数据大屏",
        image: "../supplied/data-screen",
        hint: "轻点大屏，继续发现",
        kind: "device",
      },
      {
        line: "电子价目表",
        image: "../supplied/price-screen",
        hint: "轻点价目表，继续发现",
        kind: "device",
      },
      {
        line: "附带溯源二维码的小票",
        image: "../supplied/receipt",
        hint: "轻点小票，展开最后的画面",
        kind: "ticket",
      },
    ];
    const container = $("#storyScroll");
    let revealed = 0;
    const beats = scenes.map((scene, index) => {
      const beat = document.createElement("section");
      beat.className = "story-beat story-beat--" + scene.kind;
      beat.hidden = index > 0;
      const button = document.createElement("button");
      button.className = "story-picture";
      button.setAttribute("aria-label", scene.hint);
      button.setAttribute("aria-expanded", "false");
      button.innerHTML =
        '<img src="assets/img/prints/' +
        scene.image +
        '.webp" alt="' +
        scene.line +
        '"><span class="story-touch">' +
        scene.hint +
        " <i>↓</i></span>";
      const line = document.createElement("p");
      line.className = "story-sentence";
      line.textContent = scene.line;
      if (index === 0) {
        beat.append(button, line);
      } else {
        beat.append(line, button);
      }
      button.onclick = () => {
        if (index < revealed) {
          (beats[index + 1] || $("#storyEnd")).scrollIntoView({
            behavior: reduced() ? "instant" : "smooth",
            block: "center",
          });
          return;
        }
        revealed++;
        button.setAttribute("aria-expanded", "true");
        button.classList.add("has-opened");
        $(".story-touch", button).textContent = "继续向下阅读 ↓";
        const next = beats[index + 1];
        if (next) {
          next.hidden = false;
          next.classList.add("is-unfolding");
          requestAnimationFrame(() =>
            next.scrollIntoView({
              behavior: reduced() ? "instant" : "smooth",
              block: "center",
            }),
          );
        } else {
          $("#storyEnd").hidden = false;
          openingDone = true;
          syncPages();
          requestAnimationFrame(() =>
            $("#storyEnd").scrollIntoView({
              behavior: reduced() ? "instant" : "smooth",
              block: "center",
            }),
          );
        }
      };
      container.append(beat);
      return beat;
    });
  }

  function initCumulativeMap() {
    const page = $("#map");
    const years = ["2016", "2021", ...YEARS];
    const paths = $$(".district", page);
    const counts = $$(".map-num", page);
    let index = 0;
    let selected = "浦东新区";
    let timer;
    let started = false;
    let manual = false;
    const count = (name, year) =>
      YEARS.filter((y) => y <= year).reduce(
        (sum, y) => sum + (MARKET_DATA[y][name]?.length || 0),
        0,
      );
    function district(name) {
      selected = name;
      const year = years[index];
      paths.forEach((path) =>
        path.classList.toggle("is-picked", path.dataset.d === name),
      );
      $("#districtTitle").textContent =
        name + " · 累计 " + count(name, year) + " 家次";
      const names = MARKET_DATA[year]?.[name] || [];
      $("#districtText").textContent =
        index < 2
          ? "该年度为全市政策节点，暂无分区名单数据。"
          : year +
            "年当批 " +
            names.length +
            " 家。" +
            names.slice(0, 3).join("、") +
            (names.length > 3 ? "等。点选该区可查看全部名单。" : "");
    }
    function render() {
      const year = years[index];
      $("#yearRange").value = index;
      $("#yearRange").setAttribute("aria-valuetext", year + "年");
      $("#mapYear").textContent = year;
      const total = YEARS.filter((y) => y <= year).reduce(
        (sum, y) => sum + YEAR_INFO[y].total,
        0,
      );
      $("#mapTotal").textContent =
        index < 2 ? (index === 0 ? "探索" : "试点") : total + " 家次";
      $("#mapCaption").textContent =
        index < 2
          ? ["社区智慧微菜场兴起", "智慧菜场建设试点正式启动"][index]
          : "截至" +
            year +
            "年的累计入选家次" +
            (year === "2026" ? " · 含公示名单" : "");
      paths.forEach((path) => {
        const n = count(path.dataset.d, year);
        path.dataset.level =
          n === 0
            ? 0
            : n <= 5
              ? 1
              : n <= 10
                ? 2
                : n <= 20
                  ? 3
                  : n <= 40
                    ? 4
                    : 5;
        path.setAttribute("aria-label", path.dataset.d + "，累计" + n + "家次");
      });
      counts.forEach((text) => {
        text.textContent = index < 2 ? "" : count(text.dataset.countFor, year);
      });
      $$("#annualCards button").forEach((button) =>
        button.classList.toggle("active", button.dataset.year === year),
      );
      district(selected);
    }
    function stop() {
      clearInterval(timer);
      timer = null;
      $("#mapPlay").textContent = "重新播放";
      $("#mapStatus").textContent = manual ? "已停止 · 可手动选择" : "播放完成";
    }
    function play() {
      stop();
      index = 0;
      manual = false;
      render();
      $("#mapPlay").textContent = "暂停播放";
      $("#mapStatus").textContent = "自动播放历程";
      timer = setInterval(() => {
        index++;
        render();
        if (index === years.length - 1) stop();
      }, 2000);
    }
    YEARS.forEach((year) => {
      const button = document.createElement("button");
      button.dataset.year = year;
      button.innerHTML =
        year +
        "<b>" +
        YEAR_INFO[year].total +
        "</b><span>" +
        (year === "2026" ? "家 · 公示" : "家 · 当批") +
        "</span>";
      button.onclick = () => {
        manual = true;
        stop();
        index = years.indexOf(year);
        render();
      };
      $("#annualCards").append(button);
    });
    paths.forEach((path) => {
      path.tabIndex = 0;
      path.setAttribute("role", "button");
      path.onpointerenter = () => {
        manual = true;
        stop();
        district(path.dataset.d);
      };
      path.onfocus = () => {
        manual = true;
        stop();
        district(path.dataset.d);
      };
      function showList() {
        manual = true;
        stop();
        district(path.dataset.d);
        const year = years[index];
        const list = MARKET_DATA[year]?.[path.dataset.d] || [];
        openModal(
          path.dataset.d + " · " + year + "年当批名单",
          list.length
            ? "<ul>" +
                list.map((name) => "<li>" + name + "</li>").join("") +
                "</ul>"
            : "<p>该年度无该区名单数据。</p>",
        );
      }
      path.onclick = showList;
      path.onkeydown = (event) => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          showList();
        }
      };
    });
    $("#yearRange").oninput = (event) => {
      manual = true;
      stop();
      index = Number(event.target.value);
      render();
    };
    $("#mapPlay").onclick = () => {
      if (timer) {
        manual = true;
        stop();
      } else play();
    };
    page.addEventListener("pageenter", () => {
      if (!started) {
        started = true;
        if (!manual && !reduced()) play();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    render();
  }

  function initSamples() {
    const samples = [
      [
        "阳普国和菜市场",
        "杨浦区",
        "投诉更多集中在菜品质量。",
        373,
        308,
        560,
        230,
      ],
      [
        "花木幸福里樱花市集",
        "浦东新区",
        "180㎡平价菜专区，每日供应80余种蔬菜。",
        384,
        367,
        610,
        445,
      ],
      [
        "真如高陵集市",
        "普陀区",
        "2026年再次启动升级改造。",
        299,
        337,
        160,
        290,
      ],
      ["乌中市集", "徐汇区", "管理大屏设在办公室内。", 328, 362, 190, 465],
    ];
    const svg = $(".sample-svg");
    $(".sample-labels").remove();
    samples.forEach(([name, area, note, x, y, lx, ly], index) => {
      const card = document.createElement("button");
      card.innerHTML =
        "<small>" + area + "</small><b>" + name + "</b><p>" + note + "</p>";
      const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
      node.classList.add("sample-callout");
      node.setAttribute("tabindex", "0");
      node.setAttribute("role", "button");
      node.setAttribute("aria-label", name);
      node.innerHTML =
        '<path d="M' +
        x +
        " " +
        y +
        " L" +
        lx +
        " " +
        ly +
        '" fill="none" stroke="#aa522f" stroke-width="2"/><circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="7" fill="#aa522f"/><circle cx="' +
        lx +
        '" cy="' +
        ly +
        '" r="18" fill="#aa522f"/><text x="' +
        lx +
        '" y="' +
        (ly + 6) +
        '" fill="#fff5d5" text-anchor="middle" font-size="20">' +
        (index + 1) +
        "</text>";
      function select() {
        $$("#sampleCards button").forEach((button) =>
          button.classList.toggle("active", button === card),
        );
        $$(".sample-svg .district").forEach((path) => {
          path.style.fill = path.dataset.d === area ? "#798f4c" : "#cad4af";
        });
      }
      node.onclick = card.onclick = select;
      node.onkeydown = (event) => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          select();
        }
      };
      $("#sampleCards").append(card);
      svg.append(node);
    });
  }

  function initNativePanels() {
    window.addEventListener("message", (event) => {
      const panel = $$(".native-panel").find(
        (frame) => frame.contentWindow === event.source,
      );
      if (!panel) return;
      if (
        event.data?.marketPanel === panel.dataset.panel &&
        Number.isFinite(event.data.height)
      ) {
        const height = Math.min(2800, Math.max(300, event.data.height));
        if (Math.abs(panel.getBoundingClientRect().height - height) > 1)
          panel.style.height = height + "px";
      }
      if (event.data?.marketBudgetExplored && panel.dataset.panel === "budget")
        finishGate("scale");
    });
  }

  function initPriceExploration() {
    const seen = new Set();
    const text = {
      screen:
        "门口大屏包含实时成交、历史走势、最新菜价和平价菜公示。价格的采集范围与更新时间各有不同。",
      tag: "摊位价签对应具体商户与菜品。纸质、小黑板和电子价目表并存，清晰程度和更新情况影响找价。",
    };
    $$("[data-inspect]").forEach((button) => {
      button.onclick = () => {
        seen.add(button.dataset.inspect);
        button.classList.add("viewed");
        $("#exploreResult").textContent = text[button.dataset.inspect];
        if (seen.size === 2) finishGate("find");
      };
    });
    const columnExamples = [
      "<span>单价<span>交易时间</span></span><i></i><i></i><i></i><i></i><em>随成交滚动更新</em>",
      '<span class="trend-drawing"><i></i><i></i><i></i><i></i></span><em>历史价格走势 · 示意</em>',
      "<span>品名<span>采集价格</span></span><i></i><i></i><i></i><i></i><em>关注采集范围</em>",
      '<img src="assets/img/prints/price-greens.webp" alt="平价菜价签示意"><em>平价区特定摊位</em>',
    ];
    COLS.forEach((column, index) => {
      const button = document.createElement("button");
      button.setAttribute("aria-pressed", "false");
      button.innerHTML =
        '<span class="column-front"><b>' +
        column.name +
        '</b><span class="column-example column-example--' +
        index +
        '">' +
        columnExamples[index] +
        "</span><small>" +
        column.kind +
        ' · 点击翻面 ↻</small></span><span class="column-back" aria-hidden="true"><b>' +
        column.name +
        "</b>" +
        column.facts
          .map(
            ([k, v]) => "<span><strong>" + k + "</strong><br>" + v + "</span>",
          )
          .join("") +
        "<em>买菜参考度 " +
        column.verdict +
        "</em><span>" +
        column.why +
        "</span></span>";
      button.onclick = () => {
        const flipped = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", String(flipped));
        $(".column-front", button).setAttribute("aria-hidden", String(flipped));
        $(".column-back", button).setAttribute("aria-hidden", String(!flipped));
      };
      $("#priceColumns").append(button);
    });
    $("#screenGrid").innerHTML = "<i></i>".repeat(52);
    const summaries = [
      "同样是青菜，刚刚成交的价格、市场采集的价格和平价专柜的价格可能各不相同。",
      "四家菜场中，两家的大屏需要或正在维护，一家的数据更新有时存在延迟或错误。",
      "对于熟客，固定摊位动线与熟悉的价位，已经成为日常买菜的信息来源。",
      "清晰、及时更新的价目表能减少比较价格的麻烦；选定摊位后，口头问价仍很常见。",
    ];
    $$("[data-recap]").forEach((button) => {
      button.onclick = () => {
        $("#recapText").textContent = summaries[Number(button.dataset.recap)];
      };
    });
  }

  function initWeighing() {
    const steps = [
      ["摄像头", "电子秤摄像头采集菜品画面。", 20, 29, 42, 18],
      [
        "菜品放到摄像头前",
        "商户将消费者选择的菜品置于摄像头前。",
        55,
        27,
        47,
        22,
      ],
      ["机器识别品类", "机器识别菜品所属的大类。", 13, 26, 47, 28],
      [
        "显示细分产地与价格",
        "操作屏出现该品类的细分产地与价格。",
        13,
        26,
        47,
        28,
      ],
      ["人工选择", "商户进一步选择商品产地，确认对应价格。", 13, 26, 47, 28],
      ["结合重量计算", "机器结合重量计算交易金额。", 58, 26, 49, 23],
      ["最终结果", "顾客可核对单价、重量和金额。", 38, 40, 22, 14],
    ];
    let step = 0;
    function render() {
      const [name, description, top, left, width, height] = steps[step];
      $("#processAction").textContent = name;
      $("#processText").textContent = description;
      $("#processFocus").style.cssText =
        "top:" +
        top +
        "%;left:" +
        left +
        "%;width:" +
        width +
        "%;height:" +
        height +
        "%";
      $$("#processSteps button").forEach((button, i) => {
        button.classList.toggle("active", i === step);
        button.setAttribute("aria-current", i === step ? "step" : "false");
      });
      $("#processBack").disabled = step === 0;
      $("#processNext").disabled = step === steps.length - 1;
    }
    steps.forEach(([name], i) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.textContent = i + 1 + "  " + name;
      button.onclick = () => {
        step = i;
        render();
      };
      li.append(button);
      $("#processSteps").append(li);
    });
    $("#processBack").onclick = () => {
      step = Math.max(0, step - 1);
      render();
    };
    $("#processNext").onclick = () => {
      step = Math.min(steps.length - 1, step + 1);
      render();
    };
    render();
    let counted = false;
    $("#device-use").addEventListener("pageenter", () => {
      if (counted || reduced()) return;
      counted = true;
      const start = performance.now();
      function tick(time) {
        const value = Math.min(100, Math.round((time - start) / 9));
        $$("[data-count]").forEach((item) => (item.textContent = value));
        if (value < 100) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    $$("[data-facing]").forEach((button) => {
      button.onclick = () => {
        const side = button.dataset.facing === "side";
        $("#facingScale").classList.toggle("side", side);
        $("#facingNumber").innerHTML =
          (side ? "30" : "70") + "<small>%</small>";
        $("#facingHeading").textContent = side
          ? "侧放在两个摊位中间"
          : "屏幕正对消费者";
        $("#facingText").textContent = side
          ? "在走访的一家菜场，30%的秤屏初始没有朝向消费者，很难直接看清。"
          : "在走访的一家菜场，70%的电子秤初始面向消费者。";
        $$("[data-facing]").forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
      };
    });
  }

  function initRecords() {
    const seen = new Set();
    const visuals = [
      '<div class="record-fields">' +
        ["商品名称", "单价", "重量", "交易金额", "交易时间"]
          .map(
            (name, i) =>
              "<div><b>" +
              name +
              "</b><span>" +
              ["青菜", "—", "—", "—", "—"][i] +
              "</span></div>",
          )
          .join("") +
        "</div>",
      '<div class="record-flow"><div><b>不同摊位</b><p>商品 · 重量 · 单价 · 金额 · 时间</p></div><i>→</i><div><b>当天销售记录</b><p>按商品与时间归集</p></div><i>→</i><div><b>备货与记账</b><p>回看一天的生意</p></div></div>',
      '<div class="record-flow"><div><b>成交价格</b><p>同一商品的多笔交易</p></div><i>→</i><div><b>均价 / 中位数</b><p>均价＝价格之和÷记录数<br>中位数＝排序后的中间值</p></div><i>→</i><div><b>平价区定价</b><p>作为校准价格的参考</p></div></div>',
    ];
    const captions = [
      "消费者结束一次交易，菜场后台产生一条新的记录。此处展示字段结构。",
      "销售数据帮助商户安排备货与记账。管理人员也可了解不同商品的销售情况。",
      "走访中，有管理人员介绍，会参考智能秤采集的成交价计算均价或中位数，用于校准平价区定价。",
    ];
    function show(index, interacted) {
      $("#recordVisual").innerHTML = visuals[index];
      $("#recordCaption").textContent = captions[index];
      $$("[data-record]").forEach((button, i) =>
        button.classList.toggle("active", i === index),
      );
      if (interacted) seen.add(index);
      if (seen.size === 3) finishGate("account");
    }
    $$("[data-record]").forEach(
      (button) =>
        (button.onclick = () => show(Number(button.dataset.record), true)),
    );
    show(0, false);
  }

  function initTrace() {
    let step = -1;
    const content = [
      [
        "消费者",
        "小票记录商品名称、单价、重量和金额，手机付款记录只显示付款金额。",
      ],
      [
        "菜场摊位",
        "乌中市集电子秤打印的购物小票带有追溯二维码，扫码查询商品来源。",
      ],
      [
        "批发市场",
        "实际扫码显示，购买的水果来自同一家批发市场。具体产区和种植基地没有进一步信息。",
      ],
      [
        "种植基地 · 无进一步信息",
        "本次扫码能够查询到的范围止于批发市场。种植基地和具体产区未显示。",
      ],
    ];
    function show(index) {
      if (index > step + 1) {
        announce("请从消费者开始，依次查看追溯路径。");
        return;
      }
      step = Math.max(step, index);
      $("#traceResult").innerHTML =
        "<h3>" + content[index][0] + "</h3><p>" + content[index][1] + "</p>";
      $$("[data-trace]").forEach((button, i) =>
        button.classList.toggle("visited", i <= step && i < 3),
      );
      $("#traceNext").textContent =
        step >= 3 ? "查看实际扫码结果 →" : "沿小票继续追溯 →";
      if (step >= 3) finishGate("home");
    }
    $$("[data-trace]").forEach(
      (button) => (button.onclick = () => show(Number(button.dataset.trace))),
    );
    $("#traceNext").onclick = () => {
      if (step >= 3) goTo($("#home-result"));
      else show(step + 1);
    };
  }
  function initEnding() {
    const scenes = [
      ["2016", "最初的社区智慧微菜场建设，从居民家门口开始。"],
      [
        "2021",
        "场内智慧化改造的市级试点启动。入口大屏、电子秤、价目表与小票，进入市场日常。",
      ],
      [
        "2026",
        "十年过去，走进四家菜场，买菜依然和记忆中十分相似。消费者习惯问价、凭经验挑菜、在相熟的摊位前讨价还价。",
      ],
      [
        "持续使用",
        "交易记录帮助备货、定价与食品安全管理。如何让已经投入的设施持续发挥作用，也成为与新建、改造同样重要的问题。",
      ],
    ];
    let index = 0;
    function render() {
      $("#endingYear").textContent = scenes[index][0];
      $("#endingText").textContent = scenes[index][1];
      $("#endingBack").disabled = index === 0;
      $("#endingNext").textContent =
        index === 3 ? "查阅数据来源 →" : "继续阅读 →";
    }
    $("#endingNext").onclick = () => {
      if (index === 3) goTo($("#notes"));
      else {
        index++;
        render();
      }
    };
    $("#endingBack").onclick = () => {
      index = Math.max(0, index - 1);
      render();
    };
    render();
  }
  function boot() {
    initLoader();
    initModal();
    initSound();
    initNotes();
    initNavigation();
    initOpening();
    initCumulativeMap();
    initSamples();
    initNativePanels();
    initPriceExploration();
    initWeighing();
    initRecords();
    initTrace();
    initEnding();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
