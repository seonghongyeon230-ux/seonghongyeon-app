// 攻略线路与打包清单交互逻辑 (js/guide.js)

document.addEventListener("DOMContentLoaded", () => {
  // 1. 初始化渲染
  initItineraries();
  initPackingList();

  // 2. 监听多语言切换事件
  window.addEventListener("langchange", () => {
    initItineraries();
    initPackingList();
  });
});

// ================= 线路攻略逻辑 =================
function initItineraries() {
  const selectElement = document.getElementById("itinerary-select");
  const dayTabsContainer = document.getElementById("itinerary-day-tabs");
  const timelineContainer = document.getElementById("itinerary-timeline");

  if (!selectElement) return;

  const lang = window.K_Lang ? window.K_Lang.current : "zh";
  const selectedValue = selectElement.value; // 保存选中的值

  // 渲染路线下拉菜单（带翻译）
  selectElement.innerHTML = K_TRAVEL_DATA.itineraries
    .map(it => `<option value="${it.id}">${it.title[lang] || it.title.zh}</option>`)
    .join("");

  // 恢复之前选中的线路，如果失效了就选第一个
  if (selectedValue && K_TRAVEL_DATA.itineraries.some(it => it.id === selectedValue)) {
    selectElement.value = selectedValue;
  }

  // 监听路线改变
  // 先把旧的事件移除，重新绑定，防止重复绑定
  const newSelectElement = selectElement.cloneNode(true);
  selectElement.parentNode.replaceChild(newSelectElement, selectElement);

  newSelectElement.addEventListener("change", () => {
    loadItinerary(newSelectElement.value);
  });

  loadItinerary(newSelectElement.value);

  function loadItinerary(id) {
    const itinerary = K_TRAVEL_DATA.itineraries.find(it => it.id === id);
    if (!itinerary) return;

    const currentActiveDayTab = dayTabsContainer.querySelector(".day-tab.active");
    const lastActiveDay = currentActiveDayTab ? parseInt(currentActiveDayTab.dataset.day, 10) : 1;

    const dayText = lang === "zh" ? "第" : lang === "en" ? "Day" : "제";
    const daySuffix = lang === "zh" ? "天" : lang === "en" ? "" : "일";

    // 渲染天数标签 (Day 1, Day 2, Day 3)
    dayTabsContainer.innerHTML = itinerary.days
      .map((day, idx) => `
        <button class="day-tab ${day.day === lastActiveDay || (idx === 0 && !itinerary.days.some(d => d.day === lastActiveDay)) ? 'active' : ''}" data-day="${day.day}">
          ${dayText} ${day.day} ${daySuffix}
        </button>
      `)
      .join("");

    // 加载对应天数活动
    const targetDay = itinerary.days.find(d => d.day === lastActiveDay) || itinerary.days[0];
    renderDayActivities(targetDay);

    // 绑定点击事件
    const tabs = dayTabsContainer.querySelectorAll(".day-tab");
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const targetDayNum = parseInt(tab.dataset.day, 10);
        const dayData = itinerary.days.find(d => d.day === targetDayNum);
        renderDayActivities(dayData);
      });
    });
  }

  function renderDayActivities(dayData) {
    if (!dayData) return;

    timelineContainer.style.opacity = "0";
    timelineContainer.style.transform = "translateY(10px)";

    setTimeout(() => {
      const dayTitle = dayData.title[lang] || dayData.title.zh;
      timelineContainer.innerHTML = `
        <div class="timeline-day-header">
          <h4>📍 ${dayTitle}</h4>
        </div>
        <div class="timeline-nodes">
          ${dayData.activities.map((act, index) => {
            const place = act.place[lang] || act.place.zh;
            const desc = act.desc[lang] || act.desc.zh;
            return `
              <div class="timeline-node animate-fade-in" style="animation-delay: ${index * 0.08}s">
                <div class="node-time">${act.time}</div>
                <div class="node-bullet"></div>
                <div class="node-content card">
                  <h5>${place}</h5>
                  <p>${desc}</p>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      timelineContainer.style.opacity = "1";
      timelineContainer.style.transform = "translateY(0)";
    }, 150);
  }
}

