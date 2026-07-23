// 韩国旅游指南 - 多语言静态数据库 (Multilingual Data Store)

const K_TRAVEL_DATA = {
  // 静态界面文字翻译词典 (UI Static Translations)
  ui: {
    title: {
      zh: "韩国旅游深度指南与旅人社区",
      en: "Korea Travel Guide & Community",
      ko: "한국 여행 가이드 & 커뮤니티"
    },
    navHome: { zh: "首页", en: "Home", ko: "홈" },
    navMap: { zh: "美食地图", en: "Food Map", ko: "맛집 지도" },
    navGuide: { zh: "旅游攻略", en: "Guide", ko: "여행 코스" },
    navWeather: { zh: "天气助手", en: "Weather", ko: "날씨 도우미" },
    navRestaurants: { zh: "推荐饭店", en: "Dining", ko: "추천 맛집" },
    navAccommodations: { zh: "推荐住宿", en: "Lodging", ko: "추천 숙소" },
    navCommunity: { zh: "旅人社区", en: "Community", ko: "여행 커뮤니티" },
    
    // 首页
    heroTitle: {
      zh: "开启您的<br>韩国灵感之旅",
      en: "Embark on Your<br>Inspiring Journey",
      ko: "당신의 특별한<br>한국 여행을 시작하세요"
    },
    heroDesc: {
      zh: "这是一份为您量身定制的韩国深度出行手册。从繁华的首尔都市，到闲适的济州海岛，我们为您搜罗最地道的美食风味、最实用的交通路线、最舒适的特色住宿，以及最具活力的社区分享。",
      en: "A tailored guide for your South Korea trip. From vibrant Seoul to relaxing Jeju Island, we bring you the most authentic local flavors, practical transport routes, cozy accommodations, and inspiring traveler shares.",
      ko: "당신을 위한 맞춤형 한국 여행 가이드입니다. 활기찬 서울 도심부터 여유로운 제주도까지, 가장 로컬다운 맛집, 실용적인 교통 정보, 아늑한 숙소, 그리고 생생한 커뮤니티 후기를 만나보세요."
    },
    btnExplore: { zh: "开始探索地图", en: "Explore Food Map", ko: "맛집 지도 탐색" },
    btnCommunity: { zh: "浏览旅人社区", en: "Browse Community", ko: "커뮤니티 둘러보기" },
    exchangeTitle: { zh: "韩元汇率助手", en: "Currency Converter", ko: "원화 환율 계산기" },
    exchangeDesc: {
      zh: "模拟实时汇率折算 (1 人民币 ≈ 186.5 韩元)",
      en: "Mock exchange rate conversion (1 CNY ≈ 186.5 KRW)",
      ko: "실시간 환율 변환기 (1 위안 ≈ 186.5 원)"
    },
    
    // 美食地图
    mapTitle: { zh: "韩国美食互动地图", en: "Interactive Korea Food Map", ko: "한국 맛집 인터랙티브 지도" },
    mapSubtitle: {
      zh: "点击地图上的高亮区域，探索不同地域独具风味的代表性特色美食与街头味道。",
      en: "Click highlighted regions on the map to explore authentic local foods and street specialties.",
      ko: "지도 위의 하이라이트 지역을 클릭하여 다양한 지역의 대표 맛집과 길거리 음식을 탐색해 보세요."
    },
    panelHeadline: { zh: "代表性特色风味", en: "Regional Specialties", ko: "지역 대표 맛집 요리" },
    ratingText: { zh: "推荐指数", en: "Rating", ko: "추천 지수" },

    // 旅游攻略
    guideTitle: { zh: "精选经典旅游路线", en: "Curated Travel Itineraries", ko: "엄선된 추천 여행 코스" },
    guideSubtitle: {
      zh: "从三天两晚的经典探索到自由度极高的自然之旅，我们为您拆解每日的最优打卡时序。",
      en: "From 3-day urban adventures to relaxing nature escapes, discover the best schedules day by day.",
      ko: "2박 3일의 도심 여행부터 여유로운 자연 힐링 코스까지, 하루 단위의 최적의 일정을 확인하세요."
    },
    packingTitle: { zh: "出行行李清单", en: "Packing Checklist", ko: "여행 준비물 체크리스트" },
    packingBtnAdd: { zh: "添加", en: "Add", ko: "추가" },
    packingPlaceholder: { zh: "想带点别的什么？", en: "Anything else to bring?", ko: "추가할 준비물을 입력하세요" },
    reqTag: { zh: "必带", en: "Required", ko: "필수" },

    // 天气
    weatherTitle: { zh: "韩国主要城市天气与穿衣指南", en: "City Weather & Dressing Guides", ko: "한국 주요 도시 날씨 및 옷차림 가이드" },
    weatherSubtitle: {
      zh: "实时查看主要目的地气温，并利用我们的月度温差曲线来合理准备您的出行穿戴。",
      en: "Check temperatures of top destinations and use monthly trends to pack smart.",
      ko: "주요 여행지의 날씨를 실시간으로 확인하고, 월별 기온 추이를 참고해 알맞게 옷차림을 준비하세요."
    },
    chartTitle: { zh: "12个月均温变化走势", en: "12-Month Average Temperature Trend", ko: "12개월 평균 기온 변화 추이" },
    seoulLegend: { zh: "首尔", en: "Seoul", ko: "서울" },
    busanLegend: { zh: "釜山", en: "Busan", ko: "부산" },
    jejuLegend: { zh: "济州", en: "Jeju", ko: "제주" },
    avgTempLabel: { zh: "平均温度：", en: "Average Temp: ", ko: "평균 기온: " },
    packingAdviceLabel: { zh: "季节必备打包：", en: "Season Packing Essentials: ", ko: "계절별 필수 준비물: " },
    humidityLabel: { zh: "湿度", en: "Humidity", ko: "습도" },
    windLabel: { zh: "风速", en: "Wind", ko: "풍속" },

    // 推荐饭店
    diningTitle: { zh: "人气推荐饭店", en: "Top Recommended Restaurants", ko: "인기 추천 맛집" },
    diningSubtitle: {
      zh: "严选韩国各地口碑爆棚的特色食府，涵盖上等韩牛烤肉、人参鸡汤及市井街头老字号。",
      en: "Carefully selected dining spots around Korea, featuring premium Korean beef, ginseng chicken soup, and traditional street stalls.",
      ko: "한우 갈비, 삼계탕부터 오래된 길거리 전통 노포까지, 엄선된 한국 최고의 음식점을 소개합니다."
    },
    searchRestPlaceholder: { zh: "输入餐厅名、招牌菜进行搜索...", en: "Search by restaurant name, specialty...", ko: "맛집 이름, 대표 메뉴 등으로 검색..." },
    filterAllRegion: { zh: "全部区域", en: "All Regions", ko: "전체 지역" },
    filterAllCat: { zh: "全部品类", en: "All Categories", ko: "전체 메뉴" },
    filterAllPrice: { zh: "全部消费等级", en: "All Price Ranges", ko: "전체 가격대" },
    catBbq: { zh: "🥩 烤肉/韩牛", en: "🥩 Korean BBQ / Beef", ko: "🥩 바베큐 / 한우" },
    catTraditional: { zh: "🍲 传统料理", en: "🍲 Traditional Dining", ko: "🍲 한식 / 전통 요리" },
    catStreet: { zh: " Pancake 街头市井", en: "🥞 Local Street Food", ko: "🥞 길거리 음식" },
    catCafe: { zh: "☕ 网红咖啡厅", en: "☕ Trendy Cafes", ko: "☕ 인스타 감성 카페" },
    priceLow: { zh: "￥ (经济平民)", en: "$ (Budget)", ko: "₩ (가성비)" },
    priceMid: { zh: "￥￥ (中档精致)", en: "$$ (Moderate)", ko: "₩₩ (적당한 가격)" },
    priceHigh: { zh: "￥￥￥ (高端宴请)", en: "$$$ (Splurge)", ko: "₩₩₩ (고급 다이닝)" },
    dishSpecialty: { zh: "招牌", en: "Specialty", ko: "대표 메뉴" },

    // 推荐住宿
    lodgingTitle: { zh: "精选优质住宿", en: "Selected Quality Lodgings", ko: "엄선된 추천 숙소" },
    lodgingSubtitle: {
      zh: "从饱览城市天际线的奢华五星级酒店，到古雅传统的百年韩屋小院，寻找最合您心意的旅途驿站。",
      en: "From luxury five-star hotels with city skylines to centuries-old traditional Hanok guesthouses, find your perfect home away from home.",
      ko: "도시 스카이라인이 내려다보이는 럭셔리 5성급 호텔부터 백 년 역사의 고풍스러운 한옥 게스트하우스까지, 완벽한 휴식을 선사할 숙소를 찾아보세요."
    },
    searchHotelPlaceholder: { zh: "输入酒店名称或特色标签进行搜索...", en: "Search by lodging name or tag...", ko: "숙소명 혹은 특징 태그로 검색..." },
    filterAllHotelType: { zh: "全部住宿类型", en: "All Types", ko: "전체 숙소 유형" },
    typeLuxury: { zh: "🏙️ 轻奢五星", en: "🏙️ Luxury 5-Star", ko: "🏙️ 럭셔리 5성급" },
    typeHanok: { zh: "🏯 传统韩屋", en: "🏯 Traditional Hanok", ko: "🏯 전통 한옥" },
    typeBudget: { zh: "🎒 青年旅舍/民宿", en: "🎒 Hostels / Guesthouses", ko: "🎒 게스트하우스 / 호스텔" },
    night起: { zh: "/晚起", en: "/night", ko: "/1박" },

    // 社区
    commTitle: { zh: "旅人分享社区", en: "Traveler Share Feed", ko: "여행자 공유 피드" },
    commSubtitle: {
      zh: "浏览其他驴友在首尔、釜山和济州岛留下的精美瞬间与实用贴士。你也可以写下你的分享！",
      en: "Browse beautiful moments and tips shared by other travelers in Seoul, Busan, and Jeju. Share yours too!",
      ko: "서울, 부산, 제주를 다녀온 여행자들의 멋진 순간과 꿀팁을 확인하고, 당신의 기록도 남겨보세요!"
    },
    btnPublish: { zh: "✍️ 发布我的笔记", en: "✍️ Post My Note", ko: "✍️ 내 노트 작성하기" },
    tagAll: { zh: "全部", en: "All", ko: "전체" },
    drawerTitle: { zh: "✍️ 发布旅行笔记", en: "✍️ Publish Travel Note", ko: "✍️ 여행 노트 발행" },
    lblTitle: { zh: "标题 (必填)", en: "Title (Required)", ko: "제목 (필수)" },
    lblContent: { zh: "正文内容 (必填)", en: "Content (Required)", ko: "내용 (필수)" },
    lblTags: { zh: "添加标签 (用空格或逗号隔开)", en: "Tags (Separate by space or comma)", ko: "태그 입력 (공백 또는 쉼표 구분)" },
    lblNickname: { zh: "您的昵称", en: "Your Nickname", ko: "닉네임" },
    phTitle: { zh: "给笔记起个吸引人的标题吧...", en: "Write an eye-catching title...", ko: "눈길을 끄는 제목을 입력하세요..." },
    phContent: { zh: "分享一下你在那里的体验、路线、或者消费避坑指南...", en: "Share your experience, itineraries, budget tips, etc...", ko: "현지 여행 코스, 경비 아끼는 꿀팁, 맛집 정보 등을 나누어주세요..." },
    phTags: { zh: "例如：首尔打卡 美食 避坑", en: "e.g., Seoul Food Photography", ko: "예: 서울맛집 한옥 힐링" },
    phNickname: { zh: "留个大名吧 (默认: 匿名小红薯)", en: "Default: Anonymous Traveler", ko: "기본값: 익명의 여행자" },
    btnSubmitNote: { zh: "确认发布", en: "Publish Now", ko: "발행 완료" },
    phComment: { zh: "说点什么吧...", en: "Add a comment...", ko: "댓글을 입력하세요..." },
    btnSendComment: { zh: "发送", en: "Send", ko: "등록" },
    commentTitle: { zh: "评论", en: "Comments", ko: "댓글" },
    cmtAuthorDefault: { zh: "路过的小红薯", en: "Traveler", ko: "지나가는 여행자" },
    emptyNotes: { zh: "暂无相关笔记，快去发布第一篇吧！📝", en: "No notes found. Be the first to post! 📝", ko: "등록된 노트가 없습니다. 첫 기록의 주인공이 되어보세요! 📝" },
    emptyRests: { zh: "没有找到匹配的餐厅。换个词试试吧！🍔", en: "No matching restaurants found. Try again! 🍔", ko: "검색 결과가 없습니다. 다른 단어로 검색해 보세요! 🍔" },
    emptyHotels: { zh: "没有找到匹配的住宿。", en: "No matching lodgings found.", ko: "검색된 숙소가 없습니다." }
  },

  // 区域数据（中英韩三语）
  regions: [
    {
      id: "seoul",
      name: { zh: "首尔", en: "Seoul", ko: "서울" },
      intro: {
        zh: "韩国的首都，一座将古老历史与尖端潮流完美融合的时尚大都市。这里不仅有景福宫的韩服体验，还有明洞、东大门的购物狂欢，以及弘大的潮流街头文化。",
        en: "The capital of South Korea, a stylish metropolis where ancient history blends perfectly with cutting-edge trends. Enjoy Hanbok at Gyeongbokgung, shopping in Myeongdong, and street culture in Hongdae.",
        ko: "고궁의 옛스러움과 최첨단 트렌드가 공존하는 대한민국의 수도. 경복궁에서의 한복 체험부터 명동·동대문의 쇼핑가, 홍대의 젊음이 넘치는 스트리트 문화까지 가득합니다."
      },
      foods: [
        {
          name: { zh: "神仙雪浓汤", en: "Seolleongtang (Ox Bone Soup)", ko: "신선설농탕" },
          desc: {
            zh: "选用牛骨经过长时间熬煮而成，汤色乳白细腻，口感醇厚不腻。搭配香脆的韩式泡菜和萝卜，是首尔最具代表性的温补美食。",
            en: "A rich ox-bone soup simmered over low heat for hours until milky white. Mild, comforting, and served with tangy kimchi and radish cubes.",
            ko: "사골을 오랜 시간 푹 고아내어 뽀얗고 맑은 국물이 일품인 설렁탕. 시원하고 아삭한 김치, 깍두기와 함께 곁들이는 서울 최고의 따뜻한 보양식입니다."
          },
          image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=500&q=80",
          rating: 4.8
        },
        {
          name: { zh: "春川辣炒鸡排", en: "Dakgalbi (Spicy Stir-fried Chicken)", ko: "춘천 닭갈비" },
          desc: {
            zh: "将鲜嫩的鸡肉切块，配以高丽菜、年糕、地瓜等食材，加上韩式秘制辣酱在平底铁锅上大火翻炒，最后撒上一层芝士，拉丝浓郁，香辣过瘾。",
            en: "Stir-fried chicken cubes with cabbage, rice cakes, sweet potatoes, and secret spicy sauce on a hot plate. Adding cheese creates a satisfying pulled texture.",
            ko: "부드러운 닭고기살과 양배추, 떡, 고구마를 매콤한 양념장에 철판에서 볶아내는 요리. 고소한 치즈 토핑을 얹어 한층 더 부드럽고 매콤한 풍미를 즐길 수 있습니다."
          },
          image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=500&q=80",
          rating: 4.7
        },
        {
          name: { zh: "广藏市场炒年糕", en: "Tteokbokki (Spicy Rice Cakes)", ko: "광장시장 떡볶이" },
          desc: {
            zh: "广藏市场随处可见的国民小吃。软糯的年糕条与鱼饼在红亮甜辣的辣酱中翻滚，配上一碗热气腾腾的鱼饼汤，暖胃又暖心。",
            en: "A classic street food. Chewy rice cakes and fish cakes coated in thick sweet-spicy chili sauce, perfect with a hot bowl of fish cake soup.",
            ko: "광장시장의 대표 먹거리. 쌀떡과 어묵이 매콤달콤한 소스에 졸여져 쫄깃함이 살아있으며, 김이 모락모락 나는 뜨끈한 어묵 국물과 최고의 궁합을 자랑합니다."
          },
          image: "https://images.unsplash.com/photo-1583224964978-2257b960c3d3?auto=format&fit=crop&w=500&q=80",
          rating: 4.6
        }
      ]
    },
    {
      id: "busan",
      name: { zh: "釜山", en: "Busan", ko: "부산" },
      intro: {
        zh: "韩国第一大港口城市，以美丽的海滩、新鲜的海鲜和热情的海滨文化闻名。广安里大桥的夜景和甘川文化村的五彩房屋是必游之地。",
        en: "South Korea's largest port city, famous for beautiful beaches, fresh seafood, and lively ocean culture. The night view of Gwangandaegyo and colorful houses of Gamcheon are must-sees.",
        ko: "드넓은 바다와 싱싱한 해산물, 활기찬 항구 매력이 어우러진 해양도시. 밤하늘을 수놓는 광안대교 야경과 아기자기한 감천문화마을이 유명합니다."
      },
      foods: [
        {
          name: { zh: "釜山猪肉汤饭", en: "Dwaeji Gukbap (Pork Rice Soup)", ko: "부산 돼지국밥" },
          desc: {
            zh: "釜山代表性平民美食。用猪骨熬制出浓郁白汤，加入鲜嫩的切片猪肉和韭菜，再把米饭倒入汤中搅拌。根据个人口味加入虾酱调味，鲜美无比。",
            en: "A local specialty. Steaming pork bone broth packed with tender pork slices and chives, seasoned to taste with salted shrimp and chili paste.",
            ko: "부산을 대표하는 든든한 서민 요리. 깊고 진한 돼지 사골 국물에 야들야들한 돼지고기 편육과 정구지(부추)를 넣고, 새우젓으로 간을 해 밥을 말아먹는 최고의 해장국입니다."
          },
          image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80",
          rating: 4.9
        },
        {
          name: { zh: "札嘎其烤盲鳗", en: "Grilled Sea Eel", ko: "자갈치 곰장어구이" },
          desc: {
            zh: "在韩国最大海鲜市场“札嘎其市场”的特色招牌。活盲鳗现杀现烤，配上洋葱和甜辣酱料，鳗鱼肉质Q弹紧致，香气扑鼻，是绝佳的下酒菜。",
            en: "Fresh sea eels grilled with onions and sweet-spicy gochujang sauce at Jagalchi Fish Market. Chewy texture and rich aroma make it a top drink companion.",
            ko: "자갈치시장의 터줏대감 메뉴. 쫄깃하고 담백한 곰장어를 매콤한 양념에 양파와 함께 불판 위에서 구워내어 고소함과 씹는 재미가 탁월한 소주 안주입니다."
          },
          image: "https://images.unsplash.com/photo-1534080391025-a77af6ebc7fa?auto=format&fit=crop&w=500&q=80",
          rating: 4.5
        },
        {
          name: { zh: "坚果糖饼", en: "Ssiat Hotteok (Seed Sweet Pancake)", ko: "씨앗호떡" },
          desc: {
            zh: "南浦东BIFF广场的排队美食。油煎得金黄酥脆的糖饼中间剪开，塞入满满的花生碎、葵花籽、南瓜子和黑糖粉，香甜酥脆，满口留香。",
            en: "Golden pan-fried sweet dough split open and packed with peanuts, sunflower seeds, pumpkin seeds, and brown sugar. Crispy and nutty.",
            ko: "남포동 BIFF 광장의 필수 길거리 코스. 겉은 바삭하고 속은 쫄깃한 호떡 안에 해바라기씨, 호박씨, 땅콩 등 고소한 견본 씨앗과 계피 흑설탕을 가득 채워 씹을 때마다 고소함이 톡톡 터집니다."
          },
          image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80",
          rating: 4.7
        }
      ]
    },
    {
      id: "jeju",
      name: { zh: "济州岛", en: "Jeju Island", ko: "제주도" },
      intro: {
        zh: "火山遗迹造就的自然奇观之岛，拥有“韩国夏威夷”的美誉。岛上覆盖着绿油油的茶园、蔚蓝的海湾和宏伟的汉拿山，空气清新，节奏闲适。",
        en: "A volcanic wonder island known as the 'Hawaii of Korea'. Features lush tea fields, azure bays, and Mount Hallasan with fresh air and a relaxed pace.",
        ko: "세계자연유산에 등재된 아름다운 화산섬으로 '한국의 하와이'라 불립니다. 푸른 녹차밭, 투명한 바다, 장엄한 한라산과 맑은 공기가 느림의 미학을 전합니다."
      },
      foods: [
        {
          name: { zh: "济州黑猪肉烧烤", en: "Jeju Black Pork BBQ", ko: "제주 흑돼지구이" },
          desc: {
            zh: "选用济州岛火山岩地区自然放养的黑猪，肉质紧实，肥而不腻。在炭火铁板上烤至两面金黄，蘸上特制鳀鱼酱（Meljeot）食用。",
            en: "Premium free-range pork from volcanic lands. Thick cuts grilled over charcoal and dipped in a bubbling pot of salted anchovy sauce (Meljeot).",
            ko: "청정 제주 한라산 자락에서 자란 흑돼지로 육질이 쫄깃하고 비계마저 고소합니다. 달궈진 불판 위에 멸치액젓(멜젓)을 끓여 푹 찍어 먹으면 바다와 육지의 조화를 느낄 수 있습니다."
          },
          image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
          rating: 4.9
        },
        {
          name: { zh: "鲍鱼海鲜砂锅", en: "Abalone Seafood Claypot", ko: "전복뚝배기" },
          desc: {
            zh: "石锅中盛满新鲜的济州活鲍鱼、大虾、螃蟹和贝类，配以大酱和韩式辣酱熬煮的汤底。上桌时鲍鱼还在微微蠕动，汤头极其鲜甜饱和。",
            en: "An earthenware pot loaded with live Jeju abalones, prawns, crab, and clams, simmered in a savory soybean and chili broth.",
            ko: "뚝배기 안에 싱싱한 활전복, 대하, 조개, 꽃게를 가득 넣어 구수한 된장 베이스 육수에 끓여낸 탕. 바다 향을 그대로 담은 깊고 얼큰하며 시원한 국물이 예술입니다."
          },
          image: "https://images.unsplash.com/photo-1615087240969-eeff2fa558f2?auto=format&fit=crop&w=500&q=80",
          rating: 4.8
        }
      ]
    },
    {
      id: "jeonju",
      name: { zh: "全州", en: "Jeonju", ko: "전주" },
      intro: {
        zh: "联合国教科文组织评选的“美食创意城市”，也是保留了最大规模传统韩屋村的文化之城。这里代表了最纯正、最具历史底蕴的韩国传统风味。",
        en: "A UNESCO Creative City of Gastronomy and home to the largest Hanok village. It represents the most authentic and traditional flavors of Korea.",
        ko: "유네스코 음식창의도시이자 한국 최대 규모의 전통 한옥마을이 보존된 문화도시. 전통의 숨결이 깃든 맛과 멋의 고장입니다."
      },
      foods: [
        {
          name: { zh: "全州石锅拌饭", en: "Jeonju Bibimbap in Hot Stone Pot", ko: "전주 돌솥비빔밥" },
          desc: {
            zh: "韩国传统拌饭的发源地。石锅内盛放用牛骨汤煮好的米饭，上面码放黄豆芽、生牛肉、各种时令山菜和银杏等30余种食材，色彩绚丽。",
            en: "The birthplace of bibimbap. Rice cooked in beef broth, beautifully arranged with bean sprouts, beef, seasonal greens, and nuts in a sizzling stone bowl.",
            ko: "비빔밥의 본고장. 사골 육수로 지은 고슬고슬한 밥 위에 콩나물, 육회, 은행, 버섯 등 30여 가지의 다채로운 오색 고명을 올려 비벼 먹는 명품 건강식입니다."
          },
          image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=500&q=80",
          rating: 4.9
        }
      ]
    },
    {
      id: "gangneung",
      name: { zh: "江陵", en: "Gangneung", ko: "강릉" },
      intro: {
        zh: "位于韩国东海岸，是一座集浪漫海景、咖啡文化与豆腐美食于一体的度假城市。安木海滩的咖啡街和《鬼怪》拍摄地领津海边是年轻人的最爱。",
        en: "Located on the east coast, a resort town combining ocean views, coffee culture, and fresh tofu. Famous for Anmok Coffee Street and 'Goblin' filming sites.",
        ko: "동해바다의 푸른 낭만과 향긋한 커피 문화, 고소한 초당두부가 어우러진 휴양 도시. 안목 해변 커피거리와 드라마 '도깨비' 촬영지로 유명합니다."
      },
      foods: [
        {
          name: { zh: "草堂嫩豆腐", en: "Chodang Soft Tofu (Dubu)", ko: "초당 순두부" },
          desc: {
            zh: "使用东海纯净海水作为凝固剂制作的豆腐，口感极其细嫩滑口，带有淡淡的海水咸鲜与黄豆醇香。可作为清汤豆腐直接品尝，也可做成香辣嫩豆腐锅。",
            en: "Soft tofu curdled using pure deep seawater from the East Sea. Exceptionally smooth and delicate with a subtle mineral tang and rich soy milk aroma.",
            ko: "깨끗한 동해의 청정 바닷물을 간수로 사용하여 갓 만든 순두부. 황금빛 콩의 진한 풍미와 입안에서 부드럽게 사르르 녹아내리는 담백하고 고소한 맛이 일품입니다."
          },
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
          rating: 4.8
        }
      ]
    }
  ],

  // 推荐餐厅（中英韩三语）
  restaurants: [
    {
      id: "r1",
      name: { zh: "黄金牧场 (明洞总店)", en: "Golden Farm BBQ (Myeongdong)", ko: "황금목장 명동본점" },
      region: "seoul",
      category: "bbq",
      price: "￥￥￥",
      rating: 4.8,
      specialty: { zh: "熟成国产韩牛、极品五花肉", en: "Dry-aged Korean Beef, Premium Pork Belly", ko: "숙성 국산 한우, 명품 삼겹살" },
      address: { zh: "首尔特别市中区忠武路1街25-6 3F", en: "3F, 25-6 Chungmuro 1-ga, Jung-gu, Seoul", ko: "서울특별시 중구 충무로1가 25-6 3층" },
      desc: {
        zh: "明洞超高人气的烤肉店。选用最上等的韩牛与猪肉，在特定温度下熟成，服务员会用测温枪精准控制铁板温度并帮烤，肉汁锁得极其完美。",
        en: "Highly popular Myeongdong BBQ house. Uses top-tier beef aged under strict temperatures. Staff measure grill temp before grilling to lock in juices.",
        ko: "명동의 초인기 고깃집. 최상급 한우와 돼지고기를 일정 온도에서 저온 숙성하여 두껍게 썰어 냅니다. 최적의 온도를 측정해 직원이 직접 구워 주어 풍부한 육즙을 제대로 살려 줍니다."
      },
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "r2",
      name: { zh: "土俗村参鸡汤", en: "Tosokchon Samgyetang", ko: "토속촌 삼계탕" },
      region: "seoul",
      category: "traditional",
      price: "￥￥",
      rating: 4.7,
      specialty: { zh: "土俗村山参培养根参鸡汤", en: "Tosokchon Mountain Ginseng Chicken Soup", ko: "토속촌 산삼 배양근 삼계탕" },
      address: { zh: "首尔特别市钟路区体府洞85-1", en: "85-1 Cheobu-dong, Jongno-gu, Seoul", ko: "서울특별시 종로구 체부동 85-1" },
      desc: {
        zh: "紧邻景福宫，首尔最著名的参鸡汤店。古香古色的传统韩屋建筑内，选用童子鸡，腹中填入糯米、高丽参、板栗、大枣和松子熬煮，汤头浓郁粘稠。",
        en: "Just beside Gyeongbokgung, the most famous chicken soup eatery in Seoul. Serves young chicken stuffed with glutinous rice, ginseng, and nuts inside a cozy Hanok.",
        ko: "경복궁 옆 서촌에 위치한 삼계탕 명가. 아늑한 한옥 건물 안에서 웅추 닭 속에 찹쌀, 4년근 인삼, 밤, 은행 등을 채워 걸쭉하고 진하게 끓여 낸 인삼 향 가득한 보양 한 그릇입니다."
      },
      image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "r4",
      name: { zh: "浦项猪肉汤饭 (西面)", en: "Pohang Pork Rice Soup (Seomyeon)", ko: "포항돼지국밥" },
      region: "busan",
      category: "traditional",
      price: "￥",
      rating: 4.9,
      specialty: { zh: "招牌猪肉汤饭", en: "Signature Pork Rice Soup", ko: "정통 돼지국밥, 수육백반" },
      address: { zh: "釜山广域市釜山镇区釜田洞255-15", en: "255-15 Bujeon-dong, Busanjin-gu, Busan", ko: "부산광역시 부산진구 부전동 255-15" },
      desc: {
        zh: "位于西面汤饭一条街，拥有50年历史的老店。大汤锅在门口不断熬煮，汤清肉嫩，完全没有猪臊味。加点韭菜、大蒜和特制虾酱，极其过瘾。",
        en: "A 50-year-old landmark on Seomyeon Gukbap Alley. Broth is constantly simmered at the storefront. Tender meat and clean soup without odor.",
        ko: "서면 국밥거리에 위치한 50년 전통의 대표 노포. 가마솥에서 24시간 우려낸 국물이 맑고 개운하며, 돼지 잡내 없이 얇게 썬 고기가 듬뿍 들어있습니다. 부추무침과 새우젓을 취향껏 곁들이면 환상적입니다."
      },
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "r6",
      name: { zh: "豚似 (济州总店)", en: "Donsadon Black Pork (Jeju Main)", ko: "돈사돈 제주본점" },
      region: "jeju",
      category: "bbq",
      price: "￥￥￥",
      rating: 4.9,
      specialty: { zh: "厚切黑猪肉", en: "Thick Cut Volcanic Black Pork", ko: "제주 흑돼지 근고기" },
      address: { zh: "济州特别自治道济州市老衡洞3086-3", en: "3086-3 No형-dong, Jeju-si, Jeju", ko: "제주특별자치도 제주시 노형동 3086-3" },
      desc: {
        zh: "GD等众多明星极力推荐的济州黑烤肉天花板。铁盘下使用优质炭火，烤肉大叔会亲自动手帮你把超大块黑猪肉烤得香气四溢。肥肉部分烤到Q弹，必点！",
        en: "Celebrity-favorite Jeju black pork BBQ spot. Grilled over charcoal by expert staff. The thick pork shoulder and belly are unbelievably juicy.",
        ko: "GD를 비롯한 유명 스타들이 단골로 찾는 제주 흑돼지 근고기 대표 전문점. 두툼한 살코기와 비계 비율이 완벽하며 참숯 향이 가득 베여 소금이나 멜젓에 찍어 씹는 순간 터지는 육즙이 타의 추종을 불허합니다."
      },
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "r7",
      name: { zh: "盛美家拌饭 (全州)", en: "Seongmidang Bibimbap (Jeonju)", ko: "성미당 중앙점" },
      region: "jeonju",
      category: "traditional",
      price: "￥￥",
      rating: 4.8,
      specialty: { zh: "生牛肉黄铜石锅拌饭", en: "Raw Beef Brass Pot Bibimbap", ko: "전주 육회비빔밥" },
      address: { zh: "全罗北道全州市完山区中央洞3街78", en: "78 Jungang-dong 3-ga, Wansan-gu, Jeonju", ko: "전라북도 전주시 완산구 중앙동3가 78" },
      desc: {
        zh: "全州三代传承的老字号。拌饭装在沉甸甸的保温黄铜碗中，配菜精致如艺术品，银杏、松子与各种野菜相映成趣，拌饭酱咸甜适中，极其美味。",
        en: "Three generations of bibimbap history. Arranged like artwork in a warm brass bowl with ginkgo, pine nuts, seasoned sprouts, and fresh beef.",
        ko: "대대로 내려오는 전주 전통 비빔밥 전문점. 육수와 고추장으로 미리 비벼낸 밥 위에 고사리, 청포묵, 가평 잣, 육회 등 10여 가지 고명이 놋그릇에 담겨 나와, 마지막 한 입까지 온기와 감칠맛이 유지됩니다."
      },
      image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=500&q=80"
    }
  ],

  // 推荐住宿（中英韩三语）
  accommodations: [
    {
      id: "a1",
      name: { zh: "首尔 乐天世界塔喜格尼尔酒店", en: "Signiel Seoul (Lotte Tower)", ko: "시그니엘 서울" },
      region: "seoul",
      type: "luxury",
      price: 3200,
      rating: 4.9,
      tags: {
        zh: ["高空景观", "超五星奢华", "江景房"],
        en: ["Skyline View", "5-Star Luxury", "Han River View"],
        ko: ["초고층 전망", "프리미엄 럭셔리", "한강뷰 객실"]
      },
      desc: {
        zh: "位于韩国第一高楼乐天世界塔的76至101层。所有客房均可俯瞰首尔全景和汉江的壮丽夜景。提供管家服务、米其林餐厅和顶奢SPA。",
        en: "Occupying levels 76 to 101 of Lotte World Tower, Korea's tallest building. Offers panoramic vistas of Seoul and Han River, featuring personal butler service and Michelin-starred dining.",
        ko: "국내 최고층 빌딩인 롯데월드타워 76층~101층에 위치한 초호화 호텔. 전 객실에서 한강과 도심 야경을 내려다볼 수 있으며, 전용 버틀러 서비스와 스파를 제공합니다."
      },
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "a2",
      name: { zh: "首尔 翠云亭韩屋精品民宿", en: "Choiwunjeong Hanok Boutique", ko: "취운정 한옥 부티크" },
      region: "seoul",
      type: "hanok",
      price: 1800,
      rating: 4.8,
      tags: {
        zh: ["传统韩屋", "北村八景", "庭院茶道"],
        en: ["Traditional Hanok", "Bukchon Eighth View", "Tea Ceremony"],
        ko: ["전통 한옥", "북촌 한옥마을", "정원 다도 체험"]
      },
      desc: {
        zh: "坐落于北村韩屋村核心位置，是一座精美保存的传统贵族韩屋。室内保留了传统的木梁、韩纸糊窗和地暖（Ondol），同时配备了现代化的卫浴设备，提供茶道体验。",
        en: "Nestled in Bukchon Hanok Village. A preserved noble residence with exposed wood structures and warm floor heating (Ondol), mixed with modern bath suites and private tea ceremony.",
        ko: "북촌 한옥마을 중심에 위치한 격조 높은 한옥 스테이. 옛 선비들의 풍류가 담긴 마당과 대청마루, 아늑한 온돌방을 재현하고 현대적인 욕실을 더해 격조 높은 하루를 선사합니다."
      },
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "a3",
      name: { zh: "釜山 柏悦酒店", en: "Park Hyatt Busan", ko: "파크 하얏트 부산" },
      region: "busan",
      type: "luxury",
      price: 2100,
      rating: 4.9,
      tags: {
        zh: ["广安大桥夜景", "落地海景窗", "无边际泳池"],
        en: ["Gwangan Bridge View", "Ocean Window", "Infinity Pool"],
        ko: ["광안대교 전망", "통유리 오션뷰", "실내 정원 수영장"]
      },
      desc: {
        zh: "位于海云台Marine City，紧邻游艇码头。酒店大堂及房间采用全画幅落地玻璃设计，广安里大桥海景近在咫尺。室内设计充满温润的木质感与现代流线型美感。",
        en: "Situated in Marine City, Haeundae. Floor-to-ceiling glass offers unmatched ocean views of Gwangandaegyo and yacht marinas. Cozy wood tones and dynamic architecture.",
        ko: "해운대 마린시티에 위치하여 요트 선착장과 수영만 바다를 조망합니다. 전면 통유리창으로 광안대교 오션뷰가 시원하게 펼쳐지며 자연 친화적 나무 소재 인테리어가 차분함을 더합니다."
      },
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: "a6",
      name: { zh: "全州 梧木台韩屋小院", en: "Omokdae Hanok Guesthouse", ko: "오목대 한옥 게스트하우스" },
      region: "jeonju",
      type: "hanok",
      price: 520,
      rating: 4.8,
      tags: {
        zh: ["韩屋体验", "屋脊景观", "韩式手作早餐"],
        en: ["Hanok Experience", "Roof Tiles view", "Homemade Breakfast"],
        ko: ["정통 온돌방", "기와 지붕 뷰", "수제 한식 조식"]
      },
      desc: {
        zh: "位于全州韩屋村内的百年老宅，主人是一对非常热情的韩国老夫妇。清晨能品尝到纯手工制作的精致韩式早餐。躺在散发着稻草香的棉被上，时间仿佛慢了下来。",
        en: "A 100-year-old house inside Jeonju Hanok Village run by a sweet elderly Korean couple. Wake up to fresh homemade breakfasts and sleep on traditional futons.",
        ko: "전주 한옥마을 내에 위치한 고즈넉한 옛집으로 정겨운 정원이 맞이합니다. 정성 가득한 수제 가정식 조식이 무료 제공되며 아랫목 온돌 바닥에서 할머니 댁에 온 듯한 편안한 잠자리를 누려보세요."
      },
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80"
    }
  ],

  // 旅游路线攻略数据（中英韩三语）
  itineraries: [
    {
      id: "it-seoul",
      title: {
        zh: "首尔 3 日都市潮流与历史交织之旅",
        en: "Seoul 3-Day Urban Exploration",
        ko: "서울 2박 3일 도심 트렌드 & 전통 역사 여행"
      },
      region: "seoul",
      days: [
        {
          day: 1,
          title: { zh: "穿越古今：朝鲜王宫与潮流街区", en: "Palaces & Traditional Districts", ko: "고궁의 숨결과 서촌 골목길" },
          activities: [
            { time: "09:30", place: { zh: "景福宫", en: "Gyeongbokgung Palace", ko: "경복궁" }, desc: { zh: "租赁传统华美韩服，免费进入景福宫，在光化门前拍照，体验朝鲜王室威仪。", en: "Rent a Hanok and enter the palace for free. Pose for photos at Gwanghwamun.", ko: "아름다운 한복을 대여해 입고 경복궁에 무료 입장하여 고궁 곳곳에서 왕실 분위기를 체험합니다." } },
            { time: "12:00", place: { zh: "土俗村参鸡汤", en: "Tosokchon Samgyetang", ko: "토속촌 삼계탕" }, desc: { zh: "步行前往旁边的土俗村，品尝滚烫浓郁的招牌人参鸡汤，补充体力。", en: "Enjoy piping hot ginseng chicken soup near the palace.", ko: "경복궁 옆 대기 줄이 긴 토俗村에서 걸쭉하고 인삼 향 가득한 삼계탕으로 기운을 돋웁니다." } }
          ]
        },
        {
          day: 2,
          title: { zh: "潮流购物与首尔城市地标夜景", en: "Vibrant Myeongdong & N Seoul Tower", ko: "젊음의 쇼핑과 서울 남산 야경" },
          activities: [
            { time: "10:30", place: { zh: "弘益大学街区 (弘大)", en: "Hongdae Street", ko: "홍대 걷고싶은거리" }, desc: { zh: "首尔年轻人的潮流圣地。逛独立设计师买手店，欣赏街头艺人精彩秀。", en: "Hip boutiques, cosmetic stores, and busking bands on the street.", ko: "개성 만점의 보세 옷가게와 길거리 버스킹 공연을 감상하며 젋음의 트렌드를 호흡합니다." } },
            { time: "19:30", place: { zh: "南山N首尔塔", en: "N Seoul Tower", ko: "남산서울타워" }, desc: { zh: "乘缆车登顶，挂上情侣锁。在观景台俯瞰首尔璀璨若繁星的夜景。", en: "Cable car up, attach love locks, and admire the beautiful skyline views.", ko: "케이블카를 타고 남산에 올라 사랑의 자물쇠를 걸고, 전망대에서 서울 도심 야경을 360도로 한눈에 조망합니다." } }
          ]
        }
      ]
    },
    {
      id: "it-jeju",
      title: {
        zh: "济州岛 3 日火山岛自然风光疗愈之旅",
        en: "Jeju 3-Day Volcanic Nature Escape",
        ko: "제주도 3일 힐링 자연 탐방 코스"
      },
      region: "jeju",
      days: [
        {
          day: 1,
          title: { zh: "东线风光：日出火山与海女文化", en: "East Coast: Sunrise Volcano & Sea Women", ko: "동쪽 바다: 성산일출봉과 해녀" },
          activities: [
            { time: "09:30", place: { zh: "咸德海边", en: "Hamdeok Beach", ko: "함덕해수욕장" }, desc: { zh: "济州岛最清澈的“玻璃海”之一，白色沙滩与薄荷绿海水交织，拍照极美。", en: "Clear turquoise waters and white sand paths, a photography favorite.", ko: "에메랄드빛 바다가 아름다운 함덕에서 고운 백사장과 바다 산책로를 걸으며 힐링합니다." } },
            { time: "14:00", place: { zh: "城山日出峰", en: "Seongsan Ilchulbong", ko: "성산일출봉" }, desc: { zh: "攀登被列入世界自然遗产的巨大火山喷火口，眺望广袤的太平洋。", en: "Climb the grand volcanic crater tuff cone for stunning oceanic sweeps.", ko: "유네스코 세계자연유산으로 등재된 성산일출봉에 올라 거대한 분화구와 푸른 바다를 내려다봅니다." } }
          ]
        }
      ]
    }
  ],

  // 行李清单数据
  packingItems: [
    { id: "p1", category: "documents", name: { zh: "护照 (有效期6个月以上)", en: "Passport (Valid 6+ months)", ko: "여권 (만료일 6개월 이상)" }, required: true },
    { id: "p2", category: "documents", name: { zh: "韩国电子许可 (K-ETA) / 签证", en: "K-ETA / Korean Visa", ko: "K-ETA / 한국 비자" }, required: true },
    { id: "p3", category: "documents", name: { zh: "往返机票与酒店预订行程单", en: "Return Flight & Hotel Bookings", ko: "항공권 및 호텔 예약 바우처" }, required: true },
    { id: "p4", category: "electronics", name: { zh: "德标转换插头 (两个圆头)", en: "EU Adapter Type C/F", ko: "돼지코 변환 플러그 (C/F 타입)" }, required: true },
    { id: "p5", category: "electronics", name: { zh: "随身Wi-Fi / 韩国上网SIM卡", en: "Pocket Wi-Fi / Korean SIM card", ko: "포켓 와이파이 / 유심칩" }, required: true },
    { id: "p7", category: "apps", name: { zh: "NAVER Map App (中文/英文导航)", en: "NAVER Map App (Navigation)", ko: "네이버 지도 앱 (한글/영문)" }, required: true },
    { id: "p8", category: "apps", name: { zh: "Papago App (最准的韩语翻译)", en: "Papago Translator App", ko: "파파고 번역기 앱" }, required: true },
    { id: "p10", category: "finance", name: { zh: "Visa/Mastercard 信用卡", en: "Visa / Mastercard Credit Cards", ko: "해외 결제 카드 (비자/마스터)" }, required: true }
  ],

  // 模拟天气与季节数据
  weather: {
    cities: {
      seoul: { name: { zh: "首尔", en: "Seoul", ko: "서울" }, temp: 24, text: { zh: "多云", en: "Cloudy", ko: "흐림" }, icon: "cloudy", humidity: 65, wind: "2 m/s" },
      busan: { name: { zh: "釜山", en: "Busan", ko: "부산" }, temp: 26, text: { zh: "晴", en: "Sunny", ko: "맑음" }, icon: "sunny", humidity: 70, wind: "4 m/s" },
      jeju: { name: { zh: "济州", en: "Jeju", ko: "제주" }, temp: 25, text: { zh: "小雨", en: "Light Rain", ko: "약한 비" }, icon: "rainy", humidity: 85, wind: "5 m/s" }
    },
    seasons: [
      {
        name: { zh: "春季 (3月 - 5月)", en: "Spring (Mar - May)", ko: "봄 (3월 - 5월)" },
        tempRange: "8°C ~ 18°C",
        advice: {
          zh: "气候温和偏干燥。建议穿着：长袖T恤、针织衫、风衣或薄夹克。4月初是全韩樱花盛开的季节，非常美丽，但早晚温差大，需备一件薄外套。",
          en: "Mild and dry. Recommended outfits: Long-sleeve shirts, cardigans, trench coats, or light jackets. Cherry blossoms bloom in early April. Morning/night temp drops, so pack a layer.",
          ko: "포근하고 건조한 날씨. 추천 옷차림: 긴소매 티셔츠, 카디건, 트렌치코트, 자켓. 4월 초 벚꽃이 피어 가장 화려하지만 아침저녁 일교차가 크므로 겉옷이 필수입니다."
        },
        checklist: ["风衣 / Trench Coat", "保湿面霜 / Moisturizer", "相机 / Camera", "抗敏药 / Allergy Meds"]
      },
      {
        name: { zh: "夏季 (6月 - 8月)", en: "Summer (Jun - Aug)", ko: "여름 (6월 - 8월)" },
        tempRange: "22°C ~ 30°C",
        advice: {
          zh: "炎热潮湿，7-8月是梅雨季。建议穿着：短袖、短裤、防晒衣、凉鞋。随身携带雨伞。因为室内空调冷气足，建议随身带薄衫防凉。",
          en: "Hot and humid with monsoon rains in July-August. Outfits: Short sleeves, shorts, sandals, sunblock. Keep an umbrella close. Bring a light cardigan for heavily air-conditioned indoor spots.",
          ko: "덥고 습한 전형적인 여름 날씨로, 7-8월은 장마철입니다. 반소매, 반바지, 샌들, 자외선 차단 장비 필수. 실내 냉방이 세므로 얇은 카디건을 챙기세요."
        },
        checklist: ["雨伞 / Umbrella", "防晒霜 / Sunscreen", "墨镜 / Sunglasses", "便携风扇 / Handy Fan"]
      },
      {
        name: { zh: "秋季 (9月 - 11月)", en: "Autumn (Sep - Nov)", ko: "가을 (9월 - 11월)" },
        tempRange: "10°C ~ 22°C",
        advice: {
          zh: "韩国最金黄、最舒适的季节（枫叶季）。天气晴朗少雨，秋高气爽。建议穿着：卫衣、牛仔外套、皮衣、薄毛衣。叠穿是应对温差的最佳方式。",
          en: "The best, golden season of Korea (Foliage season). Sunny with crisp clean air. Recommended: Sweatshirts, denim jackets, leather coats, thin sweaters. Layering is perfect.",
          ko: "청명한 하늘과 붉은 단풍이 가득한 가장 쾌적한 계절. 맨투맨, 가죽자켓, 가벼운 가디건, 얇은 니트가 적당합니다. 일교차가 매우 심하니 겹쳐 입는 스타일링을 추천합니다."
        },
        checklist: ["外套 / Jacket", "徒步鞋 / Walking Shoes", "润唇膏 / Lip Balm", "防风衣 / Windbreaker"]
      },
      {
        name: { zh: "冬季 (12月 - 2月)", en: "Winter (Dec - Feb)", ko: "겨울 (12월 - 2월)" },
        tempRange: "-6°C ~ 3°C",
        advice: {
          zh: "寒冷干燥，北部经常降雪。建议穿着：保暖内衣（HEATTECH）、厚毛衣、羽绒服/大衣、围巾、手套。韩国室内地暖非常足，室外寒风刺骨，脱穿方便的外套最适合。",
          en: "Freezing and dry, snow is common in the North. Outfits: Thermal layers (HEATTECH), thick knits, heavy down jackets, wool scarves, and gloves. Dress in easy-to-remove outer layers.",
          ko: "춥고 건조하며 함박눈이 내리는 날씨. 히트텍 등 내의, 두꺼운 스웨터, 롱패딩, 털장갑, 목도리 필수. 한국 실내는 온돌 난방이 강해 쉽게 벗을 수 있는 외투가 좋습니다."
        },
        checklist: ["羽绒服 / Down Coat", "暖宝宝 / Heat Packs", "保暖内衣 / Thermals", "围巾 / Scarf"]
      }
    ],
    monthlyChart: {
      labels: {
        zh: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
        en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        ko: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]
      },
      seoul: [-3, -1, 5, 12, 18, 22, 25, 26, 21, 14, 7, -1],
      busan: [3, 5, 9, 14, 18, 21, 24, 26, 22, 17, 11, 5],
      jeju: [6, 7, 10, 14, 18, 21, 25, 27, 23, 19, 13, 8]
    }
  },

  // 小红书社区初始笔记数据
  initialNotes: [
    {
      id: "note1",
      title: {
        zh: "首尔宝藏拍照机位！北村韩屋村的正确打开方式📷",
        en: "Instagrammable Spots in Seoul! Bukchon Hanok Village Guide 📷",
        ko: "서울 인생샷 성지! 북촌 한옥마을 제대로 찍는 법 📷"
      },
      author: "欧阳在首尔",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      cover: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80",
      images: [
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=500&q=80"
      ],
      content: {
        zh: "这次去首尔，最满意的就是北村韩屋村这组照片了！很多姐妹抱怨人太多根本没办法拍照，这里分享几个我的私藏小贴士：\n\n1. **清晨前往**：建议早上8:30前到达！这个时候街道空无一人，晨光洒在灰色的瓦片上，非常静谧。\n2. **韩服挑选**：一定要选浅色系（淡粉、鹅黄或白色底）的韩服，和韩屋深色的木头和灰色砖瓦形成对比，超级上镜！\n3. **低调守序**：这里依然是当地居民的住宅区，大家拍照一定要放低音量，不要打扰居民哦。\n\n📍 导航定位：北村韩屋村\n🚇 交通：地铁3号线安国站(Anguk) 2号出口，步行大约10分钟。",
        en: "Loved these photos from Bukchon Hanok Village in Seoul! To avoid crowds, here are my secret tips:\n\n1. **Arrive Early**: Be there before 8:30 AM! The streets are peaceful and empty, showing off beautiful grey tile glow.\n2. **Choose Bright Hanboks**: Pick light colors (pastel pink, cream, or white) to pop nicely against dark wood walls.\n3. **Stay Quiet**: This is a residential area. Keep your voice down and respect the neighbors.\n\n📍 Loc: Bukchon Hanok Village\n🚇 Subway: Anguk Station (Line 3), Exit 2. Walk 10 mins.",
        ko: "서울 여행 중 북촌 한옥마을에서 찍은 사진이 제일 마음에 들어요! 인파를 피해 예쁜 구도로 찍는 노하우 공유합니다:\n\n1. **이른 아침 방문**: 아침 8시 30분 전 도착 강추! 아침 햇살이 기와에 닿는 조용한 모습을 독차지할 수 있습니다.\n2. **한복 고르기 팁**: 연한 파스텔 톤이나 백색 한복을 고르시면 한옥의 짙은 나무 기둥과 대비되어 인생샷 완성!\n3. **정숙 유지**: 아직 주민들이 사시는 거주지이니 소음을 낮추고 기본 매너를 지켜주세요.\n\n📍 위치: 북촌 한옥마을\n🚇 지하철: 3호선 안국역 2번 출구 도보 10분."
      },
      likes: 1248,
      tags: {
        zh: ["首尔打卡", "韩屋体验", "拍照圣地"],
        en: ["SeoulVibes", "HanokLife", "PhotoSpot"],
        ko: ["서울출사", "한옥스테이", "인생샷성지"]
      },
      comments: [
        { author: "兔兔爱旅行", content: "哇！起得早真的太重要了，我上次中午去全是人头😭", time: "2h ago" },
        { author: "阿瓜瓜", content: "请问韩服是在哪家租的呀？款式好好看！", time: "30m ago" }
      ],
      date: "2026-07-10"
    },
    {
      id: "note2",
      title: {
        zh: "答应我！去济州岛一定要去涯月邑看一场海上日落🌅",
        en: "Trust me! You must see the ocean sunset in Aewol, Jeju Island 🌅",
        ko: "약속해요! 제주도 가시면 애월 바다 노을은 꼭 보기로 해요 🌅"
      },
      author: "一只西瓜鸭",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      cover: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=500&q=80",
      images: [
        "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=500&q=80"
      ],
      content: {
        zh: "去济州岛之前，我以为大海都差不多，直到我在涯月邑遇到了这辈子见过最浪漫的日落。\n\n海边的咖啡街一字排开，有各种玻璃落地窗设计的网红店。我选了一杯抹茶拿铁，坐在靠海的露台上。下午5点开始，天空从蓝色染成粉红、金黄，最后变成浓烈的紫色。海浪拍打着黑色火山岩，那一刻所有的烦恼都被治愈了。\n\n💡 避坑贴士：\n- 建议打车或坐202路公交车下午4点左右到，沿海边散步。\n- 涯月邑回市区的出租车在日落后会非常难打，建议提前在 Kakao T 上叫车。",
        en: "I thought all beaches looked identical until I visited Aewol, Jeju. What a romantic sunset!\n\nCozy seaside cafes line up the coastal road. I ordered a matcha latte and sat on a terrace. From 5:00 PM, the sky melted from blue to peach pink, golden, and finally deep purple. Watching waves hit dark volcanic rocks cured all my stress.\n\n💡 Tips:\n- Ride bus 202 or hail a cab around 4 PM to walk around.\n- Taxis are rare after sunset, so pre-book via Kakao T app.",
        ko: "제주도 바다가 거기서 거기라고 생각하셨다면 애월 해안가 일몰을 보셔야 합니다. 인생 최고의 노을을 만났어요.\n\n카페거리를 따라 세련된 통유리창 카페들이 많아요. 전 야외 테라스에서 말차라떼 한 잔 시키고 노을을 기다렸어요. 오후 5시부터 붉게 물들다가 자줏빛까지 변하는데 너무 감동적이었습니다.\n\n💡 꿀팁:\n- 일몰 전 4시쯤 버스 202번이나 택시로 미리 도착해 산책로 걷기.\n- 노을 지고 나면 택시 잡기 힘드니 미리 카카오T로 부르거나 버스정류장 위치 알아두기."
      },
      likes: 2315,
      tags: {
        zh: ["济州岛旅行", "治愈系风景", "日落打卡"],
        en: ["JejuIsland", "NatureTherapy", "SunsetSpot"],
        ko: ["제주힐링", "애월바다", "노을맛집"]
      },
      comments: [
        { author: "抹茶拿铁控", content: "济州岛的落日真的百看不厌！", time: "1d ago" }
      ],
      date: "2026-07-12"
    }
  ]
};
