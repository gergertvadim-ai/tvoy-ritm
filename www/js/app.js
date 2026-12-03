(function () {
  const STORAGE_KEY = "tvoy_ritm_v3_state";

  function getMondayKey(date = new Date()) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function getTodayIso() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }

  function loadState() {
    const fallback = {
      gender: null,              // "male" | "female"
      goal: "comeback",          // "comeback" | "weight_loss" | "tone" | "strength"
      stage: 1,                  // 1 -> switches to 2 after 20 completed workouts
      stageWorkoutsCount: 0,
      nextWorkoutIdx: 0,
      restSeconds: 60,           // 30..180 step 30 (applies between all exercises)
      soundEnabled: true,
      weekKey: getMondayKey(),
      weeklyCompleted: 0,
      lastPhraseIdx: -1,
      history: [],               // { dateIso, dateDisplay, title, minutes, kcal, weekKey }
      measurements: []           // { id, date, weight, waist, hips, chest, shoulders }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = Object.assign({}, fallback, JSON.parse(raw));
      const curMonday = getMondayKey();
      if (parsed.weekKey !== curMonday) {
        parsed.weekKey = curMonday;
        parsed.weeklyCompleted = 0;
      }
      return parsed;
    } catch (e) {
      return fallback;
    }
  }

  let state = loadState();
  let welcomeTimer = null;
  let onboardingGender = null;
  let onboardingGoal = "comeback";

  let activeSession = null;
  let stepTimerInterval = null;
  let wakeLockSentinel = null;
  let audioCtx = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function applyTheme() {
    document.body.classList.toggle("theme-female", state.gender === "female");
  }

  // --- WEB AUDIO API SOUND ENGINE (Works in Android WebView & Browsers) ---
  function playTone(type = "tick") {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
      }
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = {
        start: [523.25, 659.25],          // C5 -> E5
        step: [587.33, 783.99],           // D5 -> G5
        restEnd: [659.25, 880],           // E5 -> A5
        finish: [523.25, 659.25, 783.99, 1046.5] // C major fanfare
      }[type] || [660];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.22, now + idx * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.19);
      });
    } catch (e) {}
  }

  // --- SCREEN WAKE LOCK (WebView + Browser keep awake during active workout) ---
  async function requestWakeLock() {
    try {
      if ("wakeLock" in navigator) {
        wakeLockSentinel = await navigator.wakeLock.request("screen");
      }
    } catch (e) {}
    // Fallback Android WebView keep-screen-on helper via subtle video/audio pulse if needed
    const keepVideo = document.getElementById("wakelock-video");
    if (keepVideo) {
      keepVideo.play().catch(() => {});
    }
  }

  function releaseWakeLock() {
    try {
      if (wakeLockSentinel) {
        wakeLockSentinel.release();
        wakeLockSentinel = null;
      }
    } catch (e) {}
    const keepVideo = document.getElementById("wakelock-video");
    if (keepVideo) {
      keepVideo.pause();
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && activeSession && !activeSession.paused) {
      requestWakeLock();
    }
  });

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(el => el.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");

    const tabScreens = ["screen-home", "screen-analytics", "screen-settings"];
    document.getElementById("bottom-tabbar").classList.toggle("hidden", !tabScreens.includes(id));

    document.querySelectorAll(".tabbar-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  // --- 1. WELCOME SCREEN ---
  function initWelcome() {
    const phrases = window.WELCOME_PHRASES || ["Твой ритм — твои правила!"];
    let idx = Math.floor(Math.random() * phrases.length);
    if (phrases.length > 1 && idx === state.lastPhraseIdx) {
      idx = (idx + 1) % phrases.length;
    }
    state.lastPhraseIdx = idx;
    saveState();

    document.getElementById("welcome-phrase-text").textContent = phrases[idx];
    showScreen("screen-welcome");

    clearTimeout(welcomeTimer);
    welcomeTimer = setTimeout(leaveWelcome, 2500);
  }

  window.leaveWelcome = function () {
    clearTimeout(welcomeTimer);
    if (!state.gender) {
      renderOnboardingGoals();
      showScreen("screen-onboarding");
    } else {
      renderHome();
      showScreen("screen-home");
    }
  };

  // --- 2. ONBOARDING (GENDER + GOAL) ---
  window.pickOnboardingGender = function (g) {
    onboardingGender = g;
    document.getElementById("onb-male").classList.toggle("selected", g === "male");
    document.getElementById("onb-female").classList.toggle("selected", g === "female");
    document.body.classList.toggle("theme-female", g === "female");
  };

  function renderOnboardingGoals() {
    const box = document.getElementById("onboarding-goals-list");
    box.innerHTML = window.USER_GOALS.map(goal => `
      <button class="option-card ${onboardingGoal === goal.id ? "selected" : ""}" onclick="pickOnboardingGoal('${goal.id}')">
        <div style="font-size:24px;">🎯</div>
        <div>
          <div style="font-size:15px;font-weight:800;">${goal.label}</div>
          <div class="muted-text" style="font-size:12px;">${goal.desc}</div>
        </div>
      </button>
    `).join("");
  }

  window.pickOnboardingGoal = function (goalId) {
    onboardingGoal = goalId;
    renderOnboardingGoals();
  };

  window.finishOnboarding = function () {
    if (!onboardingGender) {
      alert("Выберите, кто тренируется (Мужчина или Женщина).");
      return;
    }
    state.gender = onboardingGender;
    state.goal = onboardingGoal;
    state.stage = 1;
    state.stageWorkoutsCount = 0;
    state.nextWorkoutIdx = 0;
    state.weekKey = getMondayKey();
    state.weeklyCompleted = 0;
    saveState();
    applyTheme();
    renderHome();
    showScreen("screen-home");
  };

  // --- DURATION CALCULATION WITH UNIFORM REST INTERVAL ---
  function estimateWorkoutMinutes(workout) {
    const restSec = state.restSeconds || 60;
    let totalSec = 0;
    workout.steps.forEach((step, idx) => {
      if (step.mode === "timer") {
        totalSec += step.seconds * step.sets;
      } else {
        totalSec += 42 * step.sets; // ~42 sec per rep set
      }
      if (step.sets > 1) {
        totalSec += (step.sets - 1) * restSec;
      }
      // Перерыв между упражнениями (включая разминку)
      if (idx < workout.steps.length - 1) {
        totalSec += restSec;
      }
    });
    return Math.max(15, Math.round(totalSec / 60));
  }

  function getActiveWorkoutList() {
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const stageNum = state.stage === 2 && program.stages[2] ? 2 : 1;
    return program.stages[stageNum];
  }

  // --- 4. HOME SCREEN ---
  function ensureCurrentWeek() {
    const curMonday = getMondayKey();
    if (state.weekKey !== curMonday) {
      state.weekKey = curMonday;
      state.weeklyCompleted = 0;
      saveState();
    }
  }

  function renderHome() {
    ensureCurrentWeek();
    const workouts = getActiveWorkoutList();
    const workout = workouts[state.nextWorkoutIdx % workouts.length];
    const goalObj = window.USER_GOALS.find(g => g.id === state.goal) || window.USER_GOALS[0];

    // Weekly counter
    const count = state.weeklyCompleted;
    document.getElementById("week-counter-text").textContent = `На этой неделе: ${count} из 3`;
    let dotsHtml = "";
    for (let i = 1; i <= 3; i++) {
      const filled = count >= i;
      dotsHtml += `<div class="week-ring ${filled ? "filled" : ""}">${filled ? "✓" : i}</div>`;
    }
    document.getElementById("week-dots").innerHTML = dotsHtml;

    const badge = document.getElementById("plan-done-badge");
    if (count >= 3) {
      badge.classList.remove("hidden");
      badge.textContent = count === 3 ? "🔥 План недели выполнен! Ты красавчик" : `🔥 План недели выполнен (${count} из 3)`;
    } else {
      badge.classList.add("hidden");
    }

    const estMin = estimateWorkoutMinutes(workout);
    document.getElementById("home-stage-goal").textContent = `Этап ${state.stage} • ${goalObj.label}`;
    document.getElementById("home-workout-number").textContent = `Тренировка ${workout.index} из 3`;
    document.getElementById("home-workout-title").textContent = workout.title;
    document.getElementById("home-workout-duration").textContent = `⏱ ~${estMin} мин (отдых ${state.restSeconds}с)`;
    document.getElementById("home-workout-gear").textContent = `🎒 ${workout.gearSummary}`;
  }

  // --- GEAR PREP ---
  window.openGearPrep = function (customIdx = null, isPracticeOnly = false) {
    const workouts = getActiveWorkoutList();
    const idx = customIdx !== null ? customIdx : state.nextWorkoutIdx;
    const workout = workouts[idx % workouts.length];

    activeSession = {
      workoutIdx: idx % workouts.length,
      workout,
      isPracticeOnly,
      stepIdx: 0,
      currentSet: 1,
      isInterExerciseRest: false,
      isResting: false,
      paused: false,
      remainingSec: 0,
      totalSec: 0,
      startedAt: Date.now()
    };

    document.getElementById("prep-workout-title").textContent = `${workout.title} • ~${estimateWorkoutMinutes(workout)} мин`;
    document.getElementById("prep-gear-list").innerHTML = workout.gearList.map(g => `
      <div class="gear-item">
        <span style="font-size:22px;">${g.icon}</span>
        <span>${g.name}</span>
      </div>
    `).join("");

    showScreen("screen-prep");
  };

  // --- 5. PLAYER WITH UNIFORM REST, SOUNDS & WAKE LOCK ---
  window.beginWorkoutSession = function () {
    if (!activeSession) return;
    activeSession.startedAt = Date.now();
    playTone("start");
    requestWakeLock();
    setupCurrentStep();
    showScreen("screen-player");
  };

  function setupCurrentStep() {
    clearInterval(stepTimerInterval);
    if (!activeSession) return;

    const step = activeSession.workout.steps[activeSession.stepIdx];
    activeSession.isResting = false;
    activeSession.isInterExerciseRest = false;
    activeSession.paused = false;

    if (step.mode === "timer") {
      activeSession.remainingSec = step.seconds;
      activeSession.totalSec = step.seconds;
      startStepCountdown();
    } else {
      activeSession.remainingSec = 0;
      activeSession.totalSec = step.sets;
    }
    renderPlayer();
  }

  function startStepCountdown() {
    clearInterval(stepTimerInterval);
    stepTimerInterval = setInterval(() => {
      if (!activeSession || activeSession.paused) return;
      activeSession.remainingSec--;
      renderPlayerRing();
      if (activeSession.remainingSec <= 0) {
        clearInterval(stepTimerInterval);
        if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
        playTone(activeSession.isResting ? "restEnd" : "step");
        handleStepActionComplete();
      }
    }, 1000);
  }

  function renderPlayerRing() {
    if (!activeSession) return;
    const step = activeSession.workout.steps[activeSession.stepIdx];
    const circle = document.getElementById("player-ring-circle");
    const radius = 98;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = `${circumference}`;

    let fraction = 1;
    let bigText = "";
    let subText = "";

    if (activeSession.isResting) {
      fraction = activeSession.totalSec > 0 ? activeSession.remainingSec / activeSession.totalSec : 0;
      bigText = formatSec(activeSession.remainingSec);
      subText = activeSession.isInterExerciseRest
        ? "Перерыв между упражнениями"
        : `Отдых • далее подход ${activeSession.currentSet} из ${step.sets}`;
      circle.style.stroke = "#38bdf8";
    } else if (step.mode === "timer") {
      fraction = activeSession.totalSec > 0 ? activeSession.remainingSec / activeSession.totalSec : 0;
      bigText = formatSec(activeSession.remainingSec);
      subText = step.sets > 1 ? `Раунд ${activeSession.currentSet} из ${step.sets}` : step.repsText;
      circle.style.stroke = "var(--accent)";
    } else {
      fraction = step.sets > 0 ? activeSession.currentSet / step.sets : 1;
      bigText = `${activeSession.currentSet} / ${step.sets}`;
      subText = step.repsText;
      circle.style.stroke = "var(--accent)";
    }

    const offset = circumference * (1 - Math.max(0, Math.min(1, fraction)));
    circle.style.strokeDashoffset = `${offset}`;
    document.getElementById("ring-big-value").textContent = bigText;
    document.getElementById("ring-sub-label").textContent = subText;
  }

  function renderPlayer() {
    if (!activeSession) return;
    const steps = activeSession.workout.steps;
    const step = steps[activeSession.stepIdx];
    const nextStep = steps[activeSession.stepIdx + 1];

    document.getElementById("player-phase").textContent =
      `${step.phase} • Упражнение ${activeSession.stepIdx + 1} из ${steps.length}`;

    if (activeSession.isInterExerciseRest && nextStep) {
      document.getElementById("player-ex-name").textContent = `Перерыв • Далее: ${nextStep.name}`;
      document.getElementById("player-ex-gear").textContent = `Подготовь: ${nextStep.gear}`;
    } else if (activeSession.isResting) {
      document.getElementById("player-ex-name").textContent = `Отдых: ${step.name}`;
      document.getElementById("player-ex-gear").textContent = `Снаряжение: ${step.gear}`;
    } else {
      document.getElementById("player-ex-name").textContent = step.name;
      document.getElementById("player-ex-gear").textContent = `Снаряжение: ${step.gear}`;
    }

    // Rest tip banner
    const tipBox = document.getElementById("rest-tip-box");
    if (activeSession.isResting) {
      const tips = window.REST_TIPS || ["Сделай глоток воды и выдохни."];
      tipBox.textContent = "💧 " + tips[(activeSession.stepIdx + activeSession.currentSet) % tips.length];
      tipBox.classList.remove("hidden");
    } else {
      tipBox.classList.add("hidden");
    }

    const doneSetBtn = document.getElementById("btn-complete-set");
    if (activeSession.isResting) {
      doneSetBtn.textContent = "Пропустить перерыв →";
      doneSetBtn.classList.remove("hidden");
    } else if (step.mode === "reps") {
      doneSetBtn.textContent = activeSession.currentSet < step.sets
        ? `✓ Подход ${activeSession.currentSet} выполнен`
        : "✓ Упражнение выполнено";
      doneSetBtn.classList.remove("hidden");
    } else {
      doneSetBtn.classList.add("hidden");
    }

    const pauseBtn = document.getElementById("btn-pause");
    if (step.mode === "timer" || activeSession.isResting) {
      pauseBtn.disabled = false;
      pauseBtn.style.opacity = "1";
      pauseBtn.textContent = activeSession.paused ? "▶ Продолжить" : "⏸ Пауза";
    } else {
      pauseBtn.disabled = true;
      pauseBtn.style.opacity = "0.45";
      pauseBtn.textContent = "⏸ Пауза";
    }

    document.getElementById("player-next-name").textContent = nextStep
      ? `${nextStep.name} (${nextStep.repsText})`
      : "Финиш тренировки";

    renderPlayerRing();
  }

  window.togglePausePlayer = function () {
    if (!activeSession) return;
    activeSession.paused = !activeSession.paused;
    renderPlayer();
  };

  window.handleStepActionComplete = function () {
    if (!activeSession) return;
    clearInterval(stepTimerInterval);
    const steps = activeSession.workout.steps;
    const step = steps[activeSession.stepIdx];
    const restSec = state.restSeconds || 60;

    // Finishing inter-exercise rest -> move to next exercise
    if (activeSession.isInterExerciseRest) {
      activeSession.isInterExerciseRest = false;
      activeSession.isResting = false;
      playTone("step");
      advanceToNextExercise();
      return;
    }

    // Finishing intra-set rest -> continue current exercise
    if (activeSession.isResting) {
      activeSession.isResting = false;
      activeSession.paused = false;
      playTone("step");
      if (step.mode === "timer") {
        activeSession.remainingSec = step.seconds;
        activeSession.totalSec = step.seconds;
        startStepCountdown();
      }
      renderPlayer();
      return;
    }

    // More sets remaining in current exercise
    if (activeSession.currentSet < step.sets) {
      activeSession.currentSet++;
      playTone("step");
      activeSession.isResting = true;
      activeSession.paused = false;
      activeSession.remainingSec = restSec;
      activeSession.totalSec = restSec;
      startStepCountdown();
      renderPlayer();
      return;
    }

    // Exercise finished -> insert uniform rest break before next exercise (even after warm-up)
    if (activeSession.stepIdx + 1 < steps.length) {
      playTone("step");
      activeSession.isResting = true;
      activeSession.isInterExerciseRest = true;
      activeSession.paused = false;
      activeSession.remainingSec = restSec;
      activeSession.totalSec = restSec;
      startStepCountdown();
      renderPlayer();
    } else {
      completeWorkoutSession();
    }
  };

  window.skipCurrentExercise = function () {
    if (!activeSession) return;
    clearInterval(stepTimerInterval);
    if (activeSession.isInterExerciseRest) {
      activeSession.isInterExerciseRest = false;
      activeSession.isResting = false;
    }
    advanceToNextExercise();
  };

  function advanceToNextExercise() {
    if (!activeSession) return;
    if (activeSession.stepIdx + 1 < activeSession.workout.steps.length) {
      activeSession.stepIdx++;
      activeSession.currentSet = 1;
      setupCurrentStep();
    } else {
      completeWorkoutSession();
    }
  }

  window.abortWorkout = function () {
    if (!window.confirm("Прервать тренировку? Прогресс текущей сессии не засчитается.")) return;
    clearInterval(stepTimerInterval);
    releaseWakeLock();
    activeSession = null;
    renderHome();
    showScreen("screen-home");
  };

  function getLatestUserWeight() {
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const withWeight = state.measurements.find(m => m.weight && Number(m.weight) > 0);
    return withWeight ? Number(withWeight.weight) : program.defaultWeight;
  }

  function completeWorkoutSession() {
    clearInterval(stepTimerInterval);
    releaseWakeLock();
    playTone("finish");
    if (!activeSession) return;

    ensureCurrentWeek();
    const workouts = getActiveWorkoutList();
    const elapsedMin = Math.max(10, Math.round((Date.now() - activeSession.startedAt) / 60000));
    const calcMin = Math.max(elapsedMin, Math.round(estimateWorkoutMinutes(activeSession.workout) * 0.7));
    const userWeight = getLatestUserWeight();
    const met = activeSession.workout.met || 4.8;
    const kcal = Math.round(met * userWeight * (calcMin / 60));

    let justHitWeeklyGoal = false;
    let stageUpgraded = false;

    if (!activeSession.isPracticeOnly) {
      state.nextWorkoutIdx = (state.nextWorkoutIdx + 1) % workouts.length;
      state.weeklyCompleted += 1;
      state.stageWorkoutsCount = (state.stageWorkoutsCount || 0) + 1;

      if (state.weeklyCompleted === 3) {
        justHitWeeklyGoal = true;
      }
      // Switch to Stage 2 after 20 workouts (18-24 range)
      if (state.stage === 1 && state.stageWorkoutsCount >= 20) {
        state.stage = 2;
        state.nextWorkoutIdx = 0;
        stageUpgraded = true;
      }
    }

    const now = new Date();
    state.history.unshift({
      dateIso: getTodayIso(),
      dateDisplay: now.toLocaleDateString("ru-RU") + " " + now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
      title: activeSession.workout.title,
      minutes: elapsedMin,
      kcal,
      weekKey: state.weekKey
    });
    saveState();

    const updatedWorkouts = getActiveWorkoutList();
    const nextW = updatedWorkouts[state.nextWorkoutIdx % updatedWorkouts.length];

    document.getElementById("summary-time").textContent = `${elapsedMin} мин`;
    document.getElementById("summary-kcal").textContent = `~${kcal} ккал`;
    document.getElementById("summary-week").textContent = `${state.weeklyCompleted} из 3`;
    document.getElementById("summary-next").textContent = `Следующая: ${nextW.title}`;

    // "Красавчик" screen card on completing 3rd workout of the week
    const krasavchikBanner = document.getElementById("krasavchik-banner");
    krasavchikBanner.classList.toggle("hidden", !justHitWeeklyGoal);

    const stageBanner = document.getElementById("stage-upgrade-banner");
    stageBanner.classList.toggle("hidden", !stageUpgraded);

    activeSession = null;
    showScreen("screen-summary");
  }

  window.closeSummaryToHome = function () {
    renderHome();
    showScreen("screen-home");
  };

  // --- TECHNIQUE SVG & VIDEO MODAL ---
  window.openTechniqueModal = function () {
    if (!activeSession) return;
    const step = activeSession.workout.steps[activeSession.stepIdx];
    const media = window.EXERCISE_MEDIA[step.media] || window.EXERCISE_MEDIA.warmup_joints;
    document.getElementById("modal-ex-title").textContent = step.name;
    document.getElementById("modal-ex-gear").textContent = `${step.gear} • ${step.repsText}`;
    document.getElementById("modal-ex-tech").textContent = step.tech;
    document.getElementById("modal-svg-stage").innerHTML = media.svg;
    document.getElementById("modal-video-link").href = media.videoUrl;
    document.getElementById("technique-modal").classList.remove("hidden");
  };

  window.closeTechniqueModal = function () {
    document.getElementById("technique-modal").classList.add("hidden");
  };

  // --- ANALYTICS (CALENDAR, ACHIEVEMENTS + SHARE POSTER, CHARTS, MEASUREMENTS) ---
  function computeAnalyticsStats() {
    const totalWorkouts = state.history.length;
    const byWeek = {};
    state.history.forEach(item => {
      const wk = item.weekKey || getMondayKey(new Date(item.dateIso || Date.now()));
      byWeek[wk] = (byWeek[wk] || 0) + 1;
    });

    const weekKeys = Object.keys(byWeek).sort();
    let maxWorkoutsInAnyWeek = 0;
    let maxConsecutiveActiveWeeks = 0;
    let curStreak = 0;
    let prevMondayMs = null;

    weekKeys.forEach(wk => {
      const cnt = byWeek[wk];
      if (cnt > maxWorkoutsInAnyWeek) maxWorkoutsInAnyWeek = cnt;
      if (cnt >= 3) {
        const ms = new Date(wk + "T00:00:00").getTime();
        if (prevMondayMs !== null && Math.round((ms - prevMondayMs) / (7 * 86400000)) === 1) {
          curStreak++;
        } else {
          curStreak = 1;
        }
        prevMondayMs = ms;
        if (curStreak > maxConsecutiveActiveWeeks) maxConsecutiveActiveWeeks = curStreak;
      } else {
        curStreak = 0;
        prevMondayMs = null;
      }
    });

    return { totalWorkouts, maxWorkoutsInAnyWeek, maxConsecutiveActiveWeeks };
  }

  function renderCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    document.getElementById("calendar-month-title").textContent = `${monthNames[month]} ${year}`;

    const trainedDates = new Set(state.history.map(h => h.dateIso));
    const todayIso = getTodayIso();

    const firstDay = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
    const startOffset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const heads = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(d => `<div class="cal-head">${d}</div>`).join("");
    let cells = "";
    for (let i = 0; i < startOffset; i++) {
      cells += `<div class="cal-day empty"></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const isTrained = trainedDates.has(iso);
      const isToday = iso === todayIso;
      cells += `<div class="cal-day ${isTrained ? "trained" : ""} ${isToday ? "today" : ""}">${d}</div>`;
    }
    document.getElementById("calendar-grid").innerHTML = heads + cells;
  }

  function renderAchievements() {
    const stats = computeAnalyticsStats();
    const grid = document.getElementById("achievements-grid");
    grid.innerHTML = window.ACHIEVEMENTS_DEF.map(ach => {
      const unlocked = ach.check(stats);
      return `
        <button class="ach-item ${unlocked ? "unlocked" : ""}" style="--ach-color:${ach.badgeColor}" onclick="openAchievementModal('${ach.id}')">
          <div class="ach-circle">${ach.icon}</div>
          <div class="ach-title">${ach.title}</div>
        </button>
      `;
    }).join("");
  }

  let currentShareDataUrl = null;
  let currentShareAch = null;

  window.openAchievementModal = function (achId) {
    const ach = window.ACHIEVEMENTS_DEF.find(a => a.id === achId);
    if (!ach) return;
    const stats = computeAnalyticsStats();
    const unlocked = ach.check(stats);
    currentShareAch = ach;

    document.getElementById("ach-modal-title").textContent = ach.title;
    document.getElementById("ach-modal-sub").textContent = unlocked
      ? `Открыто! ${ach.subtitle}`
      : `Пока закрыто: ${ach.subtitle}`;

    currentShareDataUrl = window.generateAchievementPosterDataUrl(ach, stats.totalWorkouts);
    document.getElementById("ach-poster-preview").src = currentShareDataUrl;
    document.getElementById("ach-share-actions").classList.toggle("hidden", !unlocked);
    document.getElementById("ach-modal").classList.remove("hidden");
  };

  window.closeAchievementModal = function () {
    document.getElementById("ach-modal").classList.add("hidden");
  };

  window.downloadAchievementPoster = function () {
    if (!currentShareDataUrl || !currentShareAch) return;
    const link = document.createElement("a");
    link.href = currentShareDataUrl;
    link.download = `tvoy-ritm-${currentShareAch.id}.png`;
    link.click();
  };

  window.shareAchievementPoster = async function () {
    if (!currentShareDataUrl || !currentShareAch) return;
    try {
      const res = await fetch(currentShareDataUrl);
      const blob = await res.blob();
      const file = new File([blob], `tvoy-ritm-${currentShareAch.id}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "ТВОЙ РИТМ",
          text: currentShareAch.sharePhrase,
          files: [file]
        });
        return;
      }
    } catch (e) {}
    downloadAchievementPoster();
  };

  function renderMeasurementFormAndCharts() {
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const fields = program.measurementFields;

    // Form inputs tailored to Male/Female
    const formContainer = document.getElementById("dynamic-measurements-inputs");
    formContainer.innerHTML = fields.map(f => `
      <div class="field">
        <label>${f.label} (${f.unit})</label>
        <input type="number" step="${f.step}" id="meas-input-${f.key}" placeholder="${f.placeholder}" />
      </div>
    `).join("");

    // Individual pretty SVG line charts per metric
    const chartsContainer = document.getElementById("charts-container");
    const chronological = [...state.measurements].reverse();

    chartsContainer.innerHTML = fields.map(f => {
      const pts = chronological.filter(m => m[f.key] !== undefined && m[f.key] !== "" && !isNaN(Number(m[f.key])));
      if (!pts.length) {
        return `
          <div class="chart-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:14px;font-weight:800;">${f.label} (${f.unit})</span>
              <span class="muted-text" style="font-size:12px;">Нет данных</span>
            </div>
          </div>
        `;
      }

      const values = pts.map(p => Number(p[f.key]));
      const latest = values[values.length - 1];
      const first = values[0];
      const diff = (latest - first).toFixed(1);
      const diffText = pts.length > 1 ? `${Number(diff) > 0 ? "+" : ""}${diff} ${f.unit}` : "Первый замер";

      const minV = Math.min(...values);
      const maxV = Math.max(...values);
      const span = maxV - minV || 1;
      const w = 300;
      const h = 84;
      const padX = 14;
      const padY = 16;

      const coords = values.map((v, i) => {
        const x = pts.length === 1 ? w / 2 : padX + (i / (pts.length - 1)) * (w - padX * 2);
        const y = pts.length === 1 ? h / 2 : h - padY - ((v - minV) / span) * (h - padY * 2);
        return { x, y, v, date: pts[i].date };
      });

      const polyline = coords.map(c => `${c.x},${c.y}`).join(" ");
      const area = `${coords[0].x},${h} ${polyline} ${coords[coords.length - 1].x},${h}`;
      const gradId = `grad-${f.key}`;

      return `
        <div class="chart-card">
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
            <span style="font-size:15px;font-weight:800;">${f.label}</span>
            <div>
              <span style="font-size:18px;font-weight:800;color:var(--accent);">${latest} ${f.unit}</span>
              <span class="muted-text" style="font-size:12px;margin-left:6px;">(${diffText})</span>
            </div>
          </div>
          <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:84px;overflow:visible;">
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
            </defs>
            ${coords.length > 1 ? `<polygon points="${area}" fill="url(#${gradId})" />` : ""}
            ${coords.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polyline}" />` : ""}
            ${coords.map(c => `<circle cx="${c.x}" cy="${c.y}" r="4.5" fill="var(--accent)" stroke="#141416" stroke-width="2" />`).join("")}
          </svg>
        </div>
      `;
    }).join("");

    // Table history
    const headRow = `<tr><th>Дата</th>${fields.map(f => `<th>${f.label}</th>`).join("")}<th></th></tr>`;
    document.getElementById("measurements-thead").innerHTML = headRow;

    const tbody = document.getElementById("measurements-tbody");
    if (!state.measurements.length) {
      tbody.innerHTML = `<tr><td colspan="${fields.length + 2}" style="color:var(--muted);text-align:center;">Замеров пока нет</td></tr>`;
    } else {
      tbody.innerHTML = state.measurements.map(m => `
        <tr>
          <td>${m.date}</td>
          ${fields.map(f => `<td>${m[f.key] ? m[f.key] + " " + f.unit : "—"}</td>`).join("")}
          <td><button class="btn-ghost" style="color:var(--danger);padding:0 4px;" onclick="deleteMeasurement(${m.id})">✕</button></td>
        </tr>
      `).join("");
    }
  }

  window.saveMeasurement = function () {
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const date = document.getElementById("mDate").value || getTodayIso();
    const entry = { id: Date.now(), date };
    let hasValue = false;

    program.measurementFields.forEach(f => {
      const val = document.getElementById(`meas-input-${f.key}`).value;
      if (val !== "") {
        entry[f.key] = val;
        hasValue = true;
      }
    });

    if (!hasValue) {
      alert("Введите хотя бы один показатель.");
      return;
    }

    state.measurements.unshift(entry);
    saveState();
    renderMeasurementFormAndCharts();
  };

  window.deleteMeasurement = function (id) {
    state.measurements = state.measurements.filter(m => m.id !== id);
    saveState();
    renderMeasurementFormAndCharts();
  };

  function renderAnalytics() {
    renderCalendar();
    renderAchievements();
    renderMeasurementFormAndCharts();
  }

  // --- SETTINGS (GENDER, GOAL, REST 30..180s, STAGE, LOCAL BACKUP EXPORT/IMPORT) ---
  function renderSettings() {
    document.getElementById("set-gender-male").classList.toggle("selected", state.gender === "male");
    document.getElementById("set-gender-female").classList.toggle("selected", state.gender === "female");

    const goalSelect = document.getElementById("set-goal-select");
    goalSelect.innerHTML = window.USER_GOALS.map(g =>
      `<option value="${g.id}" ${state.goal === g.id ? "selected" : ""}>${g.label}</option>`
    ).join("");

    document.getElementById("rest-interval-label").textContent = formatSec(state.restSeconds);
    document.getElementById("sound-toggle-btn").textContent = state.soundEnabled ? "🔊 Звук: Вкл" : "🔇 Звук: Выкл";
    document.getElementById("stage-status-text").textContent = `Этап ${state.stage} (выполнено в этапе: ${state.stageWorkoutsCount || 0} из 20)`;

    const workouts = getActiveWorkoutList();
    document.getElementById("all-workouts-list").innerHTML = workouts.map((w, idx) => `
      <div class="card-elevated" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div>
          <div style="font-size:14px;font-weight:700;">${w.title}</div>
          <div style="font-size:12px;color:var(--muted);">~${estimateWorkoutMinutes(w)} мин</div>
        </div>
        <button class="btn-secondary" onclick="openGearPrep(${idx}, true)">Открыть</button>
      </div>
    `).join("");
  }

  window.changeGenderInSettings = function (newGender) {
    if (state.gender === newGender) return;
    if (!window.confirm("Программа сменится, очередь и прогресс начнутся заново. Продолжить?")) return;
    state.gender = newGender;
    state.stage = 1;
    state.stageWorkoutsCount = 0;
    state.nextWorkoutIdx = 0;
    state.weekKey = getMondayKey();
    state.weeklyCompleted = 0;
    saveState();
    applyTheme();
    renderSettings();
    renderHome();
  };

  window.changeGoalInSettings = function (newGoal) {
    if (state.goal === newGoal) return;
    if (!window.confirm("Сменить цель? Этап сбросится на Этап 1, а программа обновится.")) {
      renderSettings();
      return;
    }
    state.goal = newGoal;
    state.stage = 1;
    state.stageWorkoutsCount = 0;
    state.nextWorkoutIdx = 0;
    saveState();
    renderSettings();
    renderHome();
  };

  window.adjustRestInterval = function (delta) {
    const next = Math.min(180, Math.max(30, (state.restSeconds || 60) + delta));
    state.restSeconds = next;
    saveState();
    renderSettings();
  };

  window.toggleSoundSetting = function () {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    if (state.soundEnabled) playTone("step");
    renderSettings();
  };

  window.toggleStageManually = function () {
    state.stage = state.stage === 1 ? 2 : 1;
    state.nextWorkoutIdx = 0;
    saveState();
    renderSettings();
    renderHome();
  };

  window.toggleAllWorkoutsList = function () {
    document.getElementById("all-workouts-wrapper").classList.toggle("hidden");
  };

  // Anonymous offline backup export / import (152-FZ safe, zero auth)
  window.exportBackupFile = function () {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tvoy-ritm-backup-${getTodayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  window.importBackupFile = function (event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const imported = JSON.parse(e.target.result);
        if (!imported.gender) throw new Error("Invalid backup");
        state = Object.assign({}, state, imported);
        saveState();
        applyTheme();
        renderSettings();
        renderHome();
        alert("Резервная копия успешно восстановлена!");
      } catch (err) {
        alert("Не удалось прочитать файл резервной копии.");
      }
    };
    reader.readAsText(file);
  };

  window.openTab = function (screenId) {
    if (screenId === "screen-home") renderHome();
    if (screenId === "screen-analytics") renderAnalytics();
    if (screenId === "screen-settings") renderSettings();
    showScreen(screenId);
  };

  function formatSec(sec) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  // Boot
  document.getElementById("mDate").value = getTodayIso();
  applyTheme();
  initWelcome();
})();
