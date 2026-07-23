// 全局控制与多语言加载逻辑 (js/app.js)

// 全局语言状态管理
window.K_Lang = {
  current: localStorage.getItem("k_travel_lang") || "zh",
  
  init() {
    const langSelect = document.getElementById("lang-select");
    if (langSelect) {
      langSelect.value = this.current;
      langSelect.addEventListener("change", (e) => {
        this.setLanguage(e.target.value);
      });
    }
    this.applyTranslations();
  },

  setLanguage(lang) {
    this.current = lang;
    localStorage.setItem("k_travel_lang", lang);
    this.applyTranslations();
    
    // 派发自定义全局语言改变事件，通知其它模块重绘
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  },

  applyTranslations() {
    const lang = this.current;

    // 1. 翻译带有 data-i18n 属性的标签内容
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      const trans = K_TRAVEL_DATA.ui[key];
      if (trans && trans[lang]) {
        // 如果翻译含有 HTML 标签（如 <br>），使用 innerHTML，否则使用 textContent
        if (trans[lang].includes("<") && trans[lang].includes(">")) {
          el.innerHTML = trans[lang];
        } else {
          el.textContent = trans[lang];
        }
      }
    });

    // 2. 翻译带有 data-i18n-attr 属性的属性值 (例如 placeholder)
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      const parts = el.dataset.i18nAttr.split(":");
      if (parts.length === 2) {
        const attr = parts[0];
        const key = parts[1];
        const trans = K_TRAVEL_DATA.ui[key];
        if (trans && trans[lang]) {
          el.setAttribute(attr, trans[lang]);
        }
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. 初始化多语言系统
  window.K_Lang.init();

  // 2. 初始化单页路由 (SPA Tab切换)
  initSPARouting();

  // 3. 初始化餐厅和住宿的动态筛选与搜索
  initDiningAndLodgingFilters();

  // 4. 初始化汇率换算器
  initExchangeRateConverter();
  
  // 监听语言变化，重新筛选餐厅/住宿
  window.addEventListener("langchange", () => {
    // 触发重新过滤以更新卡片文字
    window.dispatchEvent(new Event("trigger-filter-refresh"));
  });
});

