(() => {
  "use strict";

  const STORAGE_KEY = "zzhuang-english-workbench-v1";
  const TASK_DURATION = 5 * 60;
  const TASKS = [
    {
      id: "sound",
      title: "听音与拼写",
      instruction: "从今日作文里选 3～5 个高频词，听发音、拼写、朗读；长期复习仍然交给墨墨。",
    },
    {
      id: "recall",
      title: "主动回忆",
      instruction: "打开墨墨，只处理今天“有印象但想不起来”的词。不要清空所有积压。",
    },
    {
      id: "essay",
      title: "作文或翻译",
      instruction: "今天的四级作文和四级翻译已经准备好，任选一项完成即可。",
    },
  ];

  const ORIGINAL_ESSAYS = [
    {
      id: "college-time",
      title: "Making Good Use of College Time",
      zhTitle: "善用大学时间",
      sentences: [
        "College offers students much more freedom than high school, but this freedom also requires good time management.",
        "Without a clear plan, it is easy to spend too much time on short videos or games.",
        "First, students should set one or two realistic goals for each week.",
        "For example, they can decide how many pages to read and how many hours to study English.",
        "Second, it is wise to put difficult tasks first because people usually have more energy in the morning.",
        "Finally, students should leave some time for exercise, hobbies, and friends.",
        "A balanced schedule does not mean every minute must be filled.",
        "Its purpose is to help students use their time in a meaningful way.",
        "When small tasks are finished on time, people feel more confident and less worried.",
        "In short, good time management turns college freedom into a real chance to grow.",
      ],
    },
    {
      id: "online-learning",
      title: "Online Learning: Opportunities and Challenges",
      zhTitle: "线上学习：机会与挑战",
      sentences: [
        "Online learning has become an important part of college education.",
        "It allows students to study at any time and in any place as long as they have the internet.",
        "They can also watch difficult lessons again and choose materials that fit their own needs.",
        "However, online learning is not always easy.",
        "Some students find it hard to stay focused when they study alone at home.",
        "Others may spend too much time taking notes and too little time thinking.",
        "To make online learning effective, students should create a quiet study space and set a clear goal for each lesson.",
        "It is also useful to take short notes and explain the main idea in their own words.",
        "In addition, they can discuss difficult questions with classmates.",
        "Online learning is a useful tool, but its value depends on how students use it.",
      ],
    },
    {
      id: "environment",
      title: "Why We Should Protect the Environment",
      zhTitle: "为什么要保护环境",
      sentences: [
        "Protecting the environment is everyone's responsibility, including college students.",
        "Although our daily actions may seem small, they can make a real difference when millions of people take part.",
        "First, we should save energy by turning off lights and computers when they are not in use.",
        "Second, we can reduce waste by carrying reusable bags and bottles.",
        "We should also think carefully before buying things we do not really need.",
        "On campus, students can join activities such as tree planting, recycling, and clothing donation.",
        "These activities not only improve the environment but also help us understand the value of teamwork.",
        "More importantly, we can encourage our friends and families to develop green habits.",
        "Environmental protection does not require everyone to do something perfect.",
        "It asks each of us to begin with something practical.",
        "If everyone takes small action today, we will have a cleaner and better future.",
      ],
    },
    {
      id: "healthy-habits",
      title: "The Importance of Healthy Living Habits",
      zhTitle: "健康生活习惯的重要性",
      sentences: [
        "Good health is the foundation of a happy and successful college life.",
        "However, many students stay up late, eat fast food, and spend hours sitting in front of screens.",
        "These habits may not cause problems immediately, but they can make people tired and weak.",
        "To live a healthier life, students should begin with three simple habits.",
        "First, they should try to sleep and get up at regular times.",
        "Second, they should eat more vegetables and drink enough water.",
        "Third, they should exercise for at least thirty minutes several times a week.",
        "Walking, running, or playing ball games with friends are all good choices.",
        "Healthy living does not mean giving up every pleasure.",
        "Instead, it means making choices that help us feel better over time.",
        "With regular sleep, balanced food, and exercise, students can have more energy to study and enjoy life.",
      ],
    },
    {
      id: "part-time-jobs",
      title: "Should College Students Take Part-time Jobs?",
      zhTitle: "大学生应该做兼职吗",
      sentences: [
        "Many college students work part-time after class, and this trend has both advantages and disadvantages.",
        "On the positive side, a part-time job gives students a chance to earn money and understand the value of hard work.",
        "They can also learn how to communicate with customers and work with other people.",
        "These experiences may help them prepare for future jobs.",
        "On the other hand, working too much may take time away from study and rest.",
        "Some students become so tired that they cannot concentrate in class.",
        "Therefore, the key question is not whether students should work, but how much work they can reasonably manage.",
        "A part-time job should support college life instead of taking control of it.",
        "Before accepting a job, students should consider their study plan, health, and personal interests.",
        "With careful planning, part-time work can be a valuable part of college education.",
      ],
    },
    {
      id: "ai-learning",
      title: "How Artificial Intelligence Can Help Students Learn",
      zhTitle: "人工智能如何帮助学生学习",
      sentences: [
        "Artificial intelligence is changing the way college students learn.",
        "With the help of AI tools, students can get quick explanations, practice foreign languages, and find useful information for their projects.",
        "These tools can save time and make difficult subjects easier to understand.",
        "However, students should not treat AI as a machine that always gives correct answers.",
        "Sometimes an answer may be incomplete or even wrong, so it is important to check important information in reliable books and websites.",
        "In addition, students should try to finish a task by themselves before asking AI for help.",
        "Otherwise, they may become dependent on it and fail to develop their own thinking skills.",
        "A good way to use AI is to ask for questions, examples, and feedback instead of finished answers.",
        "When technology supports real learning, artificial intelligence can become a helpful partner for students.",
      ],
    },
    {
      id: "face-to-face",
      title: "The Value of Face-to-Face Communication",
      zhTitle: "面对面交流的价值",
      sentences: [
        "Although smartphones make it easy to keep in touch, face-to-face communication is still valuable in college life.",
        "When people talk in person, they can see facial expressions, body language, and small changes in a speaker's voice.",
        "These details help us understand feelings more accurately and reduce confusion.",
        "Face-to-face meetings also encourage people to listen carefully and respond at the right moment.",
        "In a classroom discussion or group project, this kind of communication is especially important because it develops trust and teamwork.",
        "Of course, online messages have their own advantages.",
        "They are fast, convenient, and useful when people are far apart.",
        "The problem appears when students rely on screens so much that they feel nervous about speaking to others.",
        "Therefore, we should balance digital tools with real conversations.",
        "Turning off the phone during meals, joining club activities, and studying with classmates can help us build stronger relationships.",
        "Good communication begins when we pay real attention to people around us.",
      ],
    },
    {
      id: "volunteering",
      title: "Volunteering Makes a Better Campus",
      zhTitle: "志愿服务让校园更美好",
      sentences: [
        "Volunteering is one of the most meaningful activities for college students.",
        "It allows us to help people in need and understand problems in the real world.",
        "For example, students can teach children in difficult situations, clean public parks, or visit elderly people.",
        "These experiences are often more powerful than lessons learned only from a textbook.",
        "Volunteering also helps students develop important abilities.",
        "They learn how to organize work, cooperate with team members, and communicate with different people.",
        "In addition, serving others can increase confidence and a sense of responsibility.",
        "Some students may worry that volunteering will take too much time away from study.",
        "However, even two hours a month can make a difference if the work is organized well.",
        "The value of volunteering lies not only in the help we give, but also in the person we become through the process.",
        "By taking part in small service activities, students can make the campus and society better while improving themselves.",
      ],
    },
  ];

  const ESSAYS = [
    ...ORIGINAL_ESSAYS.map((essay) => ({
      ...essay,
      translation: window.ENGLISH_CONTENT.essayTranslations[essay.id] || [],
    })),
    ...window.ENGLISH_CONTENT.extraEssays,
  ].map((essay) => ({
    ...essay,
    languagePoints: window.ENGLISH_LANGUAGE.essayPoints[essay.id] || [],
    prompt: window.ENGLISH_PROMPTS[essay.id] || null,
  }));
  const TRANSLATIONS = window.ENGLISH_CONTENT.translations.map((item) => ({
    ...item,
    languagePoints: window.ENGLISH_LANGUAGE.translationPoints[item.id] || [],
  }));
  const CYCLE_LENGTH = 14;
  const CYCLE_ANCHOR = Date.UTC(2026, 11, 15);

  const DAY_LABELS = ["一", "二", "三", "四", "五", "六", "日"];
  const elements = {};
  let state;
  let timerInterval = null;
  let toastTimer = null;
  let pipWindow = null;
  let pipSyncInterval = null;
  let expressionTrack = "composition";
  let essayMode = "read";
  let currentDictationIndex = 0;
  let essaySpeechRun = 0;
  let inputSpeechRun = 0;
  let wordLookupMode = "word";
  let selectedLookupWord = null;
  let inputTranscriptOpen = false;
  let inputTranslationOpen = false;
  let inputGlossaryOpen = false;

  function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function dateFromKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function addDays(date, count) {
    const copy = new Date(date);
    copy.setDate(copy.getDate() + count);
    return copy;
  }

  function startOfWeek(date = new Date()) {
    const copy = new Date(date);
    const day = copy.getDay();
    const distanceFromMonday = day === 0 ? 6 : day - 1;
    copy.setDate(copy.getDate() - distanceFromMonday);
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function defaultState() {
    const initialIndex = getCyclePosition().index;
    return {
      version: 2,
      days: {},
      words: [],
      errors: [],
      essayProgress: {},
      translationProgress: {},
      inputProgress: {},
      languageDrafts: {},
      tracks: {
        composition: {
          index: initialIndex,
          cycle: 0,
          pendingAdvance: false,
          completedDate: null,
        },
        translation: {
          index: initialIndex,
          cycle: 0,
          pendingAdvance: false,
          completedDate: null,
        },
      },
      selectedExpressionTrack: "composition",
      activeTask: "sound",
      timer: {
        taskId: "sound",
        remaining: TASK_DURATION,
        running: false,
        endAt: null,
      },
      notes: "",
    };
  }

  function loadState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!stored || typeof stored !== "object") return defaultState();
      const next = { ...defaultState(), ...stored };
      next.version = 2;
      next.days = next.days || {};
      next.words = Array.isArray(next.words) ? next.words : [];
      next.errors = Array.isArray(next.errors) ? next.errors : [];
      next.essayProgress =
        next.essayProgress && typeof next.essayProgress === "object"
          ? next.essayProgress
          : {};
      next.translationProgress =
        next.translationProgress && typeof next.translationProgress === "object"
          ? next.translationProgress
          : {};
      next.inputProgress =
        next.inputProgress && typeof next.inputProgress === "object"
          ? next.inputProgress
          : {};
      next.languageDrafts =
        next.languageDrafts && typeof next.languageDrafts === "object"
          ? next.languageDrafts
          : {};
      next.tracks = next.tracks || {};
      ["composition", "translation"].forEach((trackName) => {
        next.tracks[trackName] = {
          ...defaultState().tracks[trackName],
          ...(next.tracks[trackName] || {}),
        };
        if (!Number.isInteger(next.tracks[trackName].index)) {
          next.tracks[trackName].index = getCyclePosition().index;
        }
      });
      next.selectedExpressionTrack =
        next.selectedExpressionTrack === "translation"
          ? "translation"
          : "composition";
      Object.values(next.days).forEach((day) => {
        if (!Array.isArray(day.tasks)) day.tasks = [];
        if (day.tasks.includes("speak") && !day.tasks.includes("essay")) {
          day.tasks = day.tasks.map((taskId) =>
            taskId === "speak" ? "essay" : taskId,
          );
        }
      });
      next.timer = { ...defaultState().timer, ...(next.timer || {}) };
      return next;
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("浏览器没有保存成功，请导出记录留底。");
    }
  }

  function getDay(dateKey = localDateKey()) {
    if (!state.days[dateKey]) {
      state.days[dateKey] = { tasks: [] };
    }
    return state.days[dateKey];
  }

  function isTaskDone(taskId, dateKey = localDateKey()) {
    return getDay(dateKey).tasks.includes(taskId);
  }

  function getFirstIncompleteTask() {
    return TASKS.find((task) => !isTaskDone(task.id)) || TASKS[TASKS.length - 1];
  }

  function getActiveTask() {
    return TASKS.find((task) => task.id === state.activeTask) || getFirstIncompleteTask();
  }

  function isTodayComplete() {
    return TASKS.every((task) => isTaskDone(task.id));
  }

  function getTodayCompletedCount() {
    return TASKS.filter((task) => isTaskDone(task.id)).length;
  }

  function formatSeconds(seconds) {
    const safeSeconds = Math.max(0, Number(seconds) || 0);
    const minutes = Math.floor(safeSeconds / 60);
    const rest = safeSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, 2600);
  }

  function cacheElements() {
    const ids = [
      "todayLabel",
      "pageTitle",
      "phasePill",
      "focusButton",
      "currentTaskTitle",
      "currentTaskInstruction",
      "currentTaskIndex",
      "dashboardTimer",
      "startPauseButton",
      "completeButton",
      "essayShortcutButton",
      "weekCompleteCount",
      "weekDays",
      "weekProgressBar",
      "weekMessage",
      "miniButton",
      "todayCompletionLabel",
      "todayFlow",
      "focusBoard",
      "closeFocusButton",
      "focusTaskTitle",
      "focusTaskInstruction",
      "focusTimer",
      "focusProgressBar",
      "focusStartButton",
      "focusDoneButton",
      "focusTaskInstruction",
      "exportButton",
      "copyWordbookButton",
      "wordbookCount",
      "openWordLookupButton",
      "wordForm",
      "wordInput",
      "meaningInput",
      "exampleInput",
      "wordTotalLabel",
      "wordList",
      "errorForm",
      "originalInput",
      "correctedInput",
      "errorTypeInput",
      "errorSummary",
      "errorList",
      "expressionCycleLabel",
      "expressionCount",
      "expressionCountLabel",
      "compositionTrackButton",
      "translationTrackButton",
      "compositionTrack",
      "translationTrack",
      "writingPromptTitle",
      "writingPromptDirections",
      "essayTitle",
      "essayZhTitle",
      "essaySpeedSelect",
      "essayPlayAllButton",
      "essayStopButton",
      "sentenceSelectModeButton",
      "wordSelectModeButton",
      "essayReadModeButton",
      "essayDictationModeButton",
      "essayReadPanel",
      "essayDictationPanel",
      "essayText",
      "essayReadHint",
      "readHintStarButton",
      "readHintStarIcon",
      "readHintStarLabel",
      "wordLookupPanel",
      "lookupWord",
      "lookupPhonetic",
      "lookupSenses",
      "lookupSource",
      "lookupMeaningInput",
      "lookupStarButton",
      "lookupStarLabel",
      "lookupSpeakButton",
      "essayTranslationToggle",
      "essayTranslationContent",
      "essayLanguageToggle",
      "essayLanguagePoints",
      "dictationProgress",
      "dictationPosition",
      "dictationPlayButton",
      "dictationInput",
      "dictationCheckButton",
      "dictationRevealButton",
      "dictationPrevButton",
      "dictationNextButton",
      "dictationFeedback",
      "dictationFeedbackTitle",
      "dictationScore",
      "dictationTarget",
      "dictationDiff",
      "dictationFeedbackNote",
      "essayVoiceStatus",
      "translationTitle",
      "translationTopic",
      "translationSourceText",
      "translationSecret",
      "translationRevealButton",
      "translationReferenceText",
      "translationDraft",
      "translationWordCount",
      "translationCompleteButton",
      "translationHideButton",
      "translationLanguageToggle",
      "translationLanguagePoints",
      "inputProgressCount",
      "inputCycleLabel",
      "inputTitle",
      "inputZhTitle",
      "inputSpeedSelect",
      "inputPlayButton",
      "inputStopButton",
      "inputTranscriptToggle",
      "inputTranslationToggle",
      "inputGlossaryToggle",
      "inputTranscriptPanel",
      "inputTranscript",
      "inputTranslation",
      "inputGlossary",
      "inputAudioDoneButton",
      "inputReadingDoneButton",
      "libraryExportButton",
      "importDataButton",
      "importDataInput",
      "toast",
    ];
    ids.forEach((id) => {
      elements[id] = document.getElementById(id);
    });
  }

  function bindNavigation() {
    document.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => showView(button.dataset.view));
    });

    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showView(link.dataset.nav);
      });
    });
  }

  function showView(viewName) {
    const titles = {
      today: "今天只做 15 分钟",
      route: "一条标准学习路线",
      words: "文章生词本",
      errors: "错误账本",
      input: "今日输入：听一段，读一篇",
      essay: "四级作文跟读与默写",
      library: "材料与开源工具",
    };
    document.querySelectorAll("[data-view-panel]").forEach((panel) => {
      panel.classList.toggle("is-visible", panel.dataset.viewPanel === viewName);
    });
    document.querySelectorAll(".nav-item").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.view === viewName);
    });
    elements.pageTitle.textContent = titles[viewName] || titles.today;
    elements.todayLabel.textContent =
      viewName === "today" ? formatTodayLabel() : "ENGLISH FIELD NOTES";
    if (viewName === "words") renderWords();
    if (viewName === "errors") renderErrors();
    if (viewName === "input") renderInput();
    if (viewName === "essay") setExpressionTrack(expressionTrack);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatTodayLabel() {
    const formatter = new Intl.DateTimeFormat("zh-CN", {
      month: "long",
      day: "numeric",
      weekday: "long",
    });
    return formatter.format(new Date()).toUpperCase();
  }

  function selectTask(taskId) {
    const task = TASKS.find((item) => item.id === taskId);
    if (!task) return;
    state.activeTask = task.id;
    state.timer = {
      taskId: task.id,
      remaining: TASK_DURATION,
      running: false,
      endAt: null,
    };
    saveState();
    renderToday();
  }

  function completeActiveTask() {
    const task = getActiveTask();
    const day = getDay();
    if (task.id === "essay") {
      markExpressionCompleted(state.selectedExpressionTrack);
    }
    if (!day.tasks.includes(task.id)) {
      day.tasks.push(task.id);
    }

    if (isTodayComplete()) {
      pauseTimer();
      showToast("今天的 15 分钟完成了。可以停下，明天再回来。");
    } else {
      const nextTask = TASKS.find((item) => !day.tasks.includes(item.id));
      state.activeTask = nextTask ? nextTask.id : task.id;
      state.timer = {
        taskId: state.activeTask,
        remaining: TASK_DURATION,
        running: false,
        endAt: null,
      };
      showToast("这一步完成，已经切到下一步。");
    }
    saveState();
    renderToday();
  }

  function renderToday() {
    const activeTask = getActiveTask();
    const doneCount = getTodayCompletedCount();
    const allDone = isTodayComplete();
    if (state.timer.taskId !== activeTask.id && !state.timer.running) {
      state.timer = {
        taskId: activeTask.id,
        remaining: TASK_DURATION,
        running: false,
        endAt: null,
      };
    }

    elements.currentTaskTitle.textContent = allDone ? "今天已经完成" : activeTask.title;
    elements.currentTaskInstruction.textContent = allDone
      ? "今天可以结束。通勤时随手听一点英语也可以，不必追加任务。"
      : activeTask.instruction;
    elements.currentTaskIndex.textContent = allDone
      ? "03 / 03"
      : `${String(TASKS.indexOf(activeTask) + 1).padStart(2, "0")} / 03`;

    elements.startPauseButton.disabled = allDone;
    elements.completeButton.disabled = allDone;
    elements.focusStartButton.disabled = allDone;
    elements.focusDoneButton.disabled = allDone;
    elements.todayCompletionLabel.textContent = `${doneCount} / 3 完成`;
    elements.essayShortcutButton.hidden =
      allDone || activeTask.id === "recall";
    elements.essayShortcutButton.textContent =
      activeTask.id === "sound" ? "打开作文点词" : "打开今日练习";

    document.querySelectorAll(".flow-step").forEach((step) => {
      const id = step.dataset.task;
      step.classList.toggle("is-done", isTaskDone(id));
      step.classList.toggle("is-current", !allDone && id === activeTask.id);
      step.querySelector(".flow-state").textContent = isTaskDone(id)
        ? "DONE"
        : id === activeTask.id
          ? "NOW"
          : "5 MIN";
    });

    updateTimerDisplay();
    renderFocusBoard();
    renderWeek();
    updateStartPauseLabels();
  }

  function renderWeek() {
    const monday = startOfWeek();
    const todayKey = localDateKey();
    let completeDays = 0;

    elements.weekDays.innerHTML = "";
    for (let index = 0; index < 7; index += 1) {
      const date = addDays(monday, index);
      const key = localDateKey(date);
      const done = TASKS.every((task) => isTaskDone(task.id, key));
      if (done) completeDays += 1;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "day-dot";
      button.classList.toggle("is-done", done);
      button.classList.toggle("is-today", key === todayKey);
      button.disabled = date > new Date();
      button.title = date > new Date() ? "未来日期" : "切换这一天的完成状态";
      button.innerHTML = `<span>${done ? "✓" : index + 1}</span><span>${DAY_LABELS[index]}</span>`;
      button.addEventListener("click", () => {
        if (key === todayKey) {
          document.querySelector('[data-view="today"]').click();
          return;
        }
        const day = getDay(key);
        day.tasks = done ? [] : TASKS.map((task) => task.id);
        saveState();
        renderToday();
      });
      elements.weekDays.append(button);
    }

    elements.weekCompleteCount.textContent = completeDays;
    elements.weekProgressBar.style.width = `${Math.min(100, (completeDays / 4) * 100)}%`;
    elements.weekMessage.textContent =
      completeDays >= 4
        ? "本周目标已达成，余下几天可以轻量保持。"
        : completeDays === 0
          ? "先完成第一天，不需要一次安排整周。"
          : `已经完成 ${completeDays} 天，再完成 ${4 - completeDays} 天就达标。`;
  }

  function updateStartPauseLabels() {
    const label = state.timer.running ? "暂停计时" : "开始计时";
    elements.startPauseButton.textContent = label;
    elements.focusStartButton.textContent = state.timer.running ? "暂停" : "开始";
  }

  function toggleTimer() {
    if (isTodayComplete()) return;
    if (state.timer.running) {
      pauseTimer();
    } else {
      startTimer();
    }
  }

  function startTimer() {
    if (state.timer.remaining <= 0) state.timer.remaining = TASK_DURATION;
    state.timer.running = true;
    state.timer.endAt = Date.now() + state.timer.remaining * 1000;
    saveState();
    ensureTimerInterval();
    updateStartPauseLabels();
  }

  function pauseTimer() {
    if (state.timer.running) {
      state.timer.remaining = Math.max(
        0,
        Math.ceil((state.timer.endAt - Date.now()) / 1000),
      );
    }
    state.timer.running = false;
    state.timer.endAt = null;
    saveState();
    updateTimerDisplay();
    updateStartPauseLabels();
  }

  function ensureTimerInterval() {
    if (timerInterval) return;
    timerInterval = window.setInterval(tickTimer, 250);
  }

  function tickTimer() {
    if (!state.timer.running) {
      window.clearInterval(timerInterval);
      timerInterval = null;
      return;
    }
    state.timer.remaining = Math.max(
      0,
      Math.ceil((state.timer.endAt - Date.now()) / 1000),
    );
    if (state.timer.remaining <= 0) {
      state.timer.running = false;
      state.timer.endAt = null;
      saveState();
      updateStartPauseLabels();
      showToast("5 分钟到了。完成这一步，或者先停在这里。");
    }
    updateTimerDisplay();
    updatePip();
  }

  function updateTimerDisplay() {
    const remaining = state.timer.remaining;
    const formatted = formatSeconds(remaining);
    const percent = Math.min(
      100,
      Math.max(0, ((TASK_DURATION - remaining) / TASK_DURATION) * 100),
    );
    elements.dashboardTimer.textContent = formatted;
    elements.focusTimer.textContent = formatted;
    elements.focusProgressBar.style.width = `${percent}%`;
  }

  function renderFocusBoard() {
    const task = getActiveTask();
    const allDone = isTodayComplete();
    elements.focusTaskTitle.textContent = allDone ? "今天已经完成" : task.title;
    elements.focusTaskInstruction.textContent = allDone
      ? "可以关闭背景板，去过今天剩下的生活。"
      : task.instruction;
    updateTimerDisplay();
  }

  function openFocusBoard() {
    renderFocusBoard();
    elements.focusBoard.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeFocusBoard() {
    elements.focusBoard.hidden = true;
    document.body.style.overflow = "";
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  async function openMiniWindow() {
    if ("documentPictureInPicture" in window) {
      try {
        if (pipWindow && !pipWindow.closed) {
          pipWindow.focus();
          return;
        }
        pipWindow = await window.documentPictureInPicture.requestWindow({
          width: 430,
          height: 540,
        });
        pipWindow.document.documentElement.lang = "zh-CN";
        pipWindow.document.title = "English · 15 min";
        const stylesheet = pipWindow.document.createElement("link");
        stylesheet.rel = "stylesheet";
        stylesheet.href = new URL("styles.css", window.location.href).href;
        pipWindow.document.head.append(stylesheet);
        pipWindow.document.body.className = "mini-pip-mode";
        pipWindow.document.body.innerHTML = `
          <div class="focus-board pip-focus-board">
            <div class="focus-board-orbit" aria-hidden="true"></div>
            <button class="focus-close" id="pipClose" type="button">关闭小窗</button>
            <div class="focus-board-content">
              <p class="focus-board-kicker">ENGLISH / 15 MINUTES</p>
              <h2 data-pip-title>听音与拼写</h2>
              <p class="focus-board-instruction" data-pip-instruction></p>
              <div class="focus-board-time" data-pip-timer>05:00</div>
              <div class="focus-board-progress"><span data-pip-progress></span></div>
              <div class="focus-board-actions">
                <button class="button button-light" data-pip-start type="button">开始</button>
                <button class="button button-ghost-light" data-pip-done type="button">完成</button>
              </div>
              <p class="focus-board-note">中断后回来，也算继续。</p>
            </div>
          </div>`;

        const closeButton = pipWindow.document.getElementById("pipClose");
        closeButton.addEventListener("click", () => pipWindow.close());
        pipWindow.document
          .querySelector("[data-pip-start]")
          .addEventListener("click", toggleTimer);
        pipWindow.document
          .querySelector("[data-pip-done]")
          .addEventListener("click", completeActiveTask);

        updatePip();
        window.clearInterval(pipSyncInterval);
        pipSyncInterval = window.setInterval(updatePip, 500);
        pipWindow.addEventListener("pagehide", () => {
          window.clearInterval(pipSyncInterval);
          pipSyncInterval = null;
          pipWindow = null;
        });
        showToast("小窗已打开；如果系统支持，它会浮在其他窗口上方。");
        return;
      } catch {
        pipWindow = null;
      }
    }

    const popup = window.open(
      new URL("index.html?mini=1", window.location.href).href,
      "english-workbench-mini",
      "popup=yes,width=430,height=540",
    );
    if (!popup) {
      showToast("浏览器拦截了小窗，请允许此页面打开弹出窗口。");
    } else {
      showToast("独立小窗已打开；可以把它拖到屏幕角落。");
    }
  }

  function updatePip() {
    if (!pipWindow || pipWindow.closed) return;
    const task = getActiveTask();
    const allDone = isTodayComplete();
    const title = pipWindow.document.querySelector("[data-pip-title]");
    const instruction = pipWindow.document.querySelector("[data-pip-instruction]");
    const timer = pipWindow.document.querySelector("[data-pip-timer]");
    const progress = pipWindow.document.querySelector("[data-pip-progress]");
    const start = pipWindow.document.querySelector("[data-pip-start]");
    const done = pipWindow.document.querySelector("[data-pip-done]");
    if (!title || !instruction || !timer || !progress || !start || !done) return;
    title.textContent = allDone ? "今天已经完成" : task.title;
    instruction.textContent = allDone
      ? "可以关掉小窗，去过今天剩下的生活。"
      : task.instruction;
    timer.textContent = formatSeconds(state.timer.remaining);
    progress.style.width = `${Math.min(
      100,
      Math.max(0, ((TASK_DURATION - state.timer.remaining) / TASK_DURATION) * 100),
    )}%`;
    start.textContent = state.timer.running ? "暂停" : "开始";
    start.disabled = allDone;
    done.disabled = allDone;
  }

  function initMiniMode() {
    const params = new URLSearchParams(window.location.search);
    if (!params.has("mini")) return false;
    document.body.classList.add("mini-mode");
    elements.focusBoard.hidden = false;
    elements.closeFocusButton.textContent = "关闭小窗";
    elements.closeFocusButton.addEventListener(
      "click",
      () => window.close(),
      { once: true },
    );
    renderFocusBoard();
    return true;
  }

  function renderWords() {
    elements.wordTotalLabel.textContent = `${state.words.length} 个`;
    elements.wordbookCount.textContent = String(state.words.length);

    elements.wordList.innerHTML = "";
    if (state.words.length === 0) {
      elements.wordList.innerHTML =
        '<p class="empty-state">生词本还是空的。打开今日作文，切换到“点词查词”，点击真正卡住你的词。</p>';
      return;
    }

    const sortedWords = [...state.words].sort((a, b) =>
      (b.createdAt || "").localeCompare(a.createdAt || ""),
    );
    sortedWords.forEach((word) => {
      const article = document.createElement("article");
      article.className = "word-item";
      article.innerHTML = `
        <div class="word-item-head">
          <h4>${escapeHtml(word.term)}</h4>
          <span class="word-source-tag">${escapeHtml(word.sourceTitle || "手动收藏")}</span>
        </div>
        <input
          class="word-item-meaning"
          type="text"
          value="${escapeHtml(word.meaning || "")}"
          placeholder="补充中文意思或搭配"
          aria-label="${escapeHtml(word.term)} 的中文意思"
        />
        <p class="word-example">${escapeHtml(word.example || "在文章原句中再遇一次")}</p>
        <div class="word-item-actions">
          <button type="button" data-speak="${escapeHtml(word.term)}">朗读</button>
          <button type="button" data-copy-word="${escapeHtml(word.term)}">复制</button>
          <button type="button" data-remove-word="${word.id}">移除</button>
        </div>`;
      article
        .querySelector(".word-item-meaning")
        .addEventListener("change", (event) => {
          word.meaning = event.target.value.trim();
          saveState();
        });
      article
        .querySelector("[data-speak]")
        .addEventListener("click", () => speakEnglish(word.term));
      article
        .querySelector("[data-copy-word]")
        .addEventListener("click", () =>
          copyText(word.term, `已复制 ${word.term}`),
        );
      article
        .querySelector("[data-remove-word]")
        .addEventListener("click", () => removeWord(word.id));
      elements.wordList.append(article);
    });
  }

  async function copyText(text, successMessage = "已复制") {
    if (!text) {
      showToast("没有可以复制的内容。");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    showToast(successMessage);
  }

  function addWord(event) {
    event.preventDefault();
    const term = elements.wordInput.value.trim();
    const meaning = elements.meaningInput.value.trim();
    const example = elements.exampleInput.value.trim();
    if (!term) return;
    const duplicate = state.words.some(
      (word) => normalizeLookupTerm(word.term) === normalizeLookupTerm(term),
    );
    if (duplicate) {
      showToast("这个词已经在文章生词本里。");
      return;
    }
    const entry = getDictionaryEntry(normalizeLookupTerm(term));
    const defaultMeaning = (entry?.s || [])
      .slice(0, 2)
      .map((sense) => `${sense.p} ${sense.m}`)
      .join("；");
    state.words.push({
      id: crypto.randomUUID(),
      term,
      meaning: meaning || defaultMeaning,
      example,
      source: "manual",
      sourceTitle: "手动收藏",
      phonetic: entry?.p || "",
      senses: entry?.s || [],
      lemma: entry?.l || "",
      createdAt: new Date().toISOString(),
    });
    elements.wordForm.reset();
    saveState();
    renderWords();
    showToast("已暂存到文章生词本，之后统一导入墨墨。");
  }

  function removeWord(id) {
    state.words = state.words.filter((word) => word.id !== id);
    saveState();
    renderWords();
  }

  function speakEnglish(text) {
    if (!("speechSynthesis" in window) || !text) {
      showToast("当前浏览器不支持朗读。");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  }

  function normalizeLookupTerm(term) {
    return String(term)
      .toLowerCase()
      .replaceAll("’", "'")
      .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
  }

  async function copyWordbook() {
    const text = state.words.map((word) => word.term).join("\n");
    await copyText(text, `已复制 ${state.words.length} 个生词，可粘贴到墨墨`);
  }

  function openWordLookup() {
    setExpressionTrack("composition");
    setWordLookupMode("word");
    showView("essay");
  }

  function renderErrors() {
    elements.errorSummary.innerHTML = "";
    if (state.errors.length === 0) {
      elements.errorList.innerHTML =
        '<p class="empty-state">还没有记录。下一次听完或写完，只记一个最具体的问题。</p>';
      return;
    }

    const counts = state.errors.reduce((result, error) => {
      result[error.type] = (result[error.type] || 0) + 1;
      return result;
    }, {});
    Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .forEach(([type, count]) => {
        const chip = document.createElement("span");
        chip.textContent = `${type} · ${count}`;
        elements.errorSummary.append(chip);
      });

    elements.errorList.innerHTML = "";
    [...state.errors]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .forEach((error) => {
        const article = document.createElement("article");
        article.className = "error-item";
        article.innerHTML = `
          <span class="error-item-type">${escapeHtml(error.type)}</span>
          <span class="error-original">${escapeHtml(error.original)}</span>
          <span class="error-corrected">${escapeHtml(error.corrected)}</span>
          <button class="small-delete" type="button" data-remove-error="${error.id}">移除</button>`;
        article
          .querySelector("[data-remove-error]")
          .addEventListener("click", () => {
            state.errors = state.errors.filter((item) => item.id !== error.id);
            saveState();
            renderErrors();
          });
        elements.errorList.append(article);
      });
  }

  function addError(event) {
    event.preventDefault();
    const original = elements.originalInput.value.trim();
    const corrected = elements.correctedInput.value.trim();
    if (!original || !corrected) return;
    state.errors.push({
      id: crypto.randomUUID(),
      original,
      corrected,
      type: elements.errorTypeInput.value,
      createdAt: new Date().toISOString(),
    });
    elements.errorForm.reset();
    saveState();
    renderErrors();
    showToast("已记入错误账本。周末复查前三个高频问题。");
  }

  function getCyclePosition(date = new Date()) {
    const current = Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
    const difference = Math.floor((current - CYCLE_ANCHOR) / 86400000);
    const index = ((difference % CYCLE_LENGTH) + CYCLE_LENGTH) % CYCLE_LENGTH;
    return {
      index,
      day: index + 1,
      cycle: Math.floor(difference / CYCLE_LENGTH) + 1,
    };
  }

  function reconcileExpressionTrack(trackName) {
    const normalizedName =
      trackName === "translation" ? "translation" : "composition";
    const track = state.tracks[normalizedName];
    const today = localDateKey();
    if (
      track.pendingAdvance &&
      track.completedDate &&
      track.completedDate < today
    ) {
      const length =
        normalizedName === "translation" ? TRANSLATIONS.length : ESSAYS.length;
      track.index = (track.index + 1) % length;
      if (track.index === 0) track.cycle = Number(track.cycle) + 1;
      track.pendingAdvance = false;
      track.completedDate = null;
      saveState();
    }
    return track;
  }

  function getTrackPosition(trackName) {
    const track = reconcileExpressionTrack(trackName);
    return {
      index: track.index,
      day: track.index + 1,
      cycle: Number(track.cycle) + 1,
      pendingAdvance: track.pendingAdvance,
    };
  }

  function markExpressionCompleted(trackName) {
    const normalizedName =
      trackName === "translation" ? "translation" : "composition";
    reconcileExpressionTrack(normalizedName);
    const track = state.tracks[normalizedName];
    if (track.pendingAdvance) return;
    track.pendingAdvance = true;
    track.completedDate = localDateKey();
    saveState();
  }

  function getTodayEssay() {
    const position = getTrackPosition("composition");
    const essay = ESSAYS[position.index];
    return {
      essay,
      text: essay.sentences.join(" "),
      position,
    };
  }

  function getTodayEssayProgress() {
    const { essay, position } = getTodayEssay();
    const progressKey = `composition:${position.cycle}:${essay.id}`;
    let progress = state.essayProgress[progressKey];
    const legacyProgress = state.essayProgress[localDateKey()];
    if (!progress && legacyProgress?.essayId === essay.id) {
      progress = legacyProgress;
    }
    if (!progress || progress.essayId !== essay.id) {
      progress = {
        essayId: essay.id,
        attempted: [],
        correct: [],
        drafts: {},
        results: {},
      };
    }
    state.essayProgress[progressKey] = progress;
    progress.attempted = Array.isArray(progress.attempted) ? progress.attempted : [];
    progress.correct = Array.isArray(progress.correct) ? progress.correct : [];
    progress.drafts = progress.drafts || {};
    progress.results = progress.results || {};
    return progress;
  }

  function setEssayMode(mode) {
    essayMode = mode;
    const isReadMode = mode === "read";
    elements.essayReadModeButton.classList.toggle("is-active", isReadMode);
    elements.essayDictationModeButton.classList.toggle("is-active", !isReadMode);
    elements.essayReadModeButton.setAttribute("aria-selected", String(isReadMode));
    elements.essayDictationModeButton.setAttribute(
      "aria-selected",
      String(!isReadMode),
    );
    elements.essayReadPanel.hidden = !isReadMode;
    elements.essayDictationPanel.hidden = isReadMode;
    stopEssaySpeech();
    if (!isReadMode) renderDictation();
  }

  function setExpressionTrack(track, { render = true } = {}) {
    expressionTrack = track === "translation" ? "translation" : "composition";
    if (state.selectedExpressionTrack !== expressionTrack) {
      state.selectedExpressionTrack = expressionTrack;
      saveState();
    }
    const isComposition = expressionTrack === "composition";
    elements.compositionTrackButton.classList.toggle("is-active", isComposition);
    elements.translationTrackButton.classList.toggle("is-active", !isComposition);
    elements.compositionTrackButton.setAttribute(
      "aria-selected",
      String(isComposition),
    );
    elements.translationTrackButton.setAttribute(
      "aria-selected",
      String(!isComposition),
    );
    elements.compositionTrack.hidden = !isComposition;
    elements.translationTrack.hidden = isComposition;
    if (
      document
        .getElementById("view-essay")
        .classList.contains("is-visible")
    ) {
      elements.pageTitle.textContent = isComposition
        ? "四级作文：跟读与默写"
        : "四级翻译：汉译英练习";
    }
    if (!isComposition) stopEssaySpeech();
    if (render) {
      if (isComposition) renderEssay();
      else renderTranslation();
    }
  }

  function renderEssayLanguagePoints(essay) {
    const drafts = state.languageDrafts[essay.id] || {};
    elements.essayLanguagePoints.innerHTML = essay.languagePoints
      .map(
        (point, index) => `
          <article class="language-point-card">
            <div class="language-point-meta">
              <span class="language-point-type">${escapeHtml(point.type)}</span>
              <span class="language-point-number">${String(index + 1).padStart(2, "0")} / ${String(essay.languagePoints.length).padStart(2, "0")}</span>
            </div>
            <h4 class="language-point-pattern">${escapeHtml(point.pattern)}</h4>
            <p class="language-point-meaning">${escapeHtml(point.meaning)}</p>
            <p class="language-point-function">${escapeHtml(point.function)}</p>
            <p class="language-point-example">${escapeHtml(point.example)}</p>
            <p class="language-point-note"><strong>四级提示：</strong>${escapeHtml(point.note)}</p>
            <label class="language-point-draft-label">
              我的仿写
              <textarea
                class="language-point-draft"
                data-point-index="${index}"
                rows="2"
                placeholder="用这个句型写一句与你的学习或生活有关的话"
              >${escapeHtml(drafts[index] || "")}</textarea>
            </label>
          </article>`,
      )
      .join("");
    elements.essayLanguagePoints
      .querySelectorAll("[data-point-index]")
      .forEach((area) => {
        area.addEventListener("input", () => {
          if (!state.languageDrafts[essay.id]) {
            state.languageDrafts[essay.id] = {};
          }
          state.languageDrafts[essay.id][area.dataset.pointIndex] =
            area.value;
          saveState();
        });
      });
    elements.essayLanguagePoints.hidden = true;
    elements.essayLanguageToggle.textContent = `展开本篇 ${essay.languagePoints.length} 个语言点`;
  }

  function renderTranslationLanguagePoints(item) {
    elements.translationLanguagePoints.innerHTML = item.languagePoints
      .map(
        (point, index) => `
          <article class="language-point-card">
            <div class="language-point-meta">
              <span class="language-point-type">${escapeHtml(point.type)}</span>
              <span class="language-point-number">${String(index + 1).padStart(2, "0")} / ${String(item.languagePoints.length).padStart(2, "0")}</span>
            </div>
            <h4 class="language-point-pattern">${escapeHtml(point.pattern)}</h4>
            <p class="language-point-meaning">${escapeHtml(point.meaning)}</p>
            <div class="language-translation-pair">
              <p class="language-zh"><strong>中文：</strong>${escapeHtml(point.zh)}</p>
              <p class="language-en">${escapeHtml(point.en)}</p>
            </div>
            <p class="language-point-note"><strong>四级提示：</strong>${escapeHtml(point.note)}</p>
          </article>`,
      )
      .join("");
    elements.translationLanguagePoints.hidden = true;
    elements.translationLanguageToggle.textContent = `展开 ${item.languagePoints.length} 个翻译搭配`;
  }

  function setWordLookupMode(mode) {
    wordLookupMode = mode === "word" ? "word" : "sentence";
    const isWordMode = wordLookupMode === "word";
    elements.sentenceSelectModeButton.classList.toggle("is-active", !isWordMode);
    elements.wordSelectModeButton.classList.toggle("is-active", isWordMode);
    selectedLookupWord = null;
    elements.wordLookupPanel.hidden = true;
    if (expressionTrack === "composition") renderEssay();
  }

  function renderClickableSentence(sentence) {
    const tokens =
      sentence.match(/[A-Za-z]+(?:['’\-][A-Za-z]+)*|[^A-Za-z]+/g) || [];
    return tokens
      .map((token) =>
        /^[A-Za-z]/.test(token)
          ? `<button class="essay-word" type="button" data-word="${escapeHtml(token)}">${escapeHtml(token)}</button>`
          : escapeHtml(token),
      )
      .join("");
  }

  function getDictionaryEntry(term) {
    const dictionary = window.ENGLISH_DICTIONARY || {};
    if (dictionary[term]) return dictionary[term];
    if (term.endsWith("'s")) {
      const base = term.slice(0, -2);
      return dictionary[base] || null;
    }
    if (term.endsWith("s")) {
      return dictionary[term.slice(0, -1)] || null;
    }
    return null;
  }

  function resetReadHintStar(message = "先点一个单词") {
    elements.readHintStarButton.disabled = true;
    elements.readHintStarButton.classList.remove("is-active");
    elements.readHintStarButton.setAttribute("aria-pressed", "false");
    elements.readHintStarIcon.textContent = "☆";
    elements.readHintStarLabel.textContent = message;
  }

  function updateLookupStar(existing) {
    elements.lookupStarButton.classList.toggle("is-active", Boolean(existing));
    elements.lookupStarButton.setAttribute(
      "aria-pressed",
      String(Boolean(existing)),
    );
    elements.lookupStarButton.querySelector("span:first-child").textContent =
      existing ? "★" : "☆";
    elements.lookupStarLabel.textContent = existing ? "已收藏" : "收藏";
    if (
      selectedLookupWord?.sourceType === "essay" &&
      wordLookupMode === "word"
    ) {
      elements.readHintStarButton.disabled = false;
      elements.readHintStarButton.classList.toggle(
        "is-active",
        Boolean(existing),
      );
      elements.readHintStarButton.setAttribute(
        "aria-pressed",
        String(Boolean(existing)),
      );
      elements.readHintStarIcon.textContent = existing ? "★" : "☆";
      elements.readHintStarLabel.textContent = existing
        ? `已收藏 ${selectedLookupWord.term}`
        : `收藏 ${selectedLookupWord.term}`;
    } else {
      resetReadHintStar();
    }
  }

  function lookupWord(word, sentence, sourceType, sourceTitle) {
    const term = normalizeLookupTerm(word);
    if (!term) return;
    selectedLookupWord = {
      term,
      sentence,
      sourceType,
      sourceTitle,
    };
    const existing = state.words.find(
      (item) => normalizeLookupTerm(item.term) === term,
    );
    const entry = getDictionaryEntry(term);
    elements.lookupWord.textContent = term;
    elements.lookupPhonetic.textContent = entry?.p
      ? `/${entry.p.replace(/^\/|\/$/g, "")}/`
      : "";
    const senseHtml = (entry?.s || [])
      .slice(0, 3)
      .map(
        (sense) =>
          `<p class="lookup-sense"><strong>${escapeHtml(sense.p)}</strong><span>${escapeHtml(sense.m)}</span></p>`,
      )
      .join("");
    elements.lookupSenses.innerHTML =
      senseHtml ||
      '<p class="lookup-sense"><strong>释</strong><span>暂未收录离线释义，可以补充到生词本。</span></p>';
    elements.lookupSource.textContent = `原句：${sentence}`;
    elements.lookupMeaningInput.value = existing?.meaning || "";
    updateLookupStar(existing);
    elements.wordLookupPanel.hidden = false;
    speakEnglish(term);
  }

  function saveLookupWord() {
    if (!selectedLookupWord) return;
    const meaning = elements.lookupMeaningInput.value.trim();
    const existing = state.words.find(
      (word) =>
        normalizeLookupTerm(word.term) === selectedLookupWord.term,
    );
    if (existing) {
      state.words = state.words.filter((word) => word.id !== existing.id);
      updateLookupStar(null);
      showToast(`${existing.term} 已从文章生词本移除。`);
    } else {
      const entry = getDictionaryEntry(selectedLookupWord.term);
      const defaultMeaning = (entry?.s || [])
        .slice(0, 2)
        .map((sense) => `${sense.p} ${sense.m}`)
        .join("；");
      state.words.push({
        id: crypto.randomUUID(),
        term: selectedLookupWord.term,
        meaning: meaning || defaultMeaning,
        example: selectedLookupWord.sentence,
        source: selectedLookupWord.sourceType,
        sourceTitle: selectedLookupWord.sourceTitle,
        phonetic: entry?.p || "",
        senses: entry?.s || [],
        lemma: entry?.l || "",
        createdAt: new Date().toISOString(),
      });
      updateLookupStar(state.words[state.words.length - 1]);
      showToast("已收藏，原句和词义也一起保存了。");
    }
    saveState();
    renderWords();
  }

  function renderEssay() {
    const { essay, text, position } = getTodayEssay();
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    if (expressionTrack === "composition") {
      elements.expressionCycleLabel.textContent = `ESSAY · ${String(position.day).padStart(2, "0")} / ${CYCLE_LENGTH}`;
      elements.expressionCount.textContent = String(wordCount);
      elements.expressionCountLabel.textContent = `WORDS · ${essay.sentences.length} 句`;
    }
    elements.essayTitle.textContent = essay.title;
    elements.essayZhTitle.textContent = essay.zhTitle;
    elements.writingPromptTitle.textContent =
      essay.prompt?.title || essay.title;
    elements.writingPromptDirections.textContent =
      essay.prompt?.directions || "";

    elements.sentenceSelectModeButton.classList.toggle(
      "is-active",
      wordLookupMode !== "word",
    );
    elements.wordSelectModeButton.classList.toggle(
      "is-active",
      wordLookupMode === "word",
    );
    elements.essayText.classList.toggle("is-word-mode", wordLookupMode === "word");
    elements.essayReadHint.textContent =
      wordLookupMode === "word"
        ? "点任意单词即可朗读并查看词性、释义；点星号直接收藏，不需要输入。"
        : "点击任意一句可以单独听；也可以先播放整篇，再选出最难的一句反复跟读。";
    if (wordLookupMode === "word") {
      elements.essayText.innerHTML = essay.sentences
        .map(
          (sentence, index) =>
            `<span class="essay-sentence" data-sentence-index="${index}">${renderClickableSentence(sentence)}</span>`,
        )
        .join(" ");
      elements.essayText.querySelectorAll(".essay-word").forEach((button) => {
        button.addEventListener("click", () => {
          const sentenceIndex = Number(
            button.closest("[data-sentence-index]").dataset.sentenceIndex,
          );
          lookupWord(
            button.dataset.word,
            essay.sentences[sentenceIndex],
            "essay",
            essay.title,
          );
        });
      });
    } else {
      elements.essayText.innerHTML = essay.sentences
        .map(
          (sentence, index) =>
            `<button class="essay-sentence" type="button" data-sentence-index="${index}" title="点击播放第 ${index + 1} 句">${escapeHtml(sentence)}</button>`,
        )
        .join("");
      elements.essayText.querySelectorAll("button[data-sentence-index]").forEach((button) => {
        button.addEventListener("click", () => {
          playEssaySentence(Number(button.dataset.sentenceIndex));
        });
      });
    }
    if (!selectedLookupWord || wordLookupMode !== "word") {
      elements.wordLookupPanel.hidden = true;
      resetReadHintStar(
        wordLookupMode === "word" ? "先点一个单词" : "切到点词模式",
      );
    } else if (selectedLookupWord.sourceType === "essay") {
      const existing = state.words.find(
        (item) =>
          normalizeLookupTerm(item.term) === selectedLookupWord.term,
      );
      updateLookupStar(existing);
    } else {
      resetReadHintStar();
    }
    elements.essayTranslationContent.innerHTML = essay.translation
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");
    elements.essayTranslationContent.hidden = true;
    elements.essayTranslationToggle.textContent = "显示中文翻译";
    renderEssayLanguagePoints(essay);

    const progress = getTodayEssayProgress();
    const firstUnfinished = essay.sentences.findIndex(
      (_, index) => !progress.attempted.includes(index),
    );
    currentDictationIndex =
      firstUnfinished >= 0 ? firstUnfinished : Math.min(currentDictationIndex, essay.sentences.length - 1);
    setEssayMode(essayMode);

    if (!("speechSynthesis" in window)) {
      elements.essayVoiceStatus.textContent =
        "当前浏览器不支持内置朗读，请使用 Chrome 或 Edge 打开。";
    } else {
      elements.essayVoiceStatus.textContent =
        "朗读使用浏览器内置英语语音；点击播放后才会发声。语音质量由系统决定。";
    }
  }

  function getTodayTranslation() {
    const position = getTrackPosition("translation");
    return {
      item: TRANSLATIONS[position.index],
      position,
    };
  }

  function getTodayTranslationProgress() {
    const { item, position } = getTodayTranslation();
    const progressKey = `translation:${position.cycle}:${item.id}`;
    let progress = state.translationProgress[progressKey];
    const legacyProgress = state.translationProgress[localDateKey()];
    if (!progress && legacyProgress?.id === item.id) {
      progress = legacyProgress;
    }
    if (!progress || progress.id !== item.id) {
      progress = {
        id: item.id,
        draft: "",
        revealed: false,
        completed: false,
      };
    }
    state.translationProgress[progressKey] = progress;
    progress.draft = typeof progress.draft === "string" ? progress.draft : "";
    progress.revealed = Boolean(progress.revealed);
    progress.completed = Boolean(progress.completed);
    return progress;
  }

  function countEnglishWords(text) {
    return normalizeEssayWords(text).length;
  }

  function updateTranslationWordCount() {
    const count = countEnglishWords(elements.translationDraft.value);
    elements.translationWordCount.textContent = `${count} words`;
  }

  function renderTranslation() {
    const { item, position } = getTodayTranslation();
    const progress = getTodayTranslationProgress();
    if (expressionTrack === "translation") {
      elements.expressionCycleLabel.textContent = `TRANSLATION · ${String(position.day).padStart(2, "0")} / ${CYCLE_LENGTH}`;
      elements.expressionCount.textContent = String(item.source.join("").length);
      elements.expressionCountLabel.textContent = `汉字 · ${item.source.length} 句`;
    }
    elements.translationTitle.textContent = item.title;
    elements.translationTopic.textContent = item.topic;
    elements.translationSourceText.innerHTML = item.source
      .map((sentence) => `<p>${escapeHtml(sentence)}</p>`)
      .join("");
    elements.translationReferenceText.innerHTML = item.reference
      .map((sentence) => `<p>${escapeHtml(sentence)}</p>`)
      .join("");
    elements.translationSecret.hidden = progress.revealed;
    elements.translationReferenceText.hidden = !progress.revealed;
    elements.translationRevealButton.textContent = progress.revealed
      ? "隐藏参考译文"
      : "查看参考译文";
    elements.translationHideButton.hidden = !progress.revealed;
    elements.translationDraft.value = progress.draft;
    elements.translationCompleteButton.textContent = progress.completed
      ? "今日翻译已完成"
      : "完成今日翻译";
    renderTranslationLanguagePoints(item);
    updateTranslationWordCount();
  }

  function toggleTranslationReference() {
    const progress = getTodayTranslationProgress();
    progress.revealed = !progress.revealed;
    saveState();
    renderTranslation();
  }

  function saveTranslationDraft() {
    const progress = getTodayTranslationProgress();
    progress.draft = elements.translationDraft.value;
    saveState();
    updateTranslationWordCount();
  }

  function completeTranslationTask() {
    const progress = getTodayTranslationProgress();
    const wasCompleted = progress.completed;
    progress.completed = true;
    markExpressionCompleted("translation");
    const day = getDay();
    if (!day.tasks.includes("essay")) {
      day.tasks.push("essay");
    }
    saveState();
    renderTranslation();
    renderToday();
    showToast(
      wasCompleted
        ? "今天的翻译已经完成了。"
        : "今天选择了四级翻译，第三步已经自动打卡。",
    );
  }

  function getEssaySpeechRate() {
    return Number(elements.essaySpeedSelect.value) || 0.88;
  }

  function chooseEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find(
        (voice) =>
          voice.lang?.startsWith("en-US") &&
          /Samantha|Alex|Ava|Allison|Aria|Jenny|Google US English|Natural/i.test(
            voice.name,
          ),
      ) ||
      voices.find((voice) => voice.lang?.startsWith("en-US")) ||
      voices.find((voice) => voice.lang?.startsWith("en-")) ||
      null
    );
  }

  function clearEssayHighlights() {
    elements.essayText
      .querySelectorAll(".essay-sentence.is-reading")
      .forEach((item) => item.classList.remove("is-reading"));
  }

  function resetEssaySpeechUi() {
    clearEssayHighlights();
    elements.essayPlayAllButton.textContent = "朗读整篇";
    elements.dictationPlayButton.innerHTML = "<span>▶</span>播放本句";
  }

  function stopEssaySpeech() {
    essaySpeechRun += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    resetEssaySpeechUi();
  }

  function playEssaySentence(index) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持朗读，请使用 Chrome 或 Edge。");
      return;
    }
    const { essay } = getTodayEssay();
    const text = essay.sentences[index];
    if (!text) return;
    window.speechSynthesis.cancel();
    clearEssayHighlights();
    const run = ++essaySpeechRun;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = getEssaySpeechRate();
    const voice = chooseEnglishVoice();
    if (voice) utterance.voice = voice;
    const sentenceButton = elements.essayText.querySelector(
      `[data-sentence-index="${index}"]`,
    );
    elements.dictationPlayButton.innerHTML = "<span>■</span>播放中";
    if (sentenceButton) sentenceButton.classList.add("is-reading");
    utterance.onend = utterance.onerror = () => {
      if (run !== essaySpeechRun) return;
      clearEssayHighlights();
      elements.dictationPlayButton.innerHTML = "<span>▶</span>播放本句";
    };
    window.speechSynthesis.speak(utterance);
  }

  function playWholeEssay() {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持朗读，请使用 Chrome 或 Edge。");
      return;
    }
    const { essay } = getTodayEssay();
    window.speechSynthesis.cancel();
    clearEssayHighlights();
    const run = ++essaySpeechRun;
    const rate = getEssaySpeechRate();
    const voice = chooseEnglishVoice();
    elements.essayPlayAllButton.textContent = "正在朗读…";

    essay.sentences.forEach((text, index) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = rate;
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (run !== essaySpeechRun) return;
        clearEssayHighlights();
        const sentenceButton = elements.essayText.querySelector(
          `[data-sentence-index="${index}"]`,
        );
        if (sentenceButton) sentenceButton.classList.add("is-reading");
      };
      utterance.onend = () => {
        if (run !== essaySpeechRun) return;
        const sentenceButton = elements.essayText.querySelector(
          `[data-sentence-index="${index}"]`,
        );
        if (sentenceButton) sentenceButton.classList.remove("is-reading");
        if (index === essay.sentences.length - 1) resetEssaySpeechUi();
      };
      utterance.onerror = () => {
        if (run === essaySpeechRun) resetEssaySpeechUi();
      };
      window.speechSynthesis.speak(utterance);
    });
  }

  function normalizeEssayWords(text) {
    const matches = String(text)
      .toLowerCase()
      .replaceAll("’", "'")
      .match(/[a-z0-9]+(?:'[a-z0-9]+)?/g);
    return matches || [];
  }

  function compareDictation(expectedText, actualText) {
    const expected = normalizeEssayWords(expectedText);
    const actual = normalizeEssayWords(actualText);
    const rows = expected.length + 1;
    const columns = actual.length + 1;
    const table = Array.from({ length: rows }, () => Array(columns).fill(0));

    for (let row = expected.length - 1; row >= 0; row -= 1) {
      for (let column = actual.length - 1; column >= 0; column -= 1) {
        table[row][column] =
          expected[row] === actual[column]
            ? table[row + 1][column + 1] + 1
            : Math.max(table[row + 1][column], table[row][column + 1]);
      }
    }

    const matchedExpected = new Set();
    const matchedActual = new Set();
    let row = 0;
    let column = 0;
    while (row < expected.length && column < actual.length) {
      if (expected[row] === actual[column]) {
        matchedExpected.add(row);
        matchedActual.add(column);
        row += 1;
        column += 1;
      } else if (table[row + 1][column] >= table[row][column + 1]) {
        row += 1;
      } else {
        column += 1;
      }
    }

    const extraCount = actual.length - matchedActual.size;
    return {
      expected,
      actual,
      matchedExpected,
      matchedActual,
      matched: matchedExpected.size,
      total: expected.length,
      extra: extraCount,
      correct:
        matchedExpected.size === expected.length &&
        matchedActual.size === actual.length,
    };
  }

  function renderDictationFeedback(index, result, typedText) {
    const { essay } = getTodayEssay();
    const target = essay.sentences[index];
    const hasInput = normalizeEssayWords(typedText).length > 0;
    elements.dictationFeedback.hidden = false;
    elements.dictationFeedback.classList.toggle(
      "is-wrong",
      !result.correct,
    );
    elements.dictationFeedbackTitle.textContent = result.correct
      ? "完全正确"
      : hasInput
        ? "还差一点点"
        : "这一句还没有默写";
    elements.dictationScore.textContent = `${result.matched} / ${result.total} 词匹配`;
    elements.dictationTarget.textContent = target;

    const diffParts = result.expected.map((word, wordIndex) => {
      const className = result.matchedExpected.has(wordIndex)
        ? "is-good"
        : "is-missing";
      return `<span class="diff-word ${className}">${escapeHtml(word)}</span>`;
    });
    result.actual.forEach((word, wordIndex) => {
      if (!result.matchedActual.has(wordIndex)) {
        diffParts.push(
          `<span class="diff-word is-extra">+ ${escapeHtml(word)}</span>`,
        );
      }
    });
    elements.dictationDiff.innerHTML = diffParts.join("");
    elements.dictationFeedbackNote.textContent = result.correct
      ? "意思、拼写和词序都正确。可以继续下一句。"
      : result.extra > 0
        ? `漏掉 ${result.total - result.matched} 个词，并多写或写错 ${result.extra} 个词。重听一遍，再修改。`
        : `漏掉或写错 ${result.total - result.matched} 个词。先修改红色词，不用整句重抄。`;
  }

  function renderDictation() {
    const { essay } = getTodayEssay();
    const progress = getTodayEssayProgress();
    currentDictationIndex = Math.min(
      Math.max(0, currentDictationIndex),
      essay.sentences.length - 1,
    );
    elements.dictationPosition.textContent = `第 ${currentDictationIndex + 1} 句 / 共 ${essay.sentences.length} 句`;
    elements.dictationInput.value = progress.drafts[currentDictationIndex] || "";
    elements.dictationPrevButton.disabled = currentDictationIndex === 0;
    elements.dictationNextButton.disabled =
      currentDictationIndex === essay.sentences.length - 1;

    elements.dictationProgress.innerHTML = "";
    essay.sentences.forEach((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = String(index + 1);
      button.classList.toggle("is-current", index === currentDictationIndex);
      button.classList.toggle("is-attempted", progress.attempted.includes(index));
      button.classList.toggle("is-correct", progress.correct.includes(index));
      button.title = `跳到第 ${index + 1} 句`;
      button.addEventListener("click", () => {
        stopEssaySpeech();
        currentDictationIndex = index;
        renderDictation();
      });
      elements.dictationProgress.append(button);
    });

    const storedResult = progress.results[currentDictationIndex];
    if (storedResult) {
      const result = compareDictation(
        essay.sentences[currentDictationIndex],
        progress.drafts[currentDictationIndex] || "",
      );
      renderDictationFeedback(
        currentDictationIndex,
        result,
        progress.drafts[currentDictationIndex] || "",
      );
    } else {
      elements.dictationFeedback.hidden = true;
    }
  }

  function saveDictationDraft() {
    const progress = getTodayEssayProgress();
    progress.drafts[currentDictationIndex] = elements.dictationInput.value;
    saveState();
  }

  function finishDictationIfComplete() {
    const { essay } = getTodayEssay();
    const progress = getTodayEssayProgress();
    if (progress.attempted.length !== essay.sentences.length) return;
    markExpressionCompleted("composition");
    const day = getDay();
    if (!day.tasks.includes("essay")) {
      day.tasks.push("essay");
      saveState();
      renderToday();
      showToast("今天的作文逐句默写完成，第三步已经自动打卡。");
    }
  }

  function checkDictation({ revealOnly = false } = {}) {
    const { essay } = getTodayEssay();
    const progress = getTodayEssayProgress();
    const target = essay.sentences[currentDictationIndex];
    const typedText = elements.dictationInput.value;
    const result = compareDictation(target, typedText);
    progress.drafts[currentDictationIndex] = typedText;
    if (!progress.attempted.includes(currentDictationIndex)) {
      progress.attempted.push(currentDictationIndex);
    }
    if (result.correct) {
      if (!progress.correct.includes(currentDictationIndex)) {
        progress.correct.push(currentDictationIndex);
      }
    } else {
      progress.correct = progress.correct.filter(
        (index) => index !== currentDictationIndex,
      );
    }
    progress.results[currentDictationIndex] = {
      correct: result.correct,
      matched: result.matched,
      total: result.total,
      extra: result.extra,
      revealed: revealOnly,
    };
    saveState();
    renderDictationFeedback(currentDictationIndex, result, typedText);
    renderDictation();
    finishDictationIfComplete();
    if (!revealOnly) {
      showToast(
        result.correct
          ? "这一句完全正确。"
          : "已标出漏掉和多写的词，重听一遍再修改。",
      );
    }
  }

  function moveDictation(direction) {
    const { essay } = getTodayEssay();
    const nextIndex = Math.min(
      essay.sentences.length - 1,
      Math.max(0, currentDictationIndex + direction),
    );
    if (nextIndex === currentDictationIndex) return;
    stopEssaySpeech();
    saveDictationDraft();
    currentDictationIndex = nextIndex;
    renderDictation();
  }

  function getTodayInputProgress() {
    const dateKey = localDateKey();
    let progress = state.inputProgress[dateKey];
    if (!progress || typeof progress !== "object") {
      progress = { audio: false, reading: false };
      state.inputProgress[dateKey] = progress;
    }
    progress.audio = Boolean(progress.audio);
    progress.reading = Boolean(progress.reading);
    return progress;
  }

  function getTodayInputItem() {
    const position = getCyclePosition();
    return {
      item: window.ENGLISH_INPUT[position.index],
      position,
    };
  }

  function clearInputHighlights() {
    elements.inputTranscript
      .querySelectorAll(".is-reading")
      .forEach((item) => item.classList.remove("is-reading"));
  }

  function stopInputSpeech() {
    inputSpeechRun += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    clearInputHighlights();
    elements.inputPlayButton.textContent = "播放音频";
  }

  function speakInputSentence(index) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持朗读，请使用 Chrome 或 Edge。");
      return;
    }
    const { item } = getTodayInputItem();
    const sentence = item.sentences[index];
    if (!sentence) return;
    window.speechSynthesis.cancel();
    clearInputHighlights();
    const run = ++inputSpeechRun;
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = "en-US";
    utterance.rate = Number(elements.inputSpeedSelect.value) || 0.84;
    const voice = chooseEnglishVoice();
    if (voice) utterance.voice = voice;
    const button = elements.inputTranscript.querySelector(
      `[data-input-sentence="${index}"]`,
    );
    button?.closest(".input-transcript-line")?.classList.add("is-reading");
    utterance.onend = utterance.onerror = () => {
      if (run === inputSpeechRun) clearInputHighlights();
    };
    window.speechSynthesis.speak(utterance);
  }

  function playInputAudio() {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持朗读，请使用 Chrome 或 Edge。");
      return;
    }
    const { item } = getTodayInputItem();
    window.speechSynthesis.cancel();
    clearInputHighlights();
    const run = ++inputSpeechRun;
    const rate = Number(elements.inputSpeedSelect.value) || 0.84;
    const voice = chooseEnglishVoice();
    elements.inputPlayButton.textContent = "正在播放…";
    item.sentences.forEach((sentence, index) => {
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = "en-US";
      utterance.rate = rate;
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (run !== inputSpeechRun) return;
        clearInputHighlights();
        elements.inputTranscript
          .querySelector(`[data-input-sentence="${index}"]`)
          ?.closest(".input-transcript-line")
          ?.classList.add("is-reading");
      };
      utterance.onend = () => {
        if (run !== inputSpeechRun) return;
        elements.inputTranscript
          .querySelector(`[data-input-sentence="${index}"]`)
          ?.closest(".input-transcript-line")
          ?.classList.remove("is-reading");
        if (index === item.sentences.length - 1) {
          elements.inputPlayButton.textContent = "播放音频";
        }
      };
      utterance.onerror = () => {
        if (run === inputSpeechRun) {
          elements.inputPlayButton.textContent = "播放音频";
        }
      };
      window.speechSynthesis.speak(utterance);
    });
  }

  function renderInput() {
    const progress = getTodayInputProgress();
    const { item, position } = getTodayInputItem();
    const completed = Number(progress.audio) + Number(progress.reading);
    elements.inputCycleLabel.textContent = `CYCLE DAY ${String(position.day).padStart(2, "0")} / ${CYCLE_LENGTH}`;
    elements.inputProgressCount.textContent = `${completed}/2`;
    elements.inputTitle.textContent = item.title;
    elements.inputZhTitle.textContent = item.zhTitle;
    elements.inputTranscript.innerHTML = item.sentences
      .map(
        (sentence, index) =>
          `<div class="input-transcript-line" data-input-line="${index}">
            <button class="input-sentence-play" type="button" data-input-sentence="${index}" aria-label="播放第 ${index + 1} 句">▶</button>
            <span class="input-transcript-sentence">${renderClickableSentence(sentence)}</span>
          </div>`,
      )
      .join("");
    elements.inputTranscript
      .querySelectorAll(".input-sentence-play")
      .forEach((button) => {
        button.addEventListener("click", () =>
          speakInputSentence(Number(button.dataset.inputSentence)),
        );
      });
    elements.inputTranscript
      .querySelectorAll(".essay-word")
      .forEach((button) => {
        button.addEventListener("click", () => {
          const line = button.closest("[data-input-line]");
          const index = Number(line.dataset.inputLine);
          lookupWord(
            button.dataset.word,
            item.sentences[index],
            "input",
            item.title,
          );
        });
      });
    elements.inputTranslation.innerHTML = `<p>${escapeHtml(item.translation.join(" "))}</p>`;
    elements.inputGlossary.innerHTML = item.glossary
      .map(
        (word) =>
          `<span><strong>${escapeHtml(word.term)}</strong> ${escapeHtml(word.pos)} ${escapeHtml(word.meaning)}</span>`,
      )
      .join("");
    elements.inputTranscriptPanel.hidden = !inputTranscriptOpen;
    elements.inputTranslation.hidden = !inputTranslationOpen;
    elements.inputGlossary.hidden = !inputGlossaryOpen;
    elements.inputTranslationToggle.hidden = !inputTranscriptOpen;
    elements.inputGlossaryToggle.hidden = !inputTranscriptOpen;
    elements.inputTranscriptToggle.textContent = inputTranscriptOpen
      ? "隐藏文本"
      : "显示文本：点词、听句、收藏";
    elements.inputTranslationToggle.textContent = inputTranslationOpen
      ? "隐藏中文译文"
      : "显示中文译文";
    elements.inputGlossaryToggle.textContent = inputGlossaryOpen
      ? "隐藏重点词"
      : "显示重点词";
    elements.inputAudioDoneButton.textContent = progress.audio
      ? "今日音频已完成"
      : "完成今日音频";
    elements.inputReadingDoneButton.textContent = progress.reading
      ? "今日阅读已完成"
      : "完成今日阅读";
    elements.inputAudioDoneButton.classList.toggle("is-complete", progress.audio);
    elements.inputReadingDoneButton.classList.toggle("is-complete", progress.reading);
  }

  function toggleInputTask(type) {
    const progress = getTodayInputProgress();
    progress[type] = !progress[type];
    saveState();
    renderInput();
    showToast(
      progress[type]
        ? type === "audio"
          ? "已记录今日听力输入。"
          : "已记录今日阅读输入。"
        : "已取消今日完成标记。",
    );
  }

  function exportData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `english-workbench-${localDateKey()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    showToast("学习记录已导出。");
  }

  async function importData(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const incoming = payload?.state || payload;
      if (
        !incoming ||
        typeof incoming !== "object" ||
        typeof incoming.days !== "object"
      ) {
        throw new Error("invalid backup");
      }
      const confirmed = window.confirm(
        "导入会替换当前浏览器中的学习记录。建议先导出现有记录作为备份。继续导入吗？",
      );
      if (!confirmed) return;
      state = {
        ...defaultState(),
        ...incoming,
        version: 2,
        days: incoming.days || {},
        words: Array.isArray(incoming.words) ? incoming.words : [],
        errors: Array.isArray(incoming.errors) ? incoming.errors : [],
        essayProgress: incoming.essayProgress || {},
        translationProgress: incoming.translationProgress || {},
        inputProgress: incoming.inputProgress || {},
        languageDrafts: incoming.languageDrafts || {},
      };
      saveState();
      window.location.reload();
    } catch {
      showToast("导入失败：文件不是有效的学习记录备份。");
    }
  }

  function bindActions() {
    elements.startPauseButton.addEventListener("click", toggleTimer);
    elements.focusStartButton.addEventListener("click", toggleTimer);
    elements.completeButton.addEventListener("click", completeActiveTask);
    elements.focusDoneButton.addEventListener("click", completeActiveTask);
    elements.focusButton.addEventListener("click", openFocusBoard);
    elements.closeFocusButton.addEventListener("click", closeFocusBoard);
    elements.miniButton.addEventListener("click", openMiniWindow);
    elements.exportButton.addEventListener("click", exportData);
    elements.libraryExportButton.addEventListener("click", exportData);
    elements.importDataButton.addEventListener("click", () =>
      elements.importDataInput.click(),
    );
    elements.importDataInput.addEventListener("change", importData);
    elements.essayShortcutButton.addEventListener("click", () => {
      if (getActiveTask().id === "sound") {
        setExpressionTrack("composition");
        setWordLookupMode("word");
      }
      showView("essay");
    });

    document.querySelectorAll(".flow-step").forEach((step) => {
      step.addEventListener("click", () => selectTask(step.dataset.task));
    });

    elements.wordForm.addEventListener("submit", addWord);
    elements.copyWordbookButton.addEventListener("click", copyWordbook);
    elements.openWordLookupButton.addEventListener("click", openWordLookup);
    elements.errorForm.addEventListener("submit", addError);

    elements.essayReadModeButton.addEventListener("click", () =>
      setEssayMode("read"),
    );
    elements.essayDictationModeButton.addEventListener("click", () =>
      setEssayMode("dictation"),
    );
    elements.essayPlayAllButton.addEventListener("click", playWholeEssay);
    elements.essayStopButton.addEventListener("click", stopEssaySpeech);
    elements.sentenceSelectModeButton.addEventListener("click", () =>
      setWordLookupMode("sentence"),
    );
    elements.wordSelectModeButton.addEventListener("click", () =>
      setWordLookupMode("word"),
    );
    elements.lookupStarButton.addEventListener("click", saveLookupWord);
    elements.readHintStarButton.addEventListener("click", saveLookupWord);
    elements.lookupMeaningInput.addEventListener("change", () => {
      if (!selectedLookupWord) return;
      const existing = state.words.find(
        (word) =>
          normalizeLookupTerm(word.term) === selectedLookupWord.term,
      );
      if (!existing) return;
      existing.meaning = elements.lookupMeaningInput.value.trim();
      saveState();
      renderWords();
      showToast("个人释义已更新。");
    });
    elements.lookupSpeakButton.addEventListener("click", () => {
      if (selectedLookupWord) speakEnglish(selectedLookupWord.term);
    });
    elements.essayTranslationToggle.addEventListener("click", () => {
      const willShow = elements.essayTranslationContent.hidden;
      elements.essayTranslationContent.hidden = !willShow;
      elements.essayTranslationToggle.textContent = willShow
        ? "隐藏中文翻译"
        : "显示中文翻译";
    });
    elements.essayLanguageToggle.addEventListener("click", () => {
      const willShow = elements.essayLanguagePoints.hidden;
      elements.essayLanguagePoints.hidden = !willShow;
      const count = getTodayEssay().essay.languagePoints.length;
      elements.essayLanguageToggle.textContent = willShow
        ? "收起语言点"
        : `展开本篇 ${count} 个语言点`;
    });
    elements.compositionTrackButton.addEventListener("click", () =>
      setExpressionTrack("composition"),
    );
    elements.translationTrackButton.addEventListener("click", () =>
      setExpressionTrack("translation"),
    );
    elements.translationRevealButton.addEventListener(
      "click",
      toggleTranslationReference,
    );
    elements.translationHideButton.addEventListener(
      "click",
      toggleTranslationReference,
    );
    elements.translationDraft.addEventListener("input", saveTranslationDraft);
    elements.translationCompleteButton.addEventListener(
      "click",
      completeTranslationTask,
    );
    elements.translationLanguageToggle.addEventListener("click", () => {
      const willShow = elements.translationLanguagePoints.hidden;
      elements.translationLanguagePoints.hidden = !willShow;
      const count = getTodayTranslation().item.languagePoints.length;
      elements.translationLanguageToggle.textContent = willShow
        ? "收起翻译搭配"
        : `展开 ${count} 个翻译搭配`;
    });
    elements.inputPlayButton.addEventListener("click", playInputAudio);
    elements.inputStopButton.addEventListener("click", stopInputSpeech);
    elements.inputTranscriptToggle.addEventListener("click", () => {
      inputTranscriptOpen = !inputTranscriptOpen;
      if (!inputTranscriptOpen) {
        inputTranslationOpen = false;
        inputGlossaryOpen = false;
      }
      renderInput();
    });
    elements.inputTranslationToggle.addEventListener("click", () => {
      inputTranslationOpen = !inputTranslationOpen;
      renderInput();
    });
    elements.inputGlossaryToggle.addEventListener("click", () => {
      inputGlossaryOpen = !inputGlossaryOpen;
      renderInput();
    });
    elements.inputAudioDoneButton.addEventListener("click", () =>
      toggleInputTask("audio"),
    );
    elements.inputReadingDoneButton.addEventListener("click", () =>
      toggleInputTask("reading"),
    );
    elements.dictationPlayButton.addEventListener("click", () =>
      playEssaySentence(currentDictationIndex),
    );
    elements.dictationCheckButton.addEventListener("click", () =>
      checkDictation(),
    );
    elements.dictationRevealButton.addEventListener("click", () =>
      checkDictation({ revealOnly: true }),
    );
    elements.dictationPrevButton.addEventListener("click", () =>
      moveDictation(-1),
    );
    elements.dictationNextButton.addEventListener("click", () =>
      moveDictation(1),
    );
    elements.dictationInput.addEventListener("input", saveDictationDraft);
    elements.dictationInput.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        checkDictation();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !elements.focusBoard.hidden) {
        closeFocusBoard();
      }
    });
  }

  function restoreTimer() {
    if (!state.timer || !state.timer.running) return;
    state.timer.remaining = Math.max(
      0,
      Math.ceil((state.timer.endAt - Date.now()) / 1000),
    );
    if (state.timer.remaining <= 0) {
      state.timer.running = false;
      state.timer.endAt = null;
      state.timer.remaining = 0;
      saveState();
    } else {
      ensureTimerInterval();
    }
  }

  function init() {
    cacheElements();
    state = loadState();
    state.activeTask = getFirstIncompleteTask().id;
    if (
      state.timer.taskId !== state.activeTask &&
      !state.timer.running
    ) {
      state.timer = {
        taskId: state.activeTask,
        remaining: TASK_DURATION,
        running: false,
        endAt: null,
      };
    }
    bindNavigation();
    bindActions();
    restoreTimer();
    renderToday();
    renderWords();
    renderErrors();
    renderInput();
    expressionTrack = state.selectedExpressionTrack;
    setExpressionTrack(expressionTrack);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.addEventListener?.("voiceschanged", () => {
        const voiceCount = window.speechSynthesis.getVoices().length;
        if (voiceCount > 0) {
          elements.essayVoiceStatus.textContent = `已检测到 ${voiceCount} 个系统语音；点击播放后才会发声。`;
        }
      });
    }
    elements.todayLabel.textContent = formatTodayLabel();
    if (initMiniMode()) {
      document.querySelectorAll(".nav-item").forEach((item) => {
        item.tabIndex = -1;
      });
    } else if (
      "serviceWorker" in navigator &&
      (window.location.protocol === "https:" ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1")
    ) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  init();
})();
