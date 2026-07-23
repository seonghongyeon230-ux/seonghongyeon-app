// 韩国地图交互逻辑 (js/map.js)

document.addEventListener("DOMContentLoaded", () => {
  const mapRegions = document.querySelectorAll(".map-region-group");
  const foodGrid = document.getElementById("region-food-grid");
  const infoTitle = document.getElementById("region-info-title");
  const infoEng = document.getElementById("region-info-english");
  const infoDesc = document.getElementById("region-info-desc");

  let currentRegionId = "seoul";

  // 初始化显示首尔数据
  selectRegion(currentRegionId);

  // 绑定地图区域点击事件
  mapRegions.forEach(region => {
    region.addEventListener("click", () => {
      currentRegionId = region.dataset.region;
      selectRegion(currentRegionId);
    });
  });

  // 监听多语言切换事件
  window.addEventListener("langchange", () => {
    selectRegion(currentRegionId);
  });

  // 选择地区并渲染
  function selectRegion(regionId) {
    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    
    // 1. 获取该地区的数据
    const regionData = K_TRAVEL_DATA.regions.find(r => r.id === regionId);
    if (!regionData) return;

    // 2. 更新地图高亮状态
    mapRegions.forEach(r => {
      if (r.dataset.region === regionId) {
        r.classList.add("active");
      } else {
        r.classList.remove("active");
      }
    });

    // 3. 更新文字信息（配合淡入淡出动画）
    const panel = document.getElementById("region-detail-panel");
    if (panel) {
      panel.style.opacity = "0";
      panel.style.transform = "translateY(10px)";
    }

    setTimeout(() => {
      infoTitle.textContent = regionData.name[lang] || regionData.name.zh;
      infoEng.textContent = regionData.englishName;
      infoDesc.textContent = regionData.intro[lang] || regionData.intro.zh;

      // 4. 渲染特色美食列表
      foodGrid.innerHTML = "";
      regionData.foods.forEach((food, index) => {
        const foodCard = document.createElement("div");
        foodCard.className = "food-card animate-fade-in";
        foodCard.style.animationDelay = `${index * 0.1}s`;
        
        const foodName = food.name[lang] || food.name.zh;
        const foodDesc = food.desc[lang] || food.desc.zh;
        
        foodCard.innerHTML = `
          <div class="food-img-wrapper">
            <img src="${food.image}" alt="${foodName}" loading="lazy">
            <div class="food-rating">
              <span class="star">★</span> ${food.rating.toFixed(1)}
            </div>
          </div>
          <div class="food-info">
            <h4 class="food-name">${foodName}</h4>
            <p class="food-desc">${foodDesc}</p>
          </div>
        `;
        foodGrid.appendChild(foodCard);
      });

      // 恢复淡入
      if (panel) {
        panel.style.opacity = "1";
        panel.style.transform = "translateY(0)";
      }
    }, 200);
  }
});