// ================= SPA 单页路由 (Tab 切换) =================
function initSPARouting() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".app-section");

  let initialTab = window.location.hash.substring(1) || "home";
  if (!document.getElementById(initialTab)) {
    initialTab = "home";
  }
  switchTab(initialTab);

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute("href").substring(1);
      switchTab(targetTab);
      window.location.hash = targetTab;
    });
  });

  window.addEventListener("hashchange", () => {
    const targetTab = window.location.hash.substring(1) || "home";
    if (document.getElementById(targetTab)) {
      switchTab(targetTab);
    }
  });

  function switchTab(tabId) {
    navLinks.forEach(link => {
      if (link.getAttribute("href") === `#${tabId}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    sections.forEach(sec => {
      if (sec.id === tabId) {
        sec.style.display = "block";
        setTimeout(() => {
          sec.classList.add("active");
        }, 50);
      } else {
        sec.classList.remove("active");
        sec.style.display = "none";
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const exploreBtn = document.getElementById("hero-explore-btn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      switchTab("map");
      window.location.hash = "map";
    });
  }
}

// ================= 餐厅和住宿搜索过滤逻辑 =================
function initDiningAndLodgingFilters() {
  const restSearchInput = document.getElementById("rest-search");
  const restRegionFilter = document.getElementById("rest-region-filter");
  const restCatFilter = document.getElementById("rest-cat-filter");
  const restPriceFilter = document.getElementById("rest-price-filter");
  const restGrid = document.getElementById("restaurants-grid");

  const hotelSearchInput = document.getElementById("hotel-search");
  const hotelRegionFilter = document.getElementById("hotel-region-filter");
  const hotelTypeFilter = document.getElementById("hotel-type-filter");
  const hotelGrid = document.getElementById("accommodations-grid");

  // 渲染区域下拉项
  function populateRegions() {
    const lang = window.K_Lang.current;
    
    // 保存旧的选择值
    const oldRestRegion = restRegionFilter ? restRegionFilter.value : "all";
    const oldHotelRegion = hotelRegionFilter ? hotelRegionFilter.value : "all";

    const defaultRegionText = K_TRAVEL_DATA.ui.filterAllRegion[lang];
    const regionOptions = K_TRAVEL_DATA.regions
      .map(r => `<option value="${r.id}">${r.name[lang]}</option>`)
      .join("");

    if (restRegionFilter) {
      restRegionFilter.innerHTML = `<option value="all">${defaultRegionText}</option>` + regionOptions;
      restRegionFilter.value = oldRestRegion;
    }
    if (hotelRegionFilter) {
      hotelRegionFilter.innerHTML = `<option value="all">${defaultRegionText}</option>` + regionOptions;
      hotelRegionFilter.value = oldHotelRegion;
    }
  }

  populateRegions();
  
  // 监听语言变化，重构下拉框里的城市名字
  window.addEventListener("langchange", () => {
    populateRegions();
    renderRestaurants();
    renderAccommodations();
  });

  // 绑定过滤器事件
  if (restSearchInput) {
    [restSearchInput, restRegionFilter, restCatFilter, restPriceFilter].forEach(el => {
      el.addEventListener("input", renderRestaurants);
    });
  }

  if (hotelSearchInput) {
    [hotelSearchInput, hotelRegionFilter, hotelTypeFilter].forEach(el => {
      el.addEventListener("input", renderAccommodations);
    });
  }

  // 监听内部自定义刷新信号
  window.addEventListener("trigger-filter-refresh", () => {
    renderRestaurants();
    renderAccommodations();
  });

  renderRestaurants();
  renderAccommodations();

  // --- 餐厅渲染逻辑 ---
  function renderRestaurants() {
    if (!restGrid) return;
    const lang = window.K_Lang.current;

    const query = restSearchInput.value.toLowerCase().trim();
    const region = restRegionFilter.value;
    const cat = restCatFilter.value;
    const price = restPriceFilter.value;

    const filtered = K_TRAVEL_DATA.restaurants.filter(item => {
      const name = item.name[lang] || item.name.zh;
      const specialty = item.specialty[lang] || item.specialty.zh;
      const desc = item.desc[lang] || item.desc.zh;

      const matchQuery = name.toLowerCase().includes(query) || 
                          specialty.toLowerCase().includes(query) || 
                          desc.toLowerCase().includes(query);
      const matchRegion = region === "all" || item.region === region;
      const matchCat = cat === "all" || item.category === cat;
      const matchPrice = price === "all" || item.price === price;

      return matchQuery && matchRegion && matchCat && matchPrice;
    });

    restGrid.innerHTML = "";

    if (filtered.length === 0) {
      restGrid.innerHTML = `<div class="empty-state">${K_TRAVEL_DATA.ui.emptyRests[lang]}</div>`;
      return;
    }

    filtered.forEach((item, index) => {
      const regionData = K_TRAVEL_DATA.regions.find(r => r.id === item.region);
      const card = document.createElement("div");
      card.className = "card restaurant-card animate-fade-in";
      card.style.animationDelay = `${index * 0.05}s`;
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${item.image}" alt="${item.name[lang]}" loading="lazy">
          <span class="region-badge" style="background:${regionData ? regionData.color : 'var(--primary-color)'}">
            ${regionData ? regionData.name[lang] : 'Unknown'}
          </span>
        </div>
        <div class="card-body">
          <div class="card-header-row">
            <h4>${item.name[lang]}</h4>
            <span class="rating-badge">★ ${item.rating.toFixed(1)}</span>
          </div>
          <p class="rest-specialty">⭐ ${K_TRAVEL_DATA.ui.dishSpecialty[lang]}：${item.specialty[lang]}</p>
          <p class="rest-desc">${item.desc[lang]}</p>
          <div class="card-footer-row">
            <span class="price-indicator">${item.price}</span>
            <span class="address-text" title="${item.address[lang]}">📍 ${item.address[lang]}</span>
          </div>
        </div>
      `;
      restGrid.appendChild(card);
    });
  }

  // --- 住宿渲染逻辑 ---
  function renderAccommodations() {
    if (!hotelGrid) return;
    const lang = window.K_Lang.current;

    const query = hotelSearchInput.value.toLowerCase().trim();
    const region = hotelRegionFilter.value;
    const type = hotelTypeFilter.value;

    const filtered = K_TRAVEL_DATA.accommodations.filter(item => {
      const name = item.name[lang] || item.name.zh;
      const desc = item.desc[lang] || item.desc.zh;
      const tags = item.tags[lang] || item.tags.zh;

      const matchQuery = name.toLowerCase().includes(query) || 
                          desc.toLowerCase().includes(query) ||
                          tags.some(tag => tag.toLowerCase().includes(query));
      const matchRegion = region === "all" || item.region === region;
      const matchType = type === "all" || item.type === type;

      return matchQuery && matchRegion && matchType;
    });

    hotelGrid.innerHTML = "";

    if (filtered.length === 0) {
      hotelGrid.innerHTML = `<div class="empty-state">${K_TRAVEL_DATA.ui.emptyHotels[lang]}</div>`;
      return;
    }

    filtered.forEach((item, index) => {
      const regionData = K_TRAVEL_DATA.regions.find(r => r.id === item.region);
      const tags = item.tags[lang] || item.tags.zh;
      const card = document.createElement("div");
      card.className = "card accommodation-card animate-fade-in";
      card.style.animationDelay = `${index * 0.05}s`;
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${item.image}" alt="${item.name[lang]}" loading="lazy">
          <span class="region-badge" style="background:${regionData ? regionData.color : 'var(--primary-color)'}">
            ${regionData ? regionData.name[lang] : 'Unknown'}
          </span>
        </div>
        <div class="card-body">
          <div class="card-header-row">
            <h4>${item.name[lang]}</h4>
            <span class="rating-badge">★ ${item.rating.toFixed(1)}</span>
          </div>
          <p class="hotel-desc">${item.desc[lang]}</p>
          <div class="hotel-tags">
            ${tags.map(t => `<span class="h-tag">${t}</span>`).join("")}
          </div>
          <div class="card-footer-row">
            <span class="price-val">¥${item.price}<small>${K_TRAVEL_DATA.ui.night起[lang]}</small></span>
            <span class="type-badge type-${item.type}">
              ${item.type === 'hanok' ? (lang === 'zh' ? '传统韩屋' : lang === 'en' ? 'Hanok' : '전통 한옥') : 
                item.type === 'luxury' ? (lang === 'zh' ? '轻奢五星' : lang === 'en' ? 'Luxury 5-Star' : '럭셔리 호텔') : 
                (lang === 'zh' ? '青年旅舍' : lang === 'en' ? 'Guesthouse' : '게스트하우스')}
            </span>
          </div>
        </div>
      `;
      hotelGrid.appendChild(card);
    });
  }
}

// ================= 汇率换算器 =================
function initExchangeRateConverter() {
  const rateCNYtoKRW = 186.5; 

  const cnyInput = document.getElementById("exc-cny");
  const krwInput = document.getElementById("exc-krw");

  if (!cnyInput || !krwInput) return;

  cnyInput.value = "100";
  krwInput.value = (100 * rateCNYtoKRW).toFixed(0);

  cnyInput.addEventListener("input", () => {
    const val = parseFloat(cnyInput.value);
    if (!isNaN(val) && val >= 0) {
      krwInput.value = (val * rateCNYtoKRW).toFixed(0);
    } else {
      krwInput.value = "";
    }
  });

  krwInput.addEventListener("input", () => {
    const val = parseFloat(krwInput.value);
    if (!isNaN(val) && val >= 0) {
      cnyInput.value = (val / rateCNYtoKRW).toFixed(2);
    } else {
      cnyInput.value = "";
    }
  });
}