// ================= 行李打包清单逻辑 =================
function initPackingList() {
  const checklistContainer = document.getElementById("packing-checklist-items");
  const addForm = document.getElementById("add-packing-item-form");
  const inputName = document.getElementById("new-packing-item-name");
  const categorySelect = document.getElementById("new-packing-item-category");

  if (!checklistContainer) return;

  const lang = window.K_Lang ? window.K_Lang.current : "zh";
  const storageKey = "k_travel_packing_list";
  let packingItems = [];

  const savedItems = localStorage.getItem(storageKey);
  if (savedItems) {
    packingItems = JSON.parse(savedItems);
  } else {
    packingItems = K_TRAVEL_DATA.packingItems.map(item => ({ ...item, checked: false }));
    saveToStorage();
  }

  renderPackingList();

  // 添加自定义行李项目
  if (addForm) {
    const newForm = addForm.cloneNode(true);
    addForm.parentNode.replaceChild(newForm, addForm);
    
    newForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputVal = newForm.querySelector("#new-packing-item-name");
      const catVal = newForm.querySelector("#new-packing-item-category");
      const name = inputVal.value.trim();
      const category = catVal.value;
      if (!name) return;

      const newItem = {
        id: "custom_" + Date.now(),
        category: category,
        name: { zh: name, en: name, ko: name }, // 自定义项目三语相同
        required: false,
        checked: false
      };

      packingItems.push(newItem);
      saveToStorage();
      renderPackingList();

      inputVal.value = "";
    });
  }

  // 渲染函数
  function renderPackingList() {
    checklistContainer.innerHTML = "";

    // 按语言配置分类名
    const categories = {
      documents: {
        name: lang === "zh" ? "📁 证件签证" : lang === "en" ? "📁 Passports & Visas" : "📁 서류 및 비자",
        items: []
      },
      finance: {
        name: lang === "zh" ? "💳 钱财卡券" : lang === "en" ? "💳 Finance & Cash" : "💳 현금 및 카드",
        items: []
      },
      electronics: {
        name: lang === "zh" ? "🔌 数码电器" : lang === "en" ? "🔌 Electronics" : "🔌 전자기기",
        items: []
      },
      apps: {
        name: lang === "zh" ? "📱 必备应用" : lang === "en" ? "📱 Apps & Navigation" : "📱 필수 앱",
        items: []
      },
      custom: {
        name: lang === "zh" ? "👜 自定义行李" : lang === "en" ? "👜 Custom Items" : "👜 기타 소지품",
        items: []
      }
    };

    packingItems.forEach(item => {
      const cat = categories[item.category] ? item.category : "custom";
      categories[cat].items.push(item);
    });

    for (const key in categories) {
      const group = categories[key];
      if (group.items.length === 0) continue;

      const groupDiv = document.createElement("div");
      groupDiv.className = "packing-group";
      groupDiv.innerHTML = `
        <h5 class="packing-group-title">${group.name}</h5>
        <ul class="packing-group-list">
          ${group.items.map(item => {
            const name = item.name[lang] || item.name.zh;
            return `
              <li class="packing-item ${item.checked ? 'checked' : ''}" data-id="${item.id}">
                <label class="packing-checkbox-label">
                  <input type="checkbox" ${item.checked ? 'checked' : ''}>
                  <span class="checkbox-custom"></span>
                  <span class="item-name">${name} ${item.required ? `<span class="req-tag">${K_TRAVEL_DATA.ui.reqTag[lang]}</span>` : ''}</span>
                </label>
                <button class="delete-pack-item" aria-label="Delete item">&times;</button>
              </li>
            `;
          }).join("")}
        </ul>
      `;

      // 绑定点击与删除事件
      const items = groupDiv.querySelectorAll(".packing-item");
      items.forEach(itemEl => {
        const itemId = itemEl.dataset.id;
        const checkbox = itemEl.querySelector('input[type="checkbox"]');
        const deleteBtn = itemEl.querySelector(".delete-pack-item");

        checkbox.addEventListener("change", () => {
          const item = packingItems.find(i => i.id === itemId);
          if (item) {
            item.checked = checkbox.checked;
            saveToStorage();
            if (checkbox.checked) {
              itemEl.classList.add("checked");
            } else {
              itemEl.classList.remove("checked");
            }
          }
        });

        deleteBtn.addEventListener("click", () => {
          packingItems = packingItems.filter(i => i.id !== itemId);
          saveToStorage();
          renderPackingList();
        });
      });

      checklistContainer.appendChild(groupDiv);
    }
  }

  function saveToStorage() {
    localStorage.setItem(storageKey, JSON.stringify(packingItems));
  }
}
