// 小红书社区功能交互逻辑 (js/community.js)

document.addEventListener("DOMContentLoaded", () => {
  const notesGrid = document.getElementById("community-notes-grid");
  const noteModal = document.getElementById("note-detail-modal");
  const modalClose = document.getElementById("modal-close-btn");
  const publishForm = document.getElementById("publish-note-form");
  const tagFiltersContainer = document.getElementById("community-tag-filters");

  const MOCK_COVERS = [
    "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=500&q=80"
  ];

  const storageKey = "k_travel_community_notes";
  let communityNotes = [];
  let currentActiveTag = "";

  // 1. 初始化数据
  const savedNotes = localStorage.getItem(storageKey);
  if (savedNotes) {
    communityNotes = JSON.parse(savedNotes);
  } else {
    communityNotes = [...K_TRAVEL_DATA.initialNotes];
    saveToStorage();
  }

  // 2. 渲染初次展示
  renderTagFilters();
  renderNotes();

  // 3. 监听全局多语言切换事件
  window.addEventListener("langchange", () => {
    renderTagFilters();
    renderNotes();
    
    // 如果详情弹窗处于开启状态，同步刷新翻译
    const isModalActive = noteModal.classList.contains("active");
    if (isModalActive && window.activeNoteId) {
      openNoteDetail(window.activeNoteId);
    }
  });

  // 4. 监听发布笔记表单
  if (publishForm) {
    publishForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("note-pub-title").value.trim();
      const content = document.getElementById("note-pub-content").value.trim();
      const tagsString = document.getElementById("note-pub-tags").value.trim();
      const author = document.getElementById("note-pub-author").value.trim() || "Anonymous";

      if (!title || !content) return;

      const tags = tagsString
        .split(/[,，# ]+/)
        .filter(t => t.trim() !== "")
        .map(t => t.replace(/^#/, ""));

      const randomCover = MOCK_COVERS[Math.floor(Math.random() * MOCK_COVERS.length)];

      const finalTags = tags.length > 0 ? tags : ["Travel"];

      // 将用户输入保存为三语相同的对象，以防切换语言时内容消失
      const newNote = {
        id: "note_" + Date.now(),
        title: { zh: title, en: title, ko: title },
        author: author,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        cover: randomCover,
        images: [randomCover],
        content: { zh: content, en: content, ko: content },
        likes: 0,
        tags: { zh: finalTags, en: finalTags, ko: finalTags },
        comments: [],
        date: new Date().toISOString().split("T")[0]
      };

      communityNotes.unshift(newNote);
      saveToStorage();
      renderTagFilters();
      renderNotes();

      publishForm.reset();
      const drawer = document.getElementById("publish-drawer");
      if (drawer) drawer.closest(".publish-drawer-overlay").classList.remove("active");
    });
  }

  // 5. 监听关闭详情弹窗
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      noteModal.classList.remove("active");
      document.body.style.overflow = "";
      window.activeNoteId = null;
    });
  }

  noteModal.addEventListener("click", (e) => {
    if (e.target === noteModal) {
      noteModal.classList.remove("active");
      document.body.style.overflow = "";
      window.activeNoteId = null;
    }
  });

  // ================= 辅助函数 =================

  function saveToStorage() {
    localStorage.setItem(storageKey, JSON.stringify(communityNotes));
  }

  // 渲染标签过滤器
  function renderTagFilters() {
    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    const allTags = new Set();

    communityNotes.forEach(note => {
      const tags = note.tags[lang] || note.tags.zh;
      tags.forEach(t => allTags.add(t));
    });

    const allText = K_TRAVEL_DATA.ui.tagAll[lang];
    let filtersHTML = `<button class="tag-filter-btn ${currentActiveTag === "" ? "active" : ""}" data-tag="">${allText}</button>`;
    
    allTags.forEach(tag => {
      filtersHTML += `<button class="tag-filter-btn ${currentActiveTag === tag ? "active" : ""}" data-tag="${tag}">#${tag}</button>`;
    });

    tagFiltersContainer.innerHTML = filtersHTML;

    tagFiltersContainer.querySelectorAll(".tag-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        tagFiltersContainer.querySelectorAll(".tag-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentActiveTag = btn.dataset.tag;
        renderNotes();
      });
    });
  }

  // 渲染笔记卡片
  function renderNotes() {
    notesGrid.innerHTML = "";
    const lang = window.K_Lang ? window.K_Lang.current : "zh";

    // 过滤
    const filteredNotes = currentActiveTag === "" 
      ? communityNotes 
      : communityNotes.filter(note => {
          const tags = note.tags[lang] || note.tags.zh;
          return tags.includes(currentActiveTag);
        });

    if (filteredNotes.length === 0) {
      notesGrid.innerHTML = `
        <div class="empty-state">
          <p>${K_TRAVEL_DATA.ui.emptyNotes[lang]}</p>
        </div>
      `;
      return;
    }

    filteredNotes.forEach((note, index) => {
      const card = document.createElement("div");
      card.className = "note-card animate-fade-in";
      card.style.animationDelay = `${index * 0.05}s`;

      const title = note.title[lang] || note.title.zh;

      card.innerHTML = `
        <div class="note-cover-wrapper">
          <img src="${note.cover}" alt="${title}" class="note-cover" loading="lazy">
          <div class="like-heart-pop">❤️</div>
        </div>
        <div class="note-card-content">
          <h4 class="note-title">${title}</h4>
          <div class="note-meta">
            <div class="note-author">
              <img src="${note.avatar}" alt="${note.author}" class="author-avatar">
              <span class="author-name">${note.author}</span>
            </div>
            <div class="note-likes" data-id="${note.id}">
              <span class="like-icon">🤍</span>
              <span class="like-count">${note.likes}</span>
            </div>
          </div>
        </div>
      `;

      const coverWrapper = card.querySelector(".note-cover-wrapper");
      let lastTap = 0;
      coverWrapper.addEventListener("touchstart", (e) => {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 300 && tapLength > 0) {
          triggerCardLike(note.id, card);
        }
        lastTap = currentTime;
      });

      coverWrapper.addEventListener("dblclick", () => {
        triggerCardLike(note.id, card);
      });

      card.addEventListener("click", (e) => {
        if (e.target.closest(".note-likes")) return;
        openNoteDetail(note.id);
      });

      const likeBtn = card.querySelector(".note-likes");
      likeBtn.addEventListener("click", () => {
        toggleLike(note.id, likeBtn);
      });

      notesGrid.appendChild(card);
    });
  }

  function triggerCardLike(noteId, cardEl) {
    const heart = cardEl.querySelector(".like-heart-pop");
    heart.classList.add("pop");
    setTimeout(() => heart.classList.remove("pop"), 800);

    const likeBtn = cardEl.querySelector(".note-likes");
    const note = communityNotes.find(n => n.id === noteId);
    if (note) {
      note.likes += 1;
      saveToStorage();
      likeBtn.querySelector(".like-count").textContent = note.likes;
      likeBtn.querySelector(".like-icon").textContent = "❤️";
      likeBtn.querySelector(".like-icon").style.color = "var(--xiaohongshu-red)";
    }
  }

  function toggleLike(noteId, likeBtnEl) {
    const note = communityNotes.find(n => n.id === noteId);
    if (!note) return;

    const likeIcon = likeBtnEl.querySelector(".like-icon");
    const likeCount = likeBtnEl.querySelector(".like-count");

    if (likeIcon.textContent === "🤍") {
      note.likes += 1;
      likeIcon.textContent = "❤️";
      likeIcon.style.color = "var(--xiaohongshu-red)";
    } else {
      note.likes = Math.max(0, note.likes - 1);
      likeIcon.textContent = "🤍";
      likeIcon.style.color = "";
    }
    likeCount.textContent = note.likes;
    saveToStorage();
  }

  // 打开笔记详情弹窗
  function openNoteDetail(noteId) {
    const note = communityNotes.find(n => n.id === noteId);
    if (!note) return;

    window.activeNoteId = noteId;
    document.body.style.overflow = "hidden";

    const lang = window.K_Lang ? window.K_Lang.current : "zh";
    const title = note.title[lang] || note.title.zh;
    const content = note.content[lang] || note.content.zh;
    const tags = note.tags[lang] || note.tags.zh;

    let sliderHTML = "";
    if (note.images && note.images.length > 0) {
      sliderHTML = note.images.map((img, i) => `
        <div class="swiper-slide-item ${i === 0 ? 'active' : ''}">
          <img src="${img}" alt="Note image">
        </div>
      `).join("");
    }

    noteModal.querySelector(".modal-body-wrapper").innerHTML = `
      <div class="modal-left-media">
        <div class="media-slider-container">
          <div class="slider-wrapper">${sliderHTML}</div>
          ${note.images.length > 1 ? `
            <button class="slide-nav-btn prev">&lt;</button>
            <button class="slide-nav-btn next">&gt;</button>
          ` : ""}
        </div>
      </div>
      <div class="modal-right-details">
        <div class="modal-detail-author">
          <img src="${note.avatar}" alt="${note.author}">
          <div class="author-info-text">
            <h5>${note.author}</h5>
            <span class="pub-date">${note.date}</span>
          </div>
        </div>
        <div class="modal-detail-content">
          <h3>${title}</h3>
          <p class="content-desc">${content.replace(/\n/g, "<br>")}</p>
          <div class="modal-detail-tags">
            ${tags.map(t => `<span class="detail-tag">#${t}</span>`).join("")}
          </div>
        </div>
        <div class="modal-comments-section">
          <h4>${K_TRAVEL_DATA.ui.commentTitle[lang]} (${note.comments.length})</h4>
          <div class="comments-list" id="modal-comments-list">
            ${note.comments.map(c => {
              const timeLabel = c.time === "刚刚" ? (lang === "zh" ? "刚刚" : lang === "en" ? "Just now" : "방금 전") : c.time;
              return `
                <div class="comment-item">
                  <span class="cmt-author">${c.author}：</span>
                  <span class="cmt-content">${c.content}</span>
                  <span class="cmt-time">${timeLabel}</span>
                </div>
              `;
            }).join("")}
          </div>
          <form class="cmt-input-box" id="cmt-post-form">
            <input type="text" id="cmt-input-text" placeholder="${K_TRAVEL_DATA.ui.phComment[lang]}" required>
            <button type="submit">${K_TRAVEL_DATA.ui.btnSendComment[lang]}</button>
          </form>
        </div>
      </div>
    `;

    noteModal.classList.add("active");

    const sliderContainer = noteModal.querySelector(".media-slider-container");
    if (note.images.length > 1) {
      const slides = sliderContainer.querySelectorAll(".swiper-slide-item");
      const prevBtn = sliderContainer.querySelector(".prev");
      const nextBtn = sliderContainer.querySelector(".next");
      let activeIdx = 0;

      prevBtn.addEventListener("click", () => {
        slides[activeIdx].classList.remove("active");
        activeIdx = (activeIdx - 1 + slides.length) % slides.length;
        slides[activeIdx].classList.add("active");
      });

      nextBtn.addEventListener("click", () => {
        slides[activeIdx].classList.remove("active");
        activeIdx = (activeIdx + 1) % slides.length;
        slides[activeIdx].classList.add("active");
      });
    }

    const cmtForm = document.getElementById("cmt-post-form");
    const cmtInput = document.getElementById("cmt-input-text");
    const commentsList = document.getElementById("modal-comments-list");

    cmtForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const commentVal = cmtInput.value.trim();
      if (!commentVal) return;

      const newCmt = {
        author: K_TRAVEL_DATA.ui.cmtAuthorDefault[lang],
        content: commentVal,
        time: "刚刚"
      };

      note.comments.push(newCmt);
      saveToStorage();

      const cmtDiv = document.createElement("div");
      cmtDiv.className = "comment-item animate-fade-in";
      const justNowText = lang === "zh" ? "刚刚" : lang === "en" ? "Just now" : "방금 전";
      cmtDiv.innerHTML = `
        <span class="cmt-author">${newCmt.author}：</span>
        <span class="cmt-content">${newCmt.content}</span>
        <span class="cmt-time">${justNowText}</span>
      `;
      commentsList.appendChild(cmtDiv);
      commentsList.scrollTop = commentsList.scrollHeight;

      cmtInput.value = "";

      const titleEl = noteModal.querySelector(".modal-comments-section h4");
      titleEl.textContent = `${K_TRAVEL_DATA.ui.commentTitle[lang]} (${note.comments.length})`;

      renderNotes();
    });
  }
});
