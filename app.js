(function () {
    document.querySelectorAll("section, footer, .modal-backdrop").forEach(el => {
      if (el.parentElement !== document.body) document.body.appendChild(el);
    });
  
    document.querySelectorAll("section#catalog, .section").forEach(sec => {
      if (sec.textContent.includes("Модели с честной стартовой ценой") && !sec.querySelector("#catalog-grid")) sec.remove();
    });
    document.querySelectorAll("section#production, .section-dark").forEach(sec => {
      if (sec.textContent.includes("Собственная фабрика и европейские стандарты") && !sec.querySelector(".bento-list")) sec.remove();
    });
  
    const base = "https://mebeldoma174.ru";
    const validPhotos = [
      base + "/hero/hero-kitchen-3.jpg",
      base + "/media/products/187f10944ccc8d-md.webp",
      base + "/media/products/4f976ffbf55d03-md.webp",
      base + "/media/products/16f64e7d54b417-md.webp"
    ];
  
    document.querySelectorAll(".cat-tile").forEach((tile, i) => {
      tile.style.gap = "10px";
      const img = tile.querySelector("img");
      if (img) {
        img.src = validPhotos[i % validPhotos.length];
        img.style.cssText = "width:40px;height:40px;min-width:40px;flex-shrink:0;object-fit:cover;border-radius:8px;";
      }
    });
  
    document.querySelectorAll("img").forEach((img, idx) => {
      const src = img.getAttribute("src") || "";
      if (!src || src.includes("trust-1.jpg") || (!src.includes("/media/") && !src.includes("/hero/") && !src.startsWith("data:"))) {
        img.src = validPhotos[idx % validPhotos.length];
      }
      img.onerror = () => { img.src = validPhotos[0]; };
    });
    const storyWrap = document.getElementById("story-wrap");
    const storyBg = document.getElementById("story-bg");
    const topNav = document.getElementById("top-nav");
    if (storyBg && storyWrap) {
      storyBg.style.backgroundImage = 'url("' + validPhotos[0] + '")';
      requestAnimationFrame(() => requestAnimationFrame(() => storyWrap.classList.add("loaded")));
      window.addEventListener("scroll", () => {
        const rect = storyWrap.getBoundingClientRect();
        const total = Math.max(storyWrap.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(-rect.top, 0), total) / total;
        storyBg.style.transform = "scale(" + (1 + progress * 0.06) + ")";
        storyWrap.classList.toggle("step-2", progress > 0.28);
        if (topNav) topNav.classList.toggle("scrolled", window.scrollY > window.innerHeight * 0.85);
      }, { passive: true });
    }
  
    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add("open");
      document.body.classList.add("modal-open");
    }
    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("open");
      if (!document.querySelector(".modal-backdrop.open")) document.body.classList.remove("modal-open");
    }
    document.querySelectorAll("[data-close-modal]").forEach(btn => btn.onclick = () => closeModal(btn.dataset.closeModal));
    document.querySelectorAll(".modal-backdrop").forEach(bg => bg.onclick = (e) => { if (e.target === bg) closeModal(bg.id); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") document.querySelectorAll(".modal-backdrop.open").forEach(m => closeModal(m.id));
    });
    const cityToggle = document.getElementById("city-toggle");
    const cityDrop = document.getElementById("city-drop");
    if (cityToggle && cityDrop) {
      cityToggle.onclick = (e) => { e.stopPropagation(); cityDrop.classList.toggle("open"); };
      document.addEventListener("click", () => cityDrop.classList.remove("open"));
      cityDrop.querySelectorAll("button").forEach(btn => btn.onclick = () => {
        document.getElementById("current-city").textContent = btn.dataset.city;
        document.getElementById("showroom-addr").textContent = btn.dataset.addr;
        const hp = document.getElementById("header-phone");
        const fp = document.getElementById("footer-phone");
        if (hp) { hp.textContent = btn.dataset.phone; hp.href = "tel:" + btn.dataset.tel; }
        if (fp) { fp.textContent = btn.dataset.phone; fp.href = "tel:" + btn.dataset.tel; }
        document.getElementById("footer-addr").textContent = "г. " + btn.dataset.city + " • " + btn.dataset.addr;
        document.querySelectorAll(".city-inline").forEach(el => el.textContent = btn.dataset.city.toUpperCase());
        cityDrop.classList.remove("open");
      });
    }
  
    const b2bData = {
      "Дизайнерам": "Вознаграждение до 12% от бюджета заказа, 3D-модели и персональный технолог.",
      "Застройщикам": "Комплексная меблировка квартир и шоурумов ЖК по оптовым тарифам.",
      "Франшиза": "Готовая бизнес-модель мебельной студии с прямыми поставками с фабрики."
    };
    document.querySelectorAll("[data-b2b]").forEach(btn => btn.onclick = () => {
      document.getElementById("b2b-title").textContent = btn.dataset.b2b;
      document.getElementById("b2b-desc").textContent = b2bData[btn.dataset.b2b] || b2bData["Дизайнерам"];
      document.getElementById("b2b-msg").textContent = "";
      openModal("b2b-modal");
    });
    const b2bForm = document.getElementById("b2b-form");
    if (b2bForm) b2bForm.onsubmit = (e) => {
      e.preventDefault();
      document.getElementById("b2b-msg").textContent = "Заявка принята! Мы свяжемся с вами в течение 30 минут.";
      setTimeout(() => { closeModal("b2b-modal"); b2bForm.reset(); document.getElementById("b2b-msg").textContent = ""; }, 1200);
    };
    const openDesignBtn = document.getElementById("open-design-modal");
    if (openDesignBtn) openDesignBtn.onclick = () => { document.getElementById("dm-topic").value = "Бесплатный дизайн-проект и замер"; document.getElementById("dm-msg").textContent = ""; openModal("design-modal"); };
    document.querySelectorAll("[data-open-design]").forEach(btn => btn.onclick = () => { document.getElementById("dm-topic").value = btn.dataset.openDesign; document.getElementById("dm-msg").textContent = ""; openModal("design-modal"); });
    const dmForm = document.getElementById("dm-form");
    if (dmForm) dmForm.onsubmit = (e) => {
      e.preventDefault();
      document.getElementById("dm-msg").textContent = "Заявка принята! Специалист свяжется с вами в течение 15 минут.";
      setTimeout(() => { closeModal("design-modal"); dmForm.reset(); document.getElementById("dm-msg").textContent = ""; }, 1200);
    };
  
    const casesData = [
      { tag: "Кейс 01 • Газовое оборудование", title: "Прячем газовый котёл и трубы без потери места", desc: "Проектируем верхний шкаф-пенал без дна и задней стенки с вентиляционными решётками и отступом 50 мм. Счётчик и краны остаются в доступе." },
      { tag: "Кейс 02 • Малогабаритки", title: "Маскируем вентиляционную шахту в малогабаритке", desc: "Изготавливаем модуль уменьшенной глубины вровень с основной линией столешницы и навесных шкафов." },
      { tag: "Кейс 03 • Постирочная зона", title: "Встраиваем постирочную зону внутрь кухни", desc: "Ставим стиральную и сушильную машины в усиленный пенал с виброопорами и шумоизоляцией фасадов." },
      { tag: "Кейс 04 • Эргономика", title: "Эргономика для высокого роста: расчёт высоты столешницы", desc: "Поднимаем рабочую поверхность до 91–95 см за счёт увеличенного корпуса и высокого цоколя, снимая нагрузку со спины." }
    ];
    let currentCaseTitle = "";
    document.querySelectorAll("[data-case]").forEach(btn => btn.onclick = () => {
      const item = casesData[+btn.dataset.case] || casesData[0];
      currentCaseTitle = item.title;
      document.getElementById("cm-tag").textContent = item.tag;
      document.getElementById("cm-title").textContent = item.title;
      document.getElementById("cm-desc").textContent = item.desc;
      openModal("case-modal");
    });
    const cmCta = document.getElementById("cm-to-quiz");
    if (cmCta) cmCta.onclick = () => { closeModal("case-modal"); openQuiz("Проект с решением: " + currentCaseTitle, 115000); };
    const matDetails = {
        "ЛДСП": { mult: 1.0, info: "ЛДСП Egger (Австрия) — класс E1, влагостойкая кромка PUR." },
        "МДФ Плёнка": { mult: 1.12, info: "МДФ в плёнке ПВХ — устойчивость к пару и лёгкий уход." },
        "Пластик AGT": { mult: 1.24, info: "Пластик AGT — матовая поверхность soft-touch без отпечатков пальцев." },
        "МДФ Эмаль": { mult: 1.38, info: "МДФ Эмаль (7 слоёв) — 100% влагостойкость и выбор из 2 000 оттенков RAL." },
        "Массив": { mult: 1.58, info: "Массив дуба и ясеня — натуральное дерево, срок службы более 25 лет." },
        "Шпон": { mult: 1.34, info: "Натуральный шпон под защитным матовым лаком." },
        "Ткани": { mult: 1.15, info: "Антивандальный велюр и букле (80 000 циклов)." }
      };
      const swatchesList = [
        { name: "Сканди Белый", hex: "#f8fafc" }, { name: "Тёплый Кашемир", hex: "#d6ccc2" },
        { name: "Шалфей Матовый", hex: "#94a396" }, { name: "Графит Антрацит", hex: "#334155" }, { name: "Натуральный Дуб", hex: "#a16207" }
      ];
      const models = [
        { name: "Кухня Модерн", cat: "Кухни", badge: "Хит", price: 105000, mats: ["ЛДСП", "МДФ Плёнка", "Пластик AGT", "МДФ Эмаль"], imgs: [validPhotos[1], validPhotos[0], validPhotos[2], validPhotos[3]], desc: "Гладкие матовые фасады с профилем Gola и антресолями под потолок." },
        { name: "Кухня Лофт Индастриал", cat: "Кухни", badge: "Новинка", price: 80000, mats: ["ЛДСП", "Пластик AGT", "Шпон", "МДФ Эмаль"], imgs: [validPhotos[2], validPhotos[1], validPhotos[0], validPhotos[3]], desc: "Текстура дуба с графитовыми модулями и чёрной фурнитурой." },
        { name: "Кухня Классик Эмаль", cat: "Кухни", badge: "Скидка -30%", price: 97000, mats: ["МДФ Плёнка", "МДФ Эмаль", "Массив"], imgs: [validPhotos[3], validPhotos[0], validPhotos[1], validPhotos[2]], desc: "Фрезеровка фасадов в матовой эмали и доводчики Blum." },
        { name: "Шкаф-купе и гардеробная Норд", cat: "Шкафы", badge: "Хит", price: 64000, mats: ["ЛДСП", "МДФ Плёнка", "Шпон", "МДФ Эмаль"], imgs: [validPhotos[0], validPhotos[1], validPhotos[2], validPhotos[3]], desc: "Бесшумная система дверей, пантографы и тёплая LED-подсветка." },
        { name: "Комплект для ванной Аква", cat: "Ванные", badge: "Новинка", price: 42000, mats: ["МДФ Плёнка", "Пластик AGT", "МДФ Эмаль"], imgs: [validPhotos[1], validPhotos[3], validPhotos[0], validPhotos[2]], desc: "Подвесная тумба и пенал с влагозащитой и каменной столешницей." },
        { name: "Диван и кровать Велюр Софт", cat: "Мягкая мебель", badge: "Скидка -30%", price: 58000, mats: ["Ткани", "Массив"], imgs: [validPhotos[2], validPhotos[0], validPhotos[1], validPhotos[3]], desc: "Анатомическая посадка, каркас из берёзы и антивандальные ткани." }
      ];
      let activeCat = "Все", activeSort = "default", currentQvModel = models[0], currentQvPrice = 105000;
      const hint = document.getElementById("material-hint");
      let grid = document.getElementById("catalog-grid");
      if (hint && !grid) { grid = document.createElement("div"); grid.id = "catalog-grid"; grid.className = "cards"; hint.parentNode.appendChild(grid); }
    
      const qvSpecsBox = document.querySelector(".qv-specs");
      if (qvSpecsBox) {
        qvSpecsBox.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--milk);padding:16px;border-radius:12px;margin-bottom:16px;align-items:start;";
        qvSpecsBox.querySelectorAll("div").forEach(col => {
          const sp = col.querySelector("span"), st = col.querySelector("strong");
          if (sp) sp.style.cssText = "display:block;font-size:12px;color:var(--muted);margin-bottom:4px;line-height:1.3;";
          if (st) st.style.cssText = "display:block;font-size:13px;color:var(--text);line-height:1.35;";
        });
      }
    
      const facadePalettes = {
        "Сканди Белый": { bg: "rgba(255, 255, 255, 0.22)", blend: "soft-light" },
        "Тёплый Кашемир": { bg: "rgba(214, 192, 170, 0.32)", blend: "multiply" },
        "Шалфей Матовый": { bg: "rgba(120, 158, 132, 0.36)", blend: "multiply" },
        "Графит Матовый": { bg: "rgba(45, 52, 64, 0.42)", blend: "multiply" },
        "Графит Антрацит": { bg: "rgba(45, 52, 64, 0.42)", blend: "multiply" },
        "Натуральный Дуб": { bg: "rgba(185, 118, 48, 0.34)", blend: "multiply" }
      };
    
    
      function recolorFacadesOnly(imgEl, label) {
        if (!imgEl || !imgEl.parentElement) return;
        const pal = facadePalettes[label];
        if (!pal) return;
        const wrap = imgEl.parentElement;
        wrap.style.position = "relative";
        let mask = wrap.querySelector(".cabinet-zone-mask");
        if (!mask) {
          mask = document.createElement("div");
          mask.className = "cabinet-zone-mask";
          wrap.appendChild(mask);
        }
        mask.style.mixBlendMode = pal.blend;
        mask.style.backgroundColor = pal.bg;
      }
      function openQuickView(model) {
        currentQvModel = model;
        document.getElementById("qv-cat").textContent = model.cat;
        document.getElementById("qv-title").textContent = model.name;
        document.getElementById("qv-desc").textContent = model.desc;
        const mainImg = document.getElementById("qv-main-img");
        mainImg.src = model.imgs[0];
        const oldMask = document.querySelector(".qv-main-box .cabinet-zone-mask");
        if (oldMask) oldMask.style.backgroundColor = "transparent";
    
        const thumbsWrap = document.getElementById("qv-thumbs");
        thumbsWrap.innerHTML = model.imgs.map((src, i) => '<img src="' + src + '" class="' + (i === 0 ? "active" : "") + '" />').join("");
        thumbsWrap.querySelectorAll("img").forEach(img => img.onclick = () => {
          thumbsWrap.querySelectorAll("img").forEach(x => x.classList.remove("active"));
          img.classList.add("active"); mainImg.src = img.src;
          const m = document.querySelector(".qv-main-box .cabinet-zone-mask");
          if (m) m.style.backgroundColor = "transparent";
        });
        const matsWrap = document.getElementById("qv-mats");
        matsWrap.innerHTML = model.mats.map((m, i) => '<button type="button" class="pill ' + (i === 0 ? "active" : "") + '" data-mat="' + m + '">' + m + '</button>').join("");
        function selectQvMat(matKey) {
          const info = matDetails[matKey] || { mult: 1.0, info: "" };
          currentQvPrice = Math.round((model.price * info.mult) / 100) * 100;
          document.getElementById("qv-price").textContent = "от " + currentQvPrice.toLocaleString("ru-RU") + " ₽";
          document.getElementById("qv-credit").textContent = "Рассрочка 0%: от " + Math.round(currentQvPrice / 12).toLocaleString("ru-RU") + " ₽/мес.";
          document.getElementById("qv-mat-benefit").textContent = info.info;
        }
        selectQvMat(model.mats[0]);
        matsWrap.querySelectorAll(".pill").forEach(b => b.onclick = () => {
          matsWrap.querySelectorAll(".pill").forEach(x => x.classList.remove("active"));
          b.classList.add("active"); selectQvMat(b.dataset.mat);
        });
        const swWrap = document.getElementById("qv-swatches");
        document.getElementById("qv-color-name").textContent = swatchesList[0].name;
        swWrap.innerHTML = swatchesList.map((s, i) => '<button type="button" class="swatch ' + (i === 0 ? "active" : "") + '" style="background:' + s.hex + ';" data-cname="' + s.name + '"></button>').join("");
        swWrap.querySelectorAll(".swatch").forEach(s => s.onclick = () => {
          swWrap.querySelectorAll(".swatch").forEach(x => x.classList.remove("active"));
          s.classList.add("active");
          document.getElementById("qv-color-name").textContent = s.dataset.cname;
          recolorFacadesOnly(mainImg, s.dataset.cname);
        });
        openModal("qv-modal");
      }
      const qvToQuiz = document.getElementById("qv-to-quiz");
      if (qvToQuiz) qvToQuiz.onclick = () => { closeModal("qv-modal"); openQuiz(currentQvModel.name, currentQvPrice); };
      function renderCatalog() {
        if (!grid) return;
        let list = models.filter(m => activeCat === "Все" || m.cat === activeCat);
        if (activeSort === "asc") list.sort((a, b) => a.price - b.price);
        if (activeSort === "desc") list.sort((a, b) => b.price - a.price);
        grid.innerHTML = list.map(m =>
          '<div class="card" data-midx="' + models.indexOf(m) + '">' +
            '<div class="card-img-box"><span class="cat-badge ' + (m.badge === "Хит" ? "hit" : "") + '">' + m.badge + '</span><img src="' + m.imgs[0] + '" /><button type="button" class="qv-hover-btn">Быстрый просмотр</button></div>' +
            '<div class="card-body"><h3>' + m.name + '</h3><p>' + m.desc + '</p>' +
              '<div class="mat-tags">' + m.mats.map(t => '<button type="button" class="mat-tag" data-mat="' + t + '">' + t + '</button>').join("") + '</div>' +
              '<div class="card-foot"><span class="card-price">от ' + m.price.toLocaleString("ru-RU") + ' ₽</span><button type="button" class="btn-outline-sm card-quiz-btn">Рассчитать по размерам</button></div>' +
            '</div></div>'
        ).join("");
        grid.querySelectorAll(".card").forEach(card => {
          const m = models[+card.dataset.midx];
          card.querySelector(".card-img-box").onclick = () => openQuickView(m);
          card.querySelector("h3").onclick = () => openQuickView(m);
          card.querySelector(".card-quiz-btn").onclick = () => openQuiz(m.name, m.price);
        });
        grid.querySelectorAll(".mat-tag").forEach(btn => btn.onclick = (e) => {
          e.stopPropagation();
          const info = matDetails[btn.dataset.mat];
          document.getElementById("material-hint").textContent = info ? info.info : btn.dataset.mat;
        });
      }
      document.querySelectorAll("#cat-tabs .pill").forEach(b => b.onclick = () => {
        document.querySelectorAll("#cat-tabs .pill").forEach(x => x.classList.remove("active"));
        b.classList.add("active"); activeCat = b.dataset.cat; renderCatalog();
      });
      document.querySelectorAll('a[href^="#"]').forEach(a => a.onclick = (e) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
        if (a.dataset.catJump) {
          const tab = document.querySelector('#cat-tabs .pill[data-cat="' + a.dataset.catJump + '"]');
          if (tab) tab.click();
        }
      });
      const catSort = document.getElementById("cat-sort");
      if (catSort) catSort.onchange = (e) => { activeSort = e.target.value; renderCatalog(); };
      renderCatalog();
      let quizStep = 1, quizBase = 32000, quizShapeMult = 1.0, quizShapeName = "Прямая", quizTierMult = 1.0, quizTierName = "Оптима";
      function updateQuizCalc() {
        const len = parseFloat(document.getElementById("quiz-len").value);
        document.getElementById("quiz-len-val").textContent = len.toFixed(1) + " м";
        let optsSum = 0;
        document.querySelectorAll(".quiz-opt:checked").forEach(c => optsSum += +c.value);
        const mid = Math.round((quizBase * len * quizShapeMult * quizTierMult + optsSum) / 1000) * 1000;
        document.getElementById("quiz-final-price").textContent = (Math.round(mid * 0.94 / 1000) * 1000).toLocaleString("ru-RU") + " — " + (Math.round(mid * 1.08 / 1000) * 1000).toLocaleString("ru-RU") + " ₽";
        document.getElementById("quiz-summary-text").textContent = quizShapeName + " • " + len.toFixed(1) + " м • " + quizTierName;
      }
      function showQuizStep(s) {
        quizStep = s;
        document.querySelectorAll(".quiz-step").forEach(el => el.classList.toggle("active", +el.dataset.step === s));
        document.getElementById("quiz-step-label").textContent = "Шаг " + s + " из 4";
        document.getElementById("quiz-bar-fill").style.width = (s * 25) + "%";
        document.getElementById("quiz-prev").style.visibility = s > 1 ? "visible" : "hidden";
        document.getElementById("quiz-next").style.display = s < 4 ? "inline-flex" : "none";
        if (s === 4) updateQuizCalc();
      }
      function openQuiz(title, startPrice) {
        document.getElementById("quiz-model-tag").textContent = "Расчёт: " + (title || "Индивидуальный проект");
        quizBase = startPrice ? Math.max(Math.round(startPrice / 3.2), 20000) : 32000;
        document.getElementById("qf-msg").textContent = "";
        showQuizStep(1); openModal("quiz-modal");
      }
      document.querySelectorAll("[data-open-quiz]").forEach(b => b.onclick = () => openQuiz(b.dataset.openQuiz, 102000));
      document.getElementById("quiz-prev").onclick = () => { if (quizStep > 1) showQuizStep(quizStep - 1); };
      document.getElementById("quiz-next").onclick = () => { if (quizStep < 4) showQuizStep(quizStep + 1); };
      document.querySelectorAll("#quiz-shapes .shape-card").forEach(c => c.onclick = () => {
        document.querySelectorAll("#quiz-shapes .shape-card").forEach(x => x.classList.remove("active"));
        c.classList.add("active"); quizShapeMult = +c.dataset.mult; quizShapeName = c.dataset.name; updateQuizCalc();
      });
      document.querySelectorAll("#quiz-tier .pill").forEach(b => b.onclick = () => {
        document.querySelectorAll("#quiz-tier .pill").forEach(x => x.classList.remove("active"));
        b.classList.add("active"); quizTierMult = +b.dataset.tmult; quizTierName = b.dataset.tname; updateQuizCalc();
      });
      document.querySelectorAll(".quiz-opt").forEach(c => c.onchange = updateQuizCalc);
      const qfForm = document.getElementById("quiz-final-form");
      if (qfForm) {
        qfForm.onsubmit = (e) => {
          e.preventDefault();
          document.getElementById("qf-msg").textContent = "Расчёт (" + document.getElementById("quiz-final-price").textContent + ") зафиксирован! Дизайнер свяжется с вами в течение 15 минут.";
          setTimeout(() => { closeModal("quiz-modal"); qfForm.reset(); document.getElementById("qf-msg").textContent = ""; }, 1200);
        };
      }
      const baWrap = document.getElementById("ba-wrap"), baBefore = document.getElementById("ba-before"), baLine = document.getElementById("ba-line"), baSlider = document.getElementById("ba-slider");
      if (baWrap && baBefore && baLine) {
        if (baSlider) baSlider.style.display = "none";
        baWrap.style.cursor = "ew-resize";
        baWrap.querySelectorAll("img").forEach(im => { im.setAttribute("draggable", "false"); im.ondragstart = () => false; });
        let targetPct = 50, currentPct = 50, dragging = false;
        baWrap.addEventListener("pointerdown", (e) => { if (!e.target.closest(".hotspot")) { dragging = true; baWrap.setPointerCapture(e.pointerId); const r = baWrap.getBoundingClientRect(); targetPct = Math.min(Math.max(((e.clientX - r.left) / r.width) * 100, 4), 96); } });
        baWrap.addEventListener("pointermove", (e) => { if (dragging) { const r = baWrap.getBoundingClientRect(); targetPct = Math.min(Math.max(((e.clientX - r.left) / r.width) * 100, 4), 96); } });
        baWrap.addEventListener("pointerup", () => { dragging = false; });
        (function animateBa() { currentPct += (targetPct - currentPct) * 0.22; baBefore.style.clipPath = "inset(0 " + (100 - currentPct).toFixed(2) + "% 0 0)"; baLine.style.left = currentPct.toFixed(2) + "%"; requestAnimationFrame(animateBa); })();
      }
    
      let basePrice = 32000, typeName = "Кухня на заказ", shapeMult = 1.0, shapeName = "Прямая", mult = 1.0, matName = "ЛДСП Egger / МДФ Пленка", addFur = 0;
      function updateCalc(len) {
        const total = Math.round((basePrice * len * shapeMult * mult + addFur) / 100) * 100;
        document.getElementById("total-price").textContent = total.toLocaleString("ru-RU") + " ₽";
        document.getElementById("installment-line").textContent = "Или в рассрочку 0%: от " + Math.round(total / 12).toLocaleString("ru-RU") + " ₽ / мес. на 12 мес.";
        document.getElementById("sum-desc").textContent = typeName + " • " + shapeName + " • " + len.toFixed(1) + " м • " + matName;
        document.getElementById("gift-box").textContent = total >= 200000 ? "Подарок активирован: вытяжка LEX GS BLOC G 600 Black бесплатно!" : "При заказе от 200 000 ₽ — вытяжка LEX GS BLOC G 600 Black в подарок!";
      }
      document.querySelectorAll("#type-pills .pill").forEach(b => b.onclick = () => { document.querySelectorAll("#type-pills .pill").forEach(x => x.classList.remove("active")); b.classList.add("active"); basePrice = +b.dataset.base; typeName = b.dataset.name; updateCalc(parseFloat(document.getElementById("len-range").value)); });
      document.querySelectorAll("#shape-pills .pill").forEach(b => b.onclick = () => { document.querySelectorAll("#shape-pills .pill").forEach(x => x.classList.remove("active")); b.classList.add("active"); shapeMult = +b.dataset.shape; shapeName = b.dataset.sname; updateCalc(parseFloat(document.getElementById("len-range").value)); });
      document.querySelectorAll("#mat-pills .pill").forEach(b => b.onclick = () => { document.querySelectorAll("#mat-pills .pill").forEach(x => x.classList.remove("active")); b.classList.add("active"); mult = +b.dataset.mult; matName = b.dataset.mat; updateCalc(parseFloat(document.getElementById("len-range").value)); });
      document.querySelectorAll("#fur-pills .pill").forEach(b => b.onclick = () => { document.querySelectorAll("#fur-pills .pill").forEach(x => x.classList.remove("active")); b.classList.add("active"); addFur = +b.dataset.add; updateCalc(parseFloat(document.getElementById("len-range").value)); });
      function makeButterRange(inputId, valId, onMove) {
        const inp = document.getElementById(inputId), valEl = document.getElementById(valId);
        if (!inp) return;
        const min = parseFloat(inp.min) || 1.5, max = parseFloat(inp.max) || 6.5;
        let targetVal = parseFloat(inp.value) || 3.2, currentVal = targetVal, dragging = false;
        const track = document.createElement("div"); track.style.cssText = "position:relative;height:28px;display:flex;align-items:center;cursor:pointer;user-select:none;touch-action:none;";
        const bar = document.createElement("div"); bar.style.cssText = "position:relative;width:100%;height:6px;border-radius:99px;background:var(--line);";
        const fill = document.createElement("div"); fill.style.cssText = "position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--accent);";
        const thumb = document.createElement("div"); thumb.style.cssText = "position:absolute;top:50%;width:22px;height:22px;border-radius:50%;background:var(--accent);border:3px solid #fff;box-shadow:0 3px 12px rgba(185,28,28,0.4);transform:translate(-50%,-50%);";
        bar.appendChild(fill); bar.appendChild(thumb); track.appendChild(bar); inp.style.display = "none"; inp.parentNode.insertBefore(track, inp.nextSibling);
        function setX(x) { const r = bar.getBoundingClientRect(); targetVal = min + Math.min(Math.max((x - r.left) / r.width, 0), 1) * (max - min); inp.value = targetVal.toFixed(2); }
        track.addEventListener("pointerdown", (e) => { dragging = true; track.setPointerCapture(e.pointerId); setX(e.clientX); });
        track.addEventListener("pointermove", (e) => { if (dragging) setX(e.clientX); });
        track.addEventListener("pointerup", () => { dragging = false; });
        let last = "";
        (function loop() {
          targetVal = parseFloat(inp.value) || targetVal; currentVal += (targetVal - currentVal) * 0.28;
          const pct = ((currentVal - min) / (max - min)) * 100; fill.style.width = pct.toFixed(2) + "%"; thumb.style.left = pct.toFixed(2) + "%";
          const txt = currentVal.toFixed(1) + " м";
          if (txt !== last) { last = txt; if (valEl) valEl.textContent = txt; if (onMove) onMove(currentVal); }
          requestAnimationFrame(loop);
        })();
      }
      makeButterRange("len-range", "len-val", updateCalc);
      makeButterRange("quiz-len", "quiz-len-val", updateQuizCalc);
    
      document.getElementById("send-calc-btn").onclick = () => {
        if (!document.getElementById("c-phone").value.trim()) { alert("Укажите телефон или контакт"); return; }
        document.getElementById("calc-msg").textContent = "Смета (" + document.getElementById("total-price").textContent + ") зафиксирована!";
      };
    
      const roomStage = document.querySelector(".room-stage"), roomImg = document.getElementById("room-img");
      let glowLayer = null;
      if (roomStage) { glowLayer = document.createElement("div"); glowLayer.className = "ai-led-glow"; roomStage.appendChild(glowLayer); }
      document.getElementById("room-upload").onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader(); r.onload = (ev) => { roomImg.src = ev.target.result; const m = roomStage && roomStage.querySelector(".cabinet-zone-mask"); if (m) m.style.backgroundColor = "transparent"; }; r.readAsDataURL(f);
      };
      document.querySelectorAll("#color-pills .pill").forEach(b => b.onclick = () => {
        document.querySelectorAll("#color-pills .pill").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        const label = b.textContent.trim();
        document.getElementById("ai-status").textContent = "AI-визуализация • " + label;
        recolorFacadesOnly(roomImg, label);
      });
      let ledOn = true;
      document.getElementById("led-toggle").onclick = function () { ledOn = !ledOn; this.classList.toggle("active", ledOn); this.textContent = "Теплая подсветка: " + (ledOn ? "ВКЛ" : "ВЫКЛ"); if (glowLayer) glowLayer.style.opacity = ledOn ? "1" : "0"; };
      document.querySelectorAll(".md-chat-btn, .md-chat-box").forEach(el => el.remove());
      const chatBtn = document.createElement("button");
      chatBtn.className = "md-chat-btn";
      chatBtn.innerHTML = '💬<span class="md-chat-dot"></span>';
    
      const chatBox = document.createElement("div");
      chatBox.className = "md-chat-box";
      chatBox.innerHTML =
        '<div class="md-chat-head">' +
          '<div><strong style="font-size:14px;display:block;">Галина • Мебель Дома</strong><span style="font-size:11px;opacity:0.9;">AI-дизайнер онлайн</span></div>' +
          '<button type="button" class="js-chat-close" style="background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1;">×</button>' +
        '</div>' +
        '<div class="md-chat-log js-chat-log">' +
          '<div class="md-msg bot">Здравствуйте! 👋 Помогу подобрать модель, рассчитать рассрочку 0% или подсказать по материалам фасадов.</div>' +
        '</div>' +
        '<div class="md-quick js-chat-quick">' +
          '<button type="button" data-q="Как работает рассрочка 0%? 💳">Рассрочка 0%</button>' +
          '<button type="button" data-q="Что лучше: эмаль или пластик? ✨">Сравнить материалы</button>' +
          '<button type="button" data-q="Выезжает ли замерщик бесплатно? 📐">Замер на дом</button>' +
        '</div>' +
        '<div class="js-emoji-bar" style="display:none;padding:6px 10px;background:#fff;border-top:1px solid var(--line);gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="js-em" style="border:none;background:none;font-size:18px;cursor:pointer;">😊</button>' +
          '<button type="button" class="js-em" style="border:none;background:none;font-size:18px;cursor:pointer;">👍</button>' +
          '<button type="button" class="js-em" style="border:none;background:none;font-size:18px;cursor:pointer;">🔥</button>' +
          '<button type="button" class="js-em" style="border:none;background:none;font-size:18px;cursor:pointer;">❤️</button>' +
          '<button type="button" class="js-em" style="border:none;background:none;font-size:18px;cursor:pointer;">🏠</button>' +
          '<button type="button" class="js-em" style="border:none;background:none;font-size:18px;cursor:pointer;">📐</button>' +
        '</div>' +
        '<div class="js-dots-menu" style="display:none;padding:8px 12px;background:#fff;border-top:1px solid var(--line);justify-content:flex-start;">' +
          '<button type="button" class="js-chat-clear" style="background:var(--soft);color:var(--accent);border:none;font-size:12px;font-weight:700;padding:6px 12px;border-radius:8px;cursor:pointer;">🗑️ Очистить диалог</button>' +
        '</div>' +
        '<form class="md-chat-form js-chat-form">' +
          '<button type="button" class="js-emoji-btn" title="Смайлики" style="background:#fff;color:#57534e;border:none;outline:none;padding:0 6px 0 10px;font-size:18px;cursor:pointer;">😊</button>' +
          '<button type="button" class="js-dots-btn" title="Меню чата" style="background:#fff;color:#57534e;border:none;outline:none;padding:0 6px;font-size:18px;font-weight:800;cursor:pointer;">⋮</button>' +
          '<input type="text" class="js-chat-inp" placeholder="Напишите вопрос..." required />' +
          '<button type="submit">➤</button>' +
        '</form>';
        document.body.appendChild(chatBtn);
        document.body.appendChild(chatBox);
      
        const chatLog = chatBox.querySelector(".js-chat-log");
        const inp = chatBox.querySelector(".js-chat-inp");
        const emojiBar = chatBox.querySelector(".js-emoji-bar");
        const dotsMenu = chatBox.querySelector(".js-dots-menu");
        let wasClosed = false;
      
        chatBtn.onclick = () => chatBox.classList.toggle("open");
        chatBox.querySelector(".js-chat-close").onclick = () => { chatBox.classList.remove("open"); wasClosed = true; };
        chatBox.querySelector(".js-emoji-btn").onclick = () => { dotsMenu.style.display = "none"; emojiBar.style.display = emojiBar.style.display === "flex" ? "none" : "flex"; };
        chatBox.querySelector(".js-dots-btn").onclick = () => { emojiBar.style.display = "none"; dotsMenu.style.display = dotsMenu.style.display === "flex" ? "none" : "flex"; };
        chatBox.querySelector(".js-chat-clear").onclick = () => { chatLog.innerHTML = '<div class="md-msg bot">Диалог очищен ✨ Задайте новый вопрос!</div>'; dotsMenu.style.display = "none"; inp.value = ""; inp.focus(); };
        chatBox.querySelectorAll(".js-em").forEach(em => em.onclick = () => { inp.value += em.textContent; inp.focus(); });
        setTimeout(() => { if (!wasClosed && !chatBox.classList.contains("open")) chatBox.classList.add("open"); }, 10000);
      
        function sendChat(q) {
          const u = document.createElement("div"); u.className = "md-msg user"; u.textContent = q; chatLog.appendChild(u); chatLog.scrollTop = chatLog.scrollHeight;
          setTimeout(() => {
            const b = document.createElement("div"); b.className = "md-msg bot"; const l = q.toLowerCase();
            if (l.includes("рассроч")) b.textContent = "Оформляем рассрочку 0% без переплат на 6, 12 или 24 месяца прямо при заключении договора 💳";
            else if (l.includes("материал") || l.includes("эмал") || l.includes("пластик")) b.textContent = "Пластик AGT максимальный по ударопрочности, а Эмаль даёт любую фрезеровку и 100% влагостойкость ✨";
            else if (l.includes("замер") || l.includes("выез")) b.textContent = "Дизайнер-замерщик выезжает бесплатно по всему Челябинску с образцами фасадов и столешниц! 📐";
            else b.textContent = "Спасибо за вопрос! 😊 Напишите нам в Telegram @qZangetsu или позвоните +7 (999) 123-23-18 — ответим за 5 минут.";
            chatLog.appendChild(b); chatLog.scrollTop = chatLog.scrollHeight;
          }, 350);
        }
        chatBox.querySelectorAll(".js-chat-quick button").forEach(btn => btn.onclick = () => sendChat(btn.dataset.q));
        chatBox.querySelector(".js-chat-form").onsubmit = (e) => { e.preventDefault(); if (!inp.value.trim()) return; sendChat(inp.value.trim()); inp.value = ""; emojiBar.style.display = "none"; dotsMenu.style.display = "none"; };
      
        const revealObs = new IntersectionObserver((entries) => { entries.forEach(e => e.target.classList.toggle("in", e.isIntersecting)); }, { threshold: 0.08 });
        document.querySelectorAll(".reveal-up").forEach(el => revealObs.observe(el));
      })();
      setTimeout(() => {
        if (window.innerWidth > 768 && !wasClosed && !chatBox.classList.contains("open")) {
          chatBox.classList.add("open");
        }
      }, 10000);
                                           