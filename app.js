(function () {
  "use strict";

  const data = window.COURSE_NOTES_DATA;
  const storageKey = "shike-course-notes-v1";
  const defaultState = {
    completed: [],
    saved: [],
    reviews: {},
    customCourses: [],
    theme: "light",
    streakDates: []
  };

  const viewLabels = {
    dashboard: ["个人学习空间", "学习台"],
    notes: ["知识归档", "全部笔记"],
    review: ["记忆练习", "今日复习"]
  };

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[character]));

  function loadState() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return {
        ...defaultState,
        ...stored,
        completed: Array.isArray(stored.completed) ? stored.completed : [],
        saved: Array.isArray(stored.saved) ? stored.saved : [],
        customCourses: Array.isArray(stored.customCourses) ? stored.customCourses : [],
        reviews: stored.reviews && typeof stored.reviews === "object" ? stored.reviews : {},
        streakDates: Array.isArray(stored.streakDates) ? stored.streakDates : []
      };
    } catch (error) {
      return { ...defaultState };
    }
  }

  let state = loadState();
  let currentView = "dashboard";
  let currentNoteId = null;
  let currentCourseFilter = "all";
  let homeCourseFilter = "all";
  let reviewQueue = [];
  let reviewIndex = 0;
  let selectedSearchIndex = 0;
  let searchMatches = [];
  let toastTimer = null;

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function todayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }

  function recordStudyDay() {
    const today = todayKey();
    if (!state.streakDates.includes(today)) {
      state.streakDates.push(today);
      saveState();
    }
  }

  function getCourses() {
    return [...data.courses, ...state.customCourses];
  }

  function getCourse(courseId) {
    return getCourses().find((course) => course.id === courseId) || {
      id: courseId,
      name: "未分类",
      shortName: "其他",
      color: "#8b8b83",
      pale: "#e8e6df"
    };
  }

  function getNote(noteId) {
    return data.notes.find((note) => note.id === noteId);
  }

  function courseNotes(courseId) {
    return data.notes.filter((note) => note.courseId === courseId);
  }

  function isRead(noteId) {
    return state.completed.includes(noteId);
  }

  function isSaved(noteId) {
    return state.saved.includes(noteId);
  }

  function setDateHeader() {
    const now = new Date();
    const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    $("#today-week").textContent = weekdays[now.getDay()];
    $("#today-date").textContent = `${now.getMonth() + 1} 月 ${String(now.getDate()).padStart(2, "0")} 日`;
  }

  function calculateStreak() {
    if (!state.streakDates.length) return 1;
    const days = new Set(state.streakDates);
    const cursor = new Date();
    let streak = 0;

    while (true) {
      const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
      if (!days.has(key)) break;
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return Math.max(streak, 1);
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = state.theme === "dark" ? "#151b1a" : "#f3f0e8";
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function renderCourseNav() {
    const container = $("#course-nav");
    container.innerHTML = getCourses().map((course) => {
      const count = courseNotes(course.id).length;
      return `
        <button class="course-nav-item${currentCourseFilter === course.id ? " active" : ""}" type="button"
          data-course-filter="${escapeHtml(course.id)}" style="--course-color:${escapeHtml(course.color)}">
          <span class="course-dot"></span>
          <span>${escapeHtml(course.name)}</span>
          <small>${count}</small>
        </button>
      `;
    }).join("");

    $$("[data-course-filter]", container).forEach((button) => {
      button.addEventListener("click", () => {
        currentCourseFilter = button.dataset.courseFilter;
        setView("notes");
        renderCourseNav();
      });
    });
  }

  function renderContinueCard() {
    const inProgress = data.notes
      .filter((note) => !isRead(note.id))
      .sort((a, b) => b.progress - a.progress);
    const note = inProgress[0] || data.notes[0];
    const course = getCourse(note.courseId);

    $("#continue-card").innerHTML = `
      <div class="continue-visual">
        <span>${escapeHtml(course.shortName.toUpperCase())} / ${escapeHtml(note.chapter)}</span>
        <strong>${escapeHtml(note.title.split("：")[0])}</strong>
        <i><b></b><b></b><b></b><b></b></i>
      </div>
      <div class="continue-copy">
        <div class="continue-meta">
          <span>${escapeHtml(note.date)}</span>
          <span>${escapeHtml(note.readTime)}阅读</span>
          <span>${escapeHtml(course.name)}</span>
        </div>
        <h3>${escapeHtml(note.title)}</h3>
        <p>${escapeHtml(note.summary)}</p>
        <div class="continue-progress">
          <div><i style="--progress:${Math.max(note.progress, 8)}%"></i></div>
          <span>已读 ${note.progress}%</span>
        </div>
      </div>
      <button class="circle-arrow" type="button" data-open-note="${escapeHtml(note.id)}" aria-label="继续阅读">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>
      </button>
    `;

    $("#continue-button").onclick = () => openNote(note.id);
  }

  function noteCardTemplate(note) {
    const course = getCourse(note.courseId);
    const read = isRead(note.id);
    const saved = isSaved(note.id);
    return `
      <article class="note-card" tabindex="0" role="button" data-open-note="${escapeHtml(note.id)}"
        style="--accent:${escapeHtml(course.color)};--accent-pale:${escapeHtml(course.pale)}">
        ${read ? `<span class="note-read"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg></span>` : ""}
        <div class="note-card-top">
          <span class="note-course"><i></i>${escapeHtml(course.name)}</span>
          <button class="bookmark-mini${saved ? " saved" : ""}" type="button" data-save-note="${escapeHtml(note.id)}" aria-label="${saved ? "取消收藏" : "收藏笔记"}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3-5 3V4Z"/></svg>
          </button>
        </div>
        <h3>${escapeHtml(note.title)}</h3>
        <p>${escapeHtml(note.summary)}</p>
        <div class="note-card-footer">
          <span>${escapeHtml(note.chapter)} · ${escapeHtml(note.date)}</span>
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>${escapeHtml(note.readTime)}</span>
        </div>
      </article>
    `;
  }

  function renderRecentGrid() {
    const notes = data.notes.filter((note) => {
      if (homeCourseFilter === "all") return true;
      return note.courseId === homeCourseFilter;
    }).slice(0, 3);
    $("#recent-grid").innerHTML = notes.map(noteCardTemplate).join("");
  }

  function renderCourseProgress() {
    const courses = getCourses().filter((course) => courseNotes(course.id).length);
    $("#course-progress-list").innerHTML = courses.map((course) => {
      const notes = courseNotes(course.id);
      const completed = notes.filter((note) => isRead(note.id)).length;
      const progress = notes.length ? Math.round((completed / notes.length) * 100) : 0;
      return `
        <div class="course-progress-item" style="--course-color:${escapeHtml(course.color)}">
          <span>${escapeHtml(course.name)}</span>
          <strong>${progress}%</strong>
          <div><i style="--progress:${progress}%"></i></div>
        </div>
      `;
    }).join("");
  }

  function renderDashboard() {
    const completedCount = state.completed.length;
    const progress = Math.round((completedCount / data.notes.length) * 100);
    const streak = calculateStreak();
    $("#stat-notes").textContent = data.notes.length;
    $("#stat-progress").innerHTML = `${progress}<small>%</small>`;
    $("#streak-days").textContent = streak;
    $("#streak-chip").textContent = streak;
    $("#nav-note-count").textContent = data.notes.length;
    renderContinueCard();
    renderRecentGrid();
    renderCourseProgress();
  }

  function renderCourseTabs() {
    const tabs = [
      { id: "all", name: "全部笔记", count: data.notes.length },
      ...getCourses().map((course) => ({
        id: course.id,
        name: course.shortName,
        count: courseNotes(course.id).length
      })).filter((course) => course.count > 0)
    ];
    $("#course-tabs").innerHTML = tabs.map((tab) => `
      <button class="${currentCourseFilter === tab.id ? "active" : ""}" type="button" data-library-course="${escapeHtml(tab.id)}">
        ${escapeHtml(tab.name)} <span>${tab.count}</span>
      </button>
    `).join("");

    $$("[data-library-course]", $("#course-tabs")).forEach((button) => {
      button.addEventListener("click", () => {
        currentCourseFilter = button.dataset.libraryCourse;
        renderCourseTabs();
        renderCourseNav();
        renderLibrary();
      });
    });
  }

  function renderLibrary() {
    const query = $("#library-search").value.trim().toLowerCase();
    const notes = data.notes.filter((note) => {
      const course = getCourse(note.courseId);
      const matchesCourse = currentCourseFilter === "all" || note.courseId === currentCourseFilter;
      const searchText = [note.title, note.summary, note.chapter, course.name, ...note.tags].join(" ").toLowerCase();
      return matchesCourse && (!query || searchText.includes(query));
    });

    $("#library-total").textContent = data.notes.length;
    $("#library-grid").innerHTML = notes.map(noteCardTemplate).join("");
    $("#library-empty").hidden = notes.length > 0;
    $("#library-grid").hidden = notes.length === 0;
    renderCourseTabs();
  }

  function setView(view) {
    if (!viewLabels[view]) return;
    currentView = view;
    $$(".view").forEach((section) => {
      const active = section.dataset.view === view;
      section.hidden = !active;
      section.classList.toggle("active", active);
    });
    $$(".nav-item[data-view-target]").forEach((button) => {
      button.classList.toggle("active", button.dataset.viewTarget === view);
    });
    $("#page-kicker").textContent = viewLabels[view][0];
    $("#page-title").textContent = viewLabels[view][1];
    if (view === "dashboard") renderDashboard();
    if (view === "notes") renderLibrary();
    if (view === "review") renderReview();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSidebar() {
    $("#sidebar").classList.add("open");
    $("#sidebar-backdrop").classList.add("show");
  }

  function closeSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebar-backdrop").classList.remove("show");
  }

  function sectionMarkup(section, index) {
    return `
      <section id="${escapeHtml(section.id)}">
        <h2><span class="heading-index">0${index + 1}</span>${escapeHtml(section.title)}</h2>
        ${section.html}
      </section>
    `;
  }

  function renderNoteReader(note) {
    const course = getCourse(note.courseId);
    const noteIndex = data.notes.findIndex((item) => item.id === note.id);
    const related = data.notes.filter((item) => item.id !== note.id && item.courseId === note.courseId).slice(0, 2);
    const completed = isRead(note.id);
    const saved = isSaved(note.id);

    $("#reader-article").innerHTML = `
      <div class="article-category"><i></i>${escapeHtml(course.name.toUpperCase())} / ${escapeHtml(note.chapter)}</div>
      <h1 id="reader-title">${escapeHtml(note.title)}</h1>
      <p class="article-lead">${escapeHtml(note.summary)}</p>
      <div class="article-meta">
        <span>${escapeHtml(note.date)}</span>
        <span>${escapeHtml(note.readTime)}阅读</span>
        <span>知序同学整理</span>
        <div class="article-tags">${note.tags.map((tag) => `<span># ${escapeHtml(tag)}</span>`).join("")}</div>
      </div>
      ${note.goals ? `
        <div class="article-goals">
          <span>学习目标 / LEARNING OBJECTIVES</span>
          <ol>${note.goals.map((goal) => `<li>${escapeHtml(goal)}</li>`).join("")}</ol>
        </div>
      ` : ""}
      ${note.sections.map(sectionMarkup).join("")}
      ${note.quiz ? `
        <div class="article-quiz">
          <span>CHECK YOURSELF / 自测一下</span>
          <h3>${escapeHtml(note.quiz.question)}</h3>
          <p class="quiz-answer">先在心里回答，然后再查看参考答案。主动回忆比重复阅读更有效。</p>
          <button type="button" id="show-answer-button">查看参考答案</button>
        </div>
      ` : ""}
      ${related.length ? `
        <div class="article-footer">
          <span>继续探索「${escapeHtml(course.name)}」</span>
          <button type="button" data-open-note="${escapeHtml(related[0].id)}">下一篇：${escapeHtml(related[0].title)} →</button>
        </div>
      ` : ""}
    `;

    $("#reader-toc").innerHTML = note.sections.map((section, index) => `
      <button type="button" data-scroll-section="${escapeHtml(section.id)}">${String(index + 1).padStart(2, "0")} · ${escapeHtml(section.title)}</button>
    `).join("");

    $("#reader-position").textContent = `${noteIndex + 1} / ${data.notes.length}`;
    $("#reader-prev").disabled = noteIndex === 0;
    $("#reader-next").disabled = noteIndex === data.notes.length - 1;
    $("#bookmark-button").classList.toggle("saved", saved);
    $("#bookmark-button span").textContent = saved ? "已收藏" : "收藏";
    $("#complete-note-button").classList.toggle("completed", completed);
    $("#complete-note-label").textContent = completed ? "已完成阅读" : "标记为已读";
    $("#reader-percent").textContent = "0%";
    $("#reader-mini-progress").style.width = "0%";
    $("#reader-progress-bar").style.width = "0%";
    $("#reader-scroll").scrollTop = 0;
    document.body.classList.remove("reading-surface");
    $("#reader-theme-button").classList.remove("reading-mode");

    const showAnswerButton = $("#show-answer-button");
    if (showAnswerButton) {
      showAnswerButton.onclick = function () {
        $(".quiz-answer").textContent = note.quiz.answer;
        this.textContent = "参考答案";
        this.disabled = true;
      };
    }

    $$("[data-scroll-section]", $("#reader-toc")).forEach((button) => {
      button.onclick = () => {
        const section = document.getElementById(button.dataset.scrollSection);
        section?.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });

    $$(".article-code [data-code]", $("#reader-article")).forEach((codeBlock) => {
      const button = $("button", codeBlock);
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(codeBlock.dataset.code);
          button.textContent = "已复制";
          showToast("代码已复制");
          setTimeout(() => { button.textContent = "复制代码"; }, 1600);
        } catch (error) {
          showToast("当前浏览器不允许自动复制");
        }
      };
    });
  }

  function openNote(noteId) {
    const note = getNote(noteId);
    if (!note) return;
    currentNoteId = noteId;
    closeSearch();
    renderNoteReader(note);
    $("#reader-layer").hidden = false;
    document.body.classList.add("no-scroll");
    setTimeout(() => $("#reader-back").focus(), 30);
  }

  function closeReader() {
    $("#reader-layer").hidden = true;
    document.body.classList.remove("no-scroll");
    document.body.classList.remove("reading-surface");
    currentNoteId = null;
    if (currentView === "dashboard") renderDashboard();
    if (currentView === "notes") renderLibrary();
  }

  function toggleComplete(noteId) {
    if (isRead(noteId)) {
      state.completed = state.completed.filter((id) => id !== noteId);
    } else {
      state.completed.push(noteId);
    }
    saveState();
    const note = getNote(noteId);
    if (note) renderNoteReader(note);
    renderDashboard();
    showToast(isRead(noteId) ? "已标记为完成" : "已取消完成标记");
  }

  function toggleSaved(noteId) {
    if (isSaved(noteId)) {
      state.saved = state.saved.filter((id) => id !== noteId);
    } else {
      state.saved.push(noteId);
    }
    saveState();
    if (currentNoteId === noteId) {
      const note = getNote(noteId);
      renderNoteReader(note);
    }
    renderRecentGrid();
    if (currentView === "notes") renderLibrary();
    showToast(isSaved(noteId) ? "已收藏这篇笔记" : "已取消收藏");
  }

  function renderReview() {
    reviewQueue = data.reviewCards.filter((card) => {
      const noteId = card.noteId;
      return state.reviews[noteId] !== "mastered";
    }).slice(0, 4);
    if (!reviewQueue.length) reviewQueue = data.reviewCards.slice(0, 4);
    reviewIndex = 0;
    const mastered = Object.values(state.reviews).filter((value) => value === "mastered").length;
    $("#review-mastered").textContent = mastered;
    $("#review-due").textContent = reviewQueue.length;
    $("#review-count").textContent = reviewQueue.length;
    $("#plan-today").textContent = reviewQueue.length;
    $("#review-total").textContent = reviewQueue.length;
    renderReviewCard();
  }

  function renderReviewCard() {
    const card = reviewQueue[reviewIndex];
    const stage = $("#flashcard-wrap");
    const actions = $("#review-actions");
    const empty = $("#review-empty");

    if (!card) {
      stage.hidden = true;
      actions.hidden = true;
      empty.hidden = false;
      $("#review-current").textContent = reviewQueue.length;
      $("#review-progress").style.width = "100%";
      return;
    }

    stage.hidden = false;
    actions.hidden = false;
    empty.hidden = true;
    const note = getNote(card.noteId);
    $("#flash-course").textContent = note ? getCourse(note.courseId).name : "概念复习";
    $("#flash-question").textContent = card.question;
    $("#flash-answer").textContent = card.answer;
    $("#flash-note").textContent = card.note;
    $("#review-current").textContent = reviewIndex + 1;
    $("#review-total").textContent = reviewQueue.length;
    $("#review-progress").style.width = `${((reviewIndex + 1) / reviewQueue.length) * 100}%`;
    $("#flashcard").classList.remove("flipped");
  }

  function rateReview(rating) {
    const card = reviewQueue[reviewIndex];
    if (!card) return;
    state.reviews[card.noteId] = rating;
    if (rating === "mastered" && !isRead(card.noteId)) {
      state.completed.push(card.noteId);
    }
    saveState();
    if (rating === "mastered") showToast("记忆又牢固了一点");
    if (rating === "hard") showToast("已安排在 3 天后再次复习");
    if (rating === "again") showToast("明天再和它见一次");
    reviewIndex += 1;
    renderReviewCard();
    $("#review-mastered").textContent = Object.values(state.reviews).filter((value) => value === "mastered").length;
    renderDashboard();
  }

  function searchNotes(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return data.notes.filter((note) => {
      const course = getCourse(note.courseId);
      const content = [
        note.title,
        note.summary,
        note.chapter,
        course.name,
        ...note.tags,
        ...(note.goals || [])
      ].join(" ").toLowerCase();
      return content.includes(normalized);
    });
  }

  function renderSearchResults(query) {
    searchMatches = searchNotes(query);
    selectedSearchIndex = 0;
    const results = $("#search-results");
    const hint = $("#search-hint");
    hint.hidden = Boolean(query.trim());

    if (!query.trim()) {
      results.innerHTML = "";
      $("#search-count").textContent = data.notes.length;
      return;
    }

    if (!searchMatches.length) {
      results.innerHTML = `<div class="search-empty">没有找到“${escapeHtml(query)}”，换个关键词试试。</div>`;
      $("#search-count").textContent = "0";
      return;
    }

    results.innerHTML = searchMatches.map((note, index) => {
      const course = getCourse(note.courseId);
      return `
        <button class="search-result${index === 0 ? " selected" : ""}" type="button" data-search-result="${escapeHtml(note.id)}">
          <span class="search-result-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.75h9.5L19 7.25v13H6v-16.5Z"/><path d="M15 3.75v4h4M9 11h6M9 15h6"/></svg></span>
          <span class="search-result-copy">
            <strong>${escapeHtml(note.title)}</strong>
            <span>${escapeHtml(course.name)} · ${escapeHtml(note.chapter)} · ${escapeHtml(note.summary)}</span>
          </span>
          <small>${escapeHtml(note.readTime)}</small>
        </button>
      `;
    }).join("");
    $("#search-count").textContent = searchMatches.length;

    $$("[data-search-result]", results).forEach((button) => {
      button.onclick = () => openNote(button.dataset.searchResult);
    });
  }

  function openSearch() {
    $("#search-layer").hidden = false;
    document.body.classList.add("no-scroll");
    const input = $("#global-search");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 30);
  }

  function closeSearch() {
    $("#search-layer").hidden = true;
    document.body.classList.remove("no-scroll");
  }

  function updateSelectedSearchResult() {
    const buttons = $$(".search-result");
    buttons.forEach((button, index) => button.classList.toggle("selected", index === selectedSearchIndex));
    buttons[selectedSearchIndex]?.scrollIntoView({ block: "nearest" });
  }

  function updateReaderProgress() {
    if (!currentNoteId) return;
    const scroller = $("#reader-scroll");
    const max = scroller.scrollHeight - scroller.clientHeight;
    const progress = max > 0 ? Math.min(100, Math.max(0, (scroller.scrollTop / max) * 100)) : 0;
    const rounded = Math.round(progress);
    $("#reader-progress-bar").style.width = `${progress}%`;
    $("#reader-mini-progress").style.width = `${progress}%`;
    $("#reader-percent").textContent = `${rounded}%`;

    const note = getNote(currentNoteId);
    if (note) {
      const sections = note.sections;
      let activeId = sections[0]?.id;
      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top < 180) activeId = section.id;
      });
      $$("#reader-toc [data-scroll-section]").forEach((button) => {
        button.classList.toggle("active", button.dataset.scrollSection === activeId);
      });
    }
  }

  function openCourseModal() {
    $("#course-modal").hidden = false;
    $("#course-name-input").value = "";
    setTimeout(() => $("#course-name-input").focus(), 30);
  }

  function closeCourseModal() {
    $("#course-modal").hidden = true;
  }

  function addCourse() {
    const name = $("#course-name-input").value.trim();
    const selectedSwatch = $(".course-color-options button.active");
    const colorName = selectedSwatch?.dataset.color || "amber";
    const colorMap = {
      amber: ["#d78438", "#f1e1cb"],
      green: ["#4e8173", "#dbe5de"],
      blue: ["#557b9b", "#dce4ea"],
      rose: ["#a25f5f", "#eadadb"]
    };

    if (!name) {
      showToast("先给课程起一个名字");
      $("#course-name-input").focus();
      return;
    }

    state.customCourses.push({
      id: `custom-${Date.now()}`,
      name,
      shortName: name.slice(0, 4),
      color: colorMap[colorName][0],
      pale: colorMap[colorName][1],
      target: 1
    });
    saveState();
    renderCourseNav();
    renderCourseTabs();
    closeCourseModal();
    showToast(`已添加课程「${name}」`);
  }

  function bindGlobalEvents() {
    $$("[data-view-target]").forEach((button) => {
      button.addEventListener("click", () => setView(button.dataset.viewTarget));
    });

    document.addEventListener("click", (event) => {
      const saveTrigger = event.target.closest("[data-save-note]");
      if (saveTrigger) {
        event.preventDefault();
        event.stopPropagation();
        toggleSaved(saveTrigger.dataset.saveNote);
        return;
      }

      const noteTrigger = event.target.closest("[data-open-note]");
      if (noteTrigger) openNote(noteTrigger.dataset.openNote);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.target.matches(".note-card")) {
        openNote(event.target.dataset.openNote);
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!$("#search-layer").hidden) closeSearch();
        else openSearch();
      }

      if (event.key === "Escape") {
        if (!$("#search-layer").hidden) closeSearch();
        else if (!$("#course-modal").hidden) closeCourseModal();
        else if (!$("#reader-layer").hidden) closeReader();
        else closeSidebar();
      }

      if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        openSearch();
      }
    });

    $("#theme-toggle").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    };

    $("#menu-button").onclick = openSidebar;
    $("#sidebar-close").onclick = closeSidebar;
    $("#sidebar-backdrop").onclick = closeSidebar;
    $("#search-trigger").onclick = openSearch;
    $(".search-backdrop-close").onclick = closeSearch;
    $("#reader-back").onclick = closeReader;
    $("#bookmark-button").onclick = () => toggleSaved(currentNoteId);
    $("#reader-theme-button").onclick = () => {
      document.body.classList.toggle("reading-surface");
      $("#reader-theme-button").classList.toggle("reading-mode");
    };
    $("#complete-note-button").onclick = () => toggleComplete(currentNoteId);
    $("#reader-prev").onclick = () => {
      const index = data.notes.findIndex((note) => note.id === currentNoteId);
      if (index > 0) openNote(data.notes[index - 1].id);
    };
    $("#reader-next").onclick = () => {
      const index = data.notes.findIndex((note) => note.id === currentNoteId);
      if (index < data.notes.length - 1) openNote(data.notes[index + 1].id);
    };
    $("#reader-scroll").addEventListener("scroll", updateReaderProgress, { passive: true });
    $("#flashcard").onclick = () => $("#flashcard").classList.toggle("flipped");
    $$("[data-rating]").forEach((button) => {
      button.onclick = () => rateReview(button.dataset.rating);
    });
    $("#global-search").addEventListener("input", (event) => renderSearchResults(event.target.value));
    $("#global-search").addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        selectedSearchIndex = Math.min(selectedSearchIndex + 1, searchMatches.length - 1);
        updateSelectedSearchResult();
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        selectedSearchIndex = Math.max(selectedSearchIndex - 1, 0);
        updateSelectedSearchResult();
      }
      if (event.key === "Enter" && searchMatches[selectedSearchIndex]) {
        openNote(searchMatches[selectedSearchIndex].id);
      }
    });
    $$("[data-search]").forEach((button) => {
      button.onclick = () => {
        const input = $("#global-search");
        input.value = button.dataset.search;
        renderSearchResults(button.dataset.search);
        input.focus();
      };
    });
    $("#library-search").addEventListener("input", renderLibrary);
    $$("#home-filters button").forEach((button) => {
      button.onclick = () => {
        homeCourseFilter = button.dataset.filter;
        $$("#home-filters button").forEach((item) => item.classList.toggle("active", item === button));
        renderRecentGrid();
      };
    });
    $$(".view-toggle").forEach((button) => {
      button.onclick = () => {
        $$(".view-toggle").forEach((item) => item.classList.toggle("active", item === button));
        $("#library-grid").classList.toggle("list-mode", button.getAttribute("aria-label") === "列表视图");
      };
    });
    $("#add-course-button").onclick = openCourseModal;
    $("#course-modal-close").onclick = closeCourseModal;
    $("#add-course-submit").onclick = addCourse;
    $("#course-name-input").addEventListener("keydown", (event) => {
      if (event.key === "Enter") addCourse();
    });
    $$(".course-color-options button").forEach((button) => {
      button.onclick = () => {
        $$(".course-color-options button").forEach((item) => item.classList.toggle("active", item === button));
      };
    });
    $("#course-modal").addEventListener("click", (event) => {
      if (event.target === $("#course-modal")) closeCourseModal();
    });
  }

  function init() {
    recordStudyDay();
    setDateHeader();
    applyTheme();
    renderCourseNav();
    renderDashboard();
    renderCourseTabs();
    renderLibrary();
    renderReview();
    bindGlobalEvents();

    const params = new URLSearchParams(window.location.search);
    const requestedView = params.get("view");
    const requestedNote = params.get("note");
    if (requestedView && viewLabels[requestedView]) setView(requestedView);
    if (requestedNote && getNote(requestedNote)) openNote(requestedNote);
  }

  init();
})();
