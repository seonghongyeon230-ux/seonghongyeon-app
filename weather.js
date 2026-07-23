// 天气与气温走势图交互逻辑 (js/weather.js)

document.addEventListener("DOMContentLoaded", () => {
  let activeSeasonIndex = 0;

  // 1. 初始化渲染
  renderCityWeatherCards();
  drawWeatherChart();
  selectSeason(activeSeasonIndex);

  // 2. 绑定季节Tab切换事件
  const seasonTabs = document.querySelectorAll(".season-tab");
  seasonTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      seasonTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeSeasonIndex = index;
      selectSeason(activeSeasonIndex);
    });
  });

  // 3. 监听全局多语言切换事件
  window.addEventListener("langchange", () => {
    // 更新城市天气卡片
    renderCityWeatherCards();
    // 重新绘制图表（标签会变）
    drawWeatherChart();
    // 刷新当前选中的季节文本
    selectSeason(activeSeasonIndex);
    // 翻译季节Tab标签
    updateSeasonTabsText();
  });

  // 更新季节Tab按钮的字
  function updateSeasonTabsText() {
    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    const springEl = document.getElementById("stab-spring");
    const summerEl = document.getElementById("stab-summer");
    const autumnEl = document.getElementById("stab-autumn");
    const winterEl = document.getElementById("stab-winter");

    if (springEl) springEl.textContent = lang === "zh" ? "🌸 春季" : lang === "en" ? "🌸 Spring" : "🌸 봄";
    if (summerEl) summerEl.textContent = lang === "zh" ? "☀️ 夏季" : lang === "en" ? "☀️ Summer" : "☀️ 여름";
    if (autumnEl) autumnEl.textContent = lang === "zh" ? "🍁 秋季" : lang === "en" ? "🍁 Autumn" : "🍁 가을";
    if (winterEl) winterEl.textContent = lang === "zh" ? "❄️ 冬季" : lang === "en" ? "❄️ Winter" : "❄️ 겨울";
  }

  // 渲染三个城市的实时天气卡片
  function renderCityWeatherCards() {
    const container = document.getElementById("weather-cities-container");
    if (!container) return;
    
    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    const cities = K_TRAVEL_DATA.weather.cities;

    container.innerHTML = "";
    
    const icons = {
      cloudy: `
        <circle cx="32" cy="32" r="12" fill="#FFB300" />
        <path d="M44 38 A10 10 0 0 0 34 28 A12 12 0 0 0 16 38 A8 8 0 0 0 24 50 L44 50 A6 6 0 0 0 44 38 Z" fill="#90A4AE" opacity="0.85" />
      `,
      sunny: `
        <circle cx="32" cy="32" r="16" fill="#FF8F00" />
        <line x1="32" y1="6" x2="32" y2="12" stroke="#FF8F00" stroke-width="4" stroke-linecap="round" />
        <line x1="32" y1="52" x2="32" y2="58" stroke="#FF8F00" stroke-width="4" stroke-linecap="round" />
        <line x1="6" y1="32" x2="12" y2="32" stroke="#FF8F00" stroke-width="4" stroke-linecap="round" />
        <line x1="52" y1="32" x2="58" y2="32" stroke="#FF8F00" stroke-width="4" stroke-linecap="round" />
      `,
      rainy: `
        <path d="M44 38 A10 10 0 0 0 34 28 A12 12 0 0 0 16 38 A8 8 0 0 0 24 50 L44 50 A6 6 0 0 0 44 38 Z" fill="#90A4AE" />
        <line x1="24" y1="54" x2="20" y2="60" stroke="#00B0FF" stroke-width="3" stroke-linecap="round" />
        <line x1="34" y1="54" x2="30" y2="60" stroke="#00B0FF" stroke-width="3" stroke-linecap="round" />
        <line x1="44" y1="54" x2="40" y2="60" stroke="#00B0FF" stroke-width="3" stroke-linecap="round" />
      `
    };

    for (const key in cities) {
      const city = cities[key];
      const card = document.createElement("div");
      card.className = "card city-weather-card animate-fade-in";
      card.dataset.city = key;
      card.innerHTML = `
        <h3 class="weather-city-name">${city.name[lang]}</h3>
        <div class="weather-icon-wrapper">
          <svg class="weather-icon" viewBox="0 0 64 64">
            ${icons[city.icon] || icons.sunny}
          </svg>
        </div>
        <div class="weather-temp">${city.temp}<span>°C</span></div>
        <div class="weather-desc-text">${city.text[lang]}</div>
        <div class="weather-details-row">
          <div class="weather-det-col">${K_TRAVEL_DATA.ui.humidityLabel[lang]} <strong>${city.humidity}%</strong></div>
          <div class="weather-det-col">${K_TRAVEL_DATA.ui.windLabel[lang]} <strong>${city.wind}</strong></div>
        </div>
      `;
      container.appendChild(card);
    }
  }

  // 渲染所选季节细节
  function selectSeason(index) {
    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    const seasonData = K_TRAVEL_DATA.weather.seasons[index];
    if (!seasonData) return;

    const contentDiv = document.getElementById("season-detail-content");
    if (!contentDiv) return;
    
    contentDiv.style.opacity = "0";
    contentDiv.style.transform = "translateY(10px)";

    setTimeout(() => {
      const packListHTML = seasonData.checklist
        .map(item => `<li><span class="chk-icon">✓</span> ${item}</li>`)
        .join("");

      const title = seasonData.name[lang] || seasonData.name.zh;
      const advice = seasonData.advice[lang] || seasonData.advice.zh;

      contentDiv.innerHTML = `
        <div class="season-info-layout">
          <div class="season-info-desc">
            <h4>${K_TRAVEL_DATA.ui.avgTempLabel[lang]}<span class="temp-badge">${seasonData.tempRange}</span></h4>
            <p class="season-advice">${advice}</p>
          </div>
          <div class="season-checklist">
            <h5>${K_TRAVEL_DATA.ui.packingAdviceLabel[lang]}</h5>
            <ul>${packListHTML}</ul>
          </div>
        </div>
      `;
      contentDiv.style.opacity = "1";
      contentDiv.style.transform = "translateY(0)";
    }, 150);
  }

  // 绘制 SVG 折线图函数
  function drawWeatherChart() {
    const svg = document.getElementById("weather-trend-svg");
    if (!svg) return;

    svg.innerHTML = "";

    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    const chartData = K_TRAVEL_DATA.weather.monthlyChart;
    const cities = ["seoul", "busan", "jeju"];
    const cityColors = { seoul: "#0047A0", busan: "#CD2E3A", jeju: "#2E7D32" };
    const cityNames = { 
      seoul: K_TRAVEL_DATA.ui.seoulLegend[lang], 
      busan: K_TRAVEL_DATA.ui.busanLegend[lang], 
      jeju: K_TRAVEL_DATA.ui.jejuLegend[lang] 
    };

    const width = svg.clientWidth || 800;
    const height = svg.clientHeight || 300;
    const padding = { top: 40, right: 30, bottom: 40, left: 50 };

    const minTemp = -10;
    const maxTemp = 35;

    const getX = (index) => padding.left + (index * (width - padding.left - padding.right)) / 11;
    const getY = (temp) => {
      const scale = (temp - minTemp) / (maxTemp - minTemp);
      return height - padding.bottom - scale * (height - padding.top - padding.bottom);
    };

    let gridLinesHTML = "";
    
    // 横向网格线
    for (let temp = -10; temp <= 30; temp += 10) {
      const y = getY(temp);
      gridLinesHTML += `
        <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4 4" />
        <text x="${padding.left - 15}" y="${y + 4}" font-size="12" fill="var(--text-secondary)" text-anchor="end">${temp}°C</text>
      `;
    }

    // 纵向网格线与月份标签（多语言）
    const labels = chartData.labels[lang] || chartData.labels.zh;
    labels.forEach((label, i) => {
      const x = getX(i);
      gridLinesHTML += `
        <line x1="${x}" y1="${padding.top}" x2="${x}" y2="${height - padding.bottom}" stroke="var(--border-color)" stroke-width="1" opacity="0.4" />
        <text x="${x}" y="${height - padding.bottom + 25}" font-size="12" fill="var(--text-secondary)" text-anchor="middle">${label}</text>
      `;
    });
    svg.insertAdjacentHTML("beforeend", gridLinesHTML);

    // 绘制各城市折线
    cities.forEach(cityKey => {
      const temps = chartData[cityKey];
      const color = cityColors[cityKey];

      let pathD = "";
      temps.forEach((temp, i) => {
        const x = getX(i);
        const y = getY(temp);
        pathD += `${i === 0 ? "M" : "L"} ${x} ${y}`;
      });

      const pathHTML = `
        <path d="${pathD}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      `;
      svg.insertAdjacentHTML("beforeend", pathHTML);

      let dotsHTML = "";
      temps.forEach((temp, i) => {
        const x = getX(i);
        const y = getY(temp);
        dotsHTML += `
          <circle cx="${x}" cy="${y}" r="4" fill="#ffffff" stroke="${color}" stroke-width="3" class="chart-dot" />
        `;
      });
      svg.insertAdjacentHTML("beforeend", dotsHTML);
    });

    // 动态十字引导线和 Tooltip
    let tooltip = svg.parentElement.querySelector(".chart-tooltip");
    if (!tooltip) {
      tooltip = document.createElement("div");
      tooltip.className = "chart-tooltip";
      svg.parentElement.appendChild(tooltip);
    }

    const hoverLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    hoverLine.setAttribute("y1", padding.top);
    hoverLine.setAttribute("y2", height - padding.bottom);
    hoverLine.setAttribute("stroke", "var(--primary-color)");
    hoverLine.setAttribute("stroke-width", "1");
    hoverLine.setAttribute("stroke-dasharray", "3 3");
    hoverLine.style.display = "none";
    svg.appendChild(hoverLine);

    const colWidth = (width - padding.left - padding.right) / 11;
    for (let i = 0; i < 12; i++) {
      const triggerX = getX(i);
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", triggerX - colWidth / 2);
      rect.setAttribute("y", padding.top);
      rect.setAttribute("width", colWidth);
      rect.setAttribute("height", height - padding.top - padding.bottom);
      rect.setAttribute("fill", "transparent");
      rect.style.cursor = "crosshair";

      rect.addEventListener("mouseenter", () => {
        hoverLine.setAttribute("x1", triggerX);
        hoverLine.setAttribute("x2", triggerX);
        hoverLine.style.display = "block";

        const seoulTemp = chartData.seoul[i];
        const busanTemp = chartData.busan[i];
        const jejuTemp = chartData.jeju[i];
        const monthLabel = labels[i];

        tooltip.innerHTML = `
          <div class="tooltip-header">${monthLabel} ${lang === 'zh' ? '平均温度' : lang === 'en' ? 'Avg Temp' : '평균 기온'}</div>
          <div class="tooltip-row"><span class="dot" style="background:#0047A0"></span>${cityNames.seoul}: <strong>${seoulTemp}°C</strong></div>
          <div class="tooltip-row"><span class="dot" style="background:#CD2E3A"></span>${cityNames.busan}: <strong>${busanTemp}°C</strong></div>
          <div class="tooltip-row"><span class="dot" style="background:#2E7D32"></span>${cityNames.jeju}: <strong>${jejuTemp}°C</strong></div>
        `;
        tooltip.style.display = "block";
      });

      rect.addEventListener("mousemove", (e) => {
        const containerRect = svg.getBoundingClientRect();
        const left = e.clientX - containerRect.left + 15;
        const top = e.clientY - containerRect.top - 80;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
      });

      rect.addEventListener("mouseleave", () => {
        hoverLine.style.display = "none";
        tooltip.style.display = "none";
      });

      svg.appendChild(rect);
    }
  }

  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      drawWeatherChart();
    }, 200);
  });
});
