(function () {
  const profile = window.RITM_PROFILE || {
    userName: 'Атлет',
    welcomeSlogan: 'Это Твой ритм',
    welcomeSubtitle: 'Персональная система тренировок.',
    defaultLevel: 'experienced',
    defaultGoal: 'toning_strength',
    inventory: ['dumbbells_3_10', 'barbell', 'jump_rope', 'band', 'ankle_weights_1'],
    guiltyPleasure: {
      name: 'торт «Наполеон»',
      unitNominative: 'кусок «Наполеона»',
      unitGenitive: 'куска «Наполеона»',
      unitPlural: 'кусков «Наполеона»',
      kcalPerUnit: 430,
      emoji: '🍰'
    },
    restPhrases: {
      beforeFirstSet: ['Проверь схему перед стартом и включайся в работу.'],
      betweenSets: ['Хороший темп! Восстанови дыхание — осталось {remaining} {setsWord}.'],
      beforeNextExercise: ['«{prevExercise}» выполнено! Дальше — «{nextExercise}».']
    }
  };

  const catalog = window.RitmCatalog;
  const cloud = window.RitmCloud;

  const GOAL_LABELS = {
    toning_strength: 'Тонус и сила',
    strength_base: 'Силовая база',
    fat_burn: 'Выносливость и жиросжигание'
  };

  let state = {
    onboardingCompleted: false,
    goal: profile.defaultGoal || 'toning_strength',
    stage: 1,
    level: profile.defaultLevel || 'experienced',
    dayIndex: 0,
    history: [],
    measurements: [],
    settings: {
      restSec: 60,
      wakeLock: true,
      soundEnabled: true,
      soundTheme: 'kinetic_chord'
    },
    updatedAt: null
  };

  let tempOnboarding = {
    level: state.level,
    goal: state.goal
  };

  let exercisesExpanded = false;
  let calendarCursor = new Date();
  let wakeLockSentinel = null;
  let audioCtx = null;

  let player = {
    active: false,
    mode: 'workout',
    paused: false,
    phase: 'prepare',
    exercises: [],
    exIndex: 0,
    setIndex: 1,
    totalSets: 3,
    secondsLeft: 0,
    timerId: null,
    svgPhase: 0,
    svgAutoplay: true,
    svgAutoId: null
  };

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  }

  function pluralize(n, one, few, many) {
    const abs = Math.abs(n) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return '';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function setFeedback(msg) {
    const el = document.getElementById('settings-action-feedback');
    if (el) el.textContent = msg;
  }

  // Автоматический подбор этапа и тренировочного дня по цели и уровню
  function autoSelectProgram(goal, level) {
    let stage = 1;
    let dayIndex = 0;

    if (goal === 'strength_base') {
      stage = level === 'beginner' ? 1 : 2;
      dayIndex = 1;
    } else if (goal === 'fat_burn') {
      stage = level === 'expert' ? 3 : 2;
      dayIndex = 0;
    } else {
      stage = level === 'expert' ? 2 : 1;
      dayIndex = 0;
    }

    return { stage, dayIndex };
  }

  // --- ЗВУК ---
  function playSignal(themeOverride) {
    if (!state.settings.soundEnabled && !themeOverride) return;
    const theme = themeOverride || state.settings.soundTheme || 'kinetic_chord';

    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const playTone = (freq, startOffset, duration, type = 'triangle', peakGain = 0.22) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      if (theme === 'kinetic_chord') {
        playTone(329.63, 0.00, 0.22, 'triangle', 0.2);
        playTone(415.30, 0.08, 0.24, 'triangle', 0.2);
        playTone(493.88, 0.16, 0.26, 'triangle', 0.22);
        playTone(659.25, 0.24, 0.42, 'sine', 0.26);
      } else if (theme === 'arena_gong') {
        playTone(196.00, 0.00, 0.65, 'sine', 0.3);
        playTone(392.00, 0.00, 0.55, 'triangle', 0.16);
        playTone(587.33, 0.02, 0.40, 'sine', 0.12);
      } else if (theme === 'double_pulse') {
        playTone(523.25, 0.00, 0.14, 'sawtooth', 0.14);
        playTone(783.99, 0.00, 0.14, 'sine', 0.2);
        playTone(523.25, 0.20, 0.18, 'sawtooth', 0.16);
        playTone(1046.50, 0.20, 0.30, 'sine', 0.24);
      } else if (theme === 'cyber_rise') {
        [330, 440, 554.37, 659.25, 880].forEach((f, idx) => {
          playTone(f, idx * 0.065, 0.22, 'triangle', 0.18);
        });
      } else {
        playTone(880, 0.00, 0.16, 'sine', 0.22);
        playTone(880, 0.22, 0.22, 'sine', 0.22);
      }
    } catch (e) {
      console.warn('Audio error:', e);
    }
  }

  // --- WAKE LOCK ---
  async function updateWakeLock(shouldKeepAwake) {
    if (!('wakeLock' in navigator)) return;
    try {
      if (shouldKeepAwake && state.settings.wakeLock) {
        if (!wakeLockSentinel) {
          wakeLockSentinel = await navigator.wakeLock.request('screen');
          wakeLockSentinel.addEventListener('release', () => {
            wakeLockSentinel = null;
          });
        }
      } else if (wakeLockSentinel) {
        await wakeLockSentinel.release();
        wakeLockSentinel = null;
      }
    } catch (e) {
      console.warn('WakeLock unavailable:', e);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && player.active) {
      updateWakeLock(true);
    }
  });

  // --- ЛОКАЛЬНОЕ И ОБЛАЧНОЕ ХРАНЕНИЕ ---
  function loadLocalState() {
    try {
      const raw = localStorage.getItem(cloud.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          ...state,
          ...parsed,
          settings: { ...state.settings, ...(parsed.settings || {}) }
        };
      }
    } catch (e) {
      console.warn('Local state parse failed:', e);
    }
  }

  async function saveState(syncRemote = true, showManualStatus = false) {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(cloud.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    if (syncRemote && cloud) {
      setCloudStatus('Синхронизация...', false);
      const res = await cloud.pushToCloud(state);
      if (res.status === 'synced') {
        setCloudStatus('Облако синхронизировано', true);
        if (showManualStatus) setFeedback('Данные успешно сохранены в облачный сейф Supabase.');
      } else if (res.status === 'offline') {
        setCloudStatus('Локально', false);
        if (showManualStatus) setFeedback('Облако не настроено, сохранено только на устройстве.');
      } else {
        setCloudStatus('Ошибка облака', false);
        if (showManualStatus) {
          setFeedback(`Не удалось отправить в облако (${res.message || res.code || 'проверьте таблицу ritm_saves и RLS'}).`);
        }
      }
    } else if (showManualStatus) {
      setFeedback('Сохранено локально.');
    }
  }

  function setCloudStatus(text, isSynced) {
    const badge = document.getElementById('cloud-badge');
    if (badge) {
      badge.textContent = (isSynced ? '● ' : '○ ') + text;
      badge.classList.toggle('synced', Boolean(isSynced));
    }
  }

  async function initCloudSync() {
    if (!cloud) return;
    const cfg = cloud.getConfig();
    const tokenInfo = document.getElementById('settings-token-info');
    if (tokenInfo) {
      tokenInfo.textContent = cfg.enabled
        ? `Ключ сейфа: ${cfg.token}`
        : 'Облачный сейф не настроен';
    }

    if (!cfg.enabled) {
      setCloudStatus('Локально', false);
      return;
    }

    const remote = await cloud.pullFromCloud();
    if (remote.status === 'ok' && remote.payload) {
      const remoteDate = remote.payload.updatedAt ? new Date(remote.payload.updatedAt).getTime() : 0;
      const localDate = state.updatedAt ? new Date(state.updatedAt).getTime() : 0;

      if (!state.updatedAt || remoteDate > localDate) {
        state = {
          ...state,
          ...remote.payload,
          settings: { ...state.settings, ...(remote.payload.settings || {}) }
        };
        localStorage.setItem(cloud.STORAGE_KEY, JSON.stringify(state));
        renderAll();
      }
      setCloudStatus('Облако синхронизировано', true);
    } else if (remote.status === 'empty') {
      await saveState(true, false);
    } else {
      setCloudStatus('Оффлайн', false);
    }
  }

  // Надёжный экспорт JSON в WebView / браузере
  function exportJsonBackup() {
    const jsonStr = JSON.stringify(state, null, 2);
    const filename = `tvoy-ritm-${profile.id || 'backup'}-${todayIso()}.json`;

    try {
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setFeedback(`Файл ${filename} сформирован для скачивания.`);
    } catch (e) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(jsonStr).then(() => {
          setFeedback('Скачивание в WebView ограничено — JSON скопирован в буфер обмена.');
        }).catch(() => {
          setFeedback('Не удалось выгрузить файл в этом WebView.');
        });
      }
    }
  }

  // --- ПРОГРАММА ТРЕНИРОВКИ ---
  function getCurrentWorkoutData() {
    const stageObj = catalog.STAGE_PROGRAMS[state.stage] || catalog.STAGE_PROGRAMS[1];
    const dayObj = stageObj.days[state.dayIndex % stageObj.days.length];
    const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;

    const resolvedExercises = dayObj.exercises
      .map((id) => catalog.resolveExerciseForInventory(id, profile.inventory))
      .filter(Boolean);

    const gearSet = new Set();
    resolvedExercises.forEach((ex) => {
      ex.gear.forEach((g) => {
        if (catalog.GEAR_LABELS[g]) gearSet.add(catalog.GEAR_LABELS[g]);
      });
    });

    const goalMult = state.goal === 'fat_burn' ? 1.15 : 1.0;
    const estKcal = Math.round(resolvedExercises.length * lvlCfg.kcalPerExercise * goalMult);
    const estDurationMin = Math.round(resolvedExercises.length * (lvlCfg.sets * 1.45));

    return {
      stageObj,
      dayObj,
      lvlCfg,
      exercises: resolvedExercises,
      gearList: gearSet.size ? Array.from(gearSet) : ['Свой вес'],
      estKcal,
      estDurationMin
    };
  }

  function renderWorkoutTab() {
    const data = getCurrentWorkoutData();
    const goalLabel = GOAL_LABELS[state.goal] || GOAL_LABELS.toning_strength;

    document.getElementById('workout-program-meta').textContent =
      `ЭТАП ${state.stage} · ${data.lvlCfg.label.toUpperCase()} · ${goalLabel.toUpperCase()}`;
    document.getElementById('workout-title').textContent = data.dayObj.title;

    document.getElementById('workout-muscles').innerHTML = data.dayObj.musclesSummary
      .map((m) => `<span class="tag-chip">${m}</span>`)
      .join('');

    document.getElementById('workout-gear').innerHTML = data.gearList
      .map((g) => `<span class="gear-chip">${g}</span>`)
      .join('');

    document.getElementById('metric-exercises').textContent = data.exercises.length;
    document.getElementById('metric-duration').textContent = `~${data.estDurationMin} мин`;
    document.getElementById('metric-kcal').textContent = `~${data.estKcal}`;

    const toggleBtn = document.getElementById('btn-toggle-exercises');
    const listEl = document.getElementById('exercise-preview-list');
    toggleBtn.textContent = exercisesExpanded ? '🙈 Скрыть упражнения' : '👁 Смотреть упражнения';
    listEl.classList.toggle('hidden', !exercisesExpanded);

    listEl.innerHTML = data.exercises
      .map((ex, idx) => `
        <div class="exercise-row" data-ex-id="${ex.id}">
          <div class="exercise-row-main">
            <div class="exercise-row-title">${idx + 1}. ${ex.name}</div>
            <div class="exercise-row-sub">${data.lvlCfg.sets} подх. · ${data.lvlCfg.reps}</div>
            <div class="exercise-row-muscles">Мышцы: ${ex.muscles.join(', ')}</div>
          </div>
          <span class="btn-ghost-sm">Схема</span>
        </div>
      `)
      .join('');

    listEl.querySelectorAll('.exercise-row').forEach((row) => {
      row.addEventListener('click', () => {
        const ex = catalog.EXERCISES[row.dataset.exId];
        if (ex) openExerciseModal(ex);
      });
    });

    const progSummary = document.getElementById('settings-program-summary');
    if (progSummary) {
      progSummary.textContent = `Текущий подбор: Этап ${state.stage} · ${data.lvlCfg.label} · ${goalLabel}`;
    }
  }

  // --- ДОСТИЖЕНИЯ И ШЕРИНГ ---
  function getAchievementsList() {
    const totalWorkouts = state.history.length;
    const totalKcal = state.history.reduce((sum, item) => sum + (Number(item.kcal) || 0), 0);
    const gp = profile.guiltyPleasure || { kcalPerUnit: 430, unitNominative: 'кусок «Наполеона»' };
    const pieces = totalKcal / (gp.kcalPerUnit || 430);

    return [
      {
        id: 'first_step',
        title: 'Первый шаг',
        desc: 'Выполнить первую тренировку в своём ритме',
        unlocked: totalWorkouts >= 1,
        shareText: `${profile.userName} выполнил первую тренировку в приложении «ТВОЙ РИТМ»! Старт дан 💪`
      },
      {
        id: 'three_pack',
        title: 'В ритме недели',
        desc: 'Завершить 3 тренировки',
        unlocked: totalWorkouts >= 3,
        shareText: `Уже ${totalWorkouts} тренировки в «ТВОЙ РИТМ»! Движение закрепляется в привычке 🔥`
      },
      {
        id: 'napoleon_hunter',
        title: 'Сладкий баланс',
        desc: `Сжечь эквивалент хотя бы 1 ${gp.unitGenitive || 'куска «Наполеона»'}`,
        unlocked: pieces >= 1,
        shareText: `В «ТВОЙ РИТМ» сожжено ${totalKcal} ккал — это уже ${pieces.toFixed(1).replace('.', ',')} ${gp.unitGenitive || 'куска «Наполеона»'}! 🍰⚡`
      },
      {
        id: 'stage_explorer',
        title: 'Новые горизонты',
        desc: 'Дойти до 2-го или 3-го этапа программы',
        unlocked: state.stage >= 2 || totalWorkouts >= 6,
        shareText: `Прогрессирую в «ТВОЙ РИТМ»: уже Этап ${state.stage} (${catalog.LEVEL_CONFIGS[state.level]?.label || 'Опытный'})! 🚀`
      }
    ];
  }

  async function shareAchievement(ach) {
    const text = ach.shareText;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'ТВОЙ РИТМ · Достижение',
          text
        });
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        alert(`Текст достижения скопирован — можно вставить в соцсети или мессенджер:\n\n${text}`);
        return;
      }
    } catch (e) {
      console.warn('Clipboard error:', e);
    }
    prompt('Скопируй текст для публикации:', text);
  }

  function renderAchievements() {
    const list = document.getElementById('achievements-list');
    const counter = document.getElementById('achievements-counter');
    if (!list || !counter) return;

    const items = getAchievementsList();
    const unlockedCount = items.filter((i) => i.unlocked).length;
    counter.textContent = `${unlockedCount} / ${items.length}`;

    list.innerHTML = items.map((ach, idx) => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; background:var(--bg-elevated); border:1px solid ${ach.unlocked ? 'var(--border-accent)' : 'var(--border-subtle)'}; border-radius:12px; padding:11px 12px; opacity:${ach.unlocked ? '1' : '0.65'};">
        <div>
          <div style="font-size:14px; font-weight:800; color:${ach.unlocked ? 'var(--accent-lime)' : 'var(--text-primary)'};">
            ${ach.unlocked ? '🏆' : '🔒'} ${ach.title}
          </div>
          <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${ach.desc}</div>
        </div>
        <button class="btn-ghost-sm btn-share-ach" data-ach-idx="${idx}" type="button">
          Поделиться
        </button>
      </div>
    `).join('');

    list.querySelectorAll('.btn-share-ach').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ach = items[Number(btn.dataset.achIdx)];
        if (ach) shareAchievement(ach);
      });
    });
  }

  // --- МОДАЛЬНОЕ ОКНО СХЕМЫ ---
  let activeModalExercise = null;
  let activeModalPhase = 0;

  function openExerciseModal(ex) {
    activeModalExercise = ex;
    activeModalPhase = 0;
    document.getElementById('modal-ex-title').textContent = ex.name;
    document.getElementById('modal-ex-muscles').textContent = ex.muscles.join(', ');
    document.getElementById('modal-ex-tips').textContent = ex.tips;
    document.getElementById('modal-rutube-btn').href = ex.rutubeUrl || 'https://rutube.ru';
    renderModalPhase();
    document.getElementById('modal-exercise').classList.remove('hidden');
  }

  function renderModalPhase() {
    if (!activeModalExercise) return;
    const phaseObj = activeModalExercise.phases[activeModalPhase] || activeModalExercise.phases[0];
    document.getElementById('modal-svg-stage').innerHTML = phaseObj.svg;
    document.getElementById('modal-phase-desc').textContent = phaseObj.caption;

    document.querySelectorAll('.modal-phase-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.mphase) === activeModalPhase);
    });
  }

  // --- ФРАЗЫ НА ПЕРЕРЫВАХ ---
  function buildCoachPhrase(contextType) {
    const phrases = profile.restPhrases || {};
    const curEx = player.exercises[player.exIndex];
    const prevEx = player.exIndex > 0 ? player.exercises[player.exIndex - 1] : null;
    const remaining = Math.max(1, player.totalSets - player.setIndex + 1);
    const setsWord = pluralize(remaining, 'подход', 'подхода', 'подходов');

    let template = '';
    if (contextType === 'beforeFirstSet') {
      template = pickRandom(phrases.beforeFirstSet);
    } else if (contextType === 'beforeNextExercise' && prevEx && curEx) {
      template = pickRandom(phrases.beforeNextExercise);
    } else {
      template = pickRandom(phrases.betweenSets);
    }

    return template
      .replace(/\{currentExercise\}/g, curEx ? curEx.name : '')
      .replace(/\{prevExercise\}/g, prevEx ? prevEx.name : '')
      .replace(/\{nextExercise\}/g, curEx ? curEx.name : '')
      .replace(/\{remaining\}/g, String(remaining))
      .replace(/\{setsWord\}/g, setsWord);
  }

  // --- ПЛЕЕР ---
  function startSession(mode) {
    clearInterval(player.timerId);
    clearInterval(player.svgAutoId);

    const workoutData = getCurrentWorkoutData();
    player.active = true;
    player.mode = mode;
    player.paused = false;
    player.exIndex = 0;
    player.setIndex = 1;
    player.svgPhase = 0;
    player.svgAutoplay = true;

    if (mode === 'warmup') {
      player.exercises = catalog.WARMUP_STEPS;
      player.totalSets = 1;
      player.phase = 'work';
      player.secondsLeft = player.exercises[0].durationSec;
    } else {
      player.exercises = workoutData.exercises;
      player.totalSets = workoutData.lvlCfg.sets;
      player.phase = 'prepare';
      player.secondsLeft = 20;
    }

    document.getElementById('player-overlay').classList.remove('hidden');
    document.getElementById('player-mode-badge').textContent =
      mode === 'warmup' ? 'РАЗМИНКА' : `ЭТАП ${state.stage} · ${workoutData.lvlCfg.label.toUpperCase()}`;

    updateWakeLock(true);
    playSignal();
    startSvgAutoplay();
    renderPlayer();
    startPlayerTimer();
  }

  function startSvgAutoplay() {
    clearInterval(player.svgAutoId);
    player.svgAutoId = setInterval(() => {
      if (!player.active || player.paused || !player.svgAutoplay) return;
      player.svgPhase = (player.svgPhase + 1) % 3;
      renderPlayerSvg();
    }, 1700);
  }

  function startPlayerTimer() {
    clearInterval(player.timerId);
    player.timerId = setInterval(() => {
      if (!player.active || player.paused) return;

      if (player.mode === 'warmup') {
        player.secondsLeft -= 1;
        if (player.secondsLeft <= 0) {
          playSignal();
          advanceStep();
          return;
        }
      } else if (player.phase === 'prepare' || player.phase === 'rest') {
        player.secondsLeft -= 1;
        if (player.secondsLeft <= 0) {
          playSignal();
          beginWorkSet();
          return;
        }
      }

      document.getElementById('player-timer-display').textContent = formatTime(player.secondsLeft);
    }, 1000);
  }

  function beginWorkSet() {
    player.phase = 'work';
    player.svgPhase = 0;
    renderPlayer();
  }

  function advanceStep() {
    if (player.mode === 'warmup') {
      if (player.exIndex + 1 < player.exercises.length) {
        player.exIndex += 1;
        player.secondsLeft = player.exercises[player.exIndex].durationSec;
        player.svgPhase = 0;
        renderPlayer();
      } else {
        finishSession(false);
      }
      return;
    }

    if (player.phase === 'prepare') {
      playSignal();
      beginWorkSet();
      return;
    }

    if (player.phase === 'work') {
      playSignal();
      const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;
      const restDuration = Math.max(15, Math.round(state.settings.restSec * lvlCfg.restMultiplier));

      if (player.setIndex < player.totalSets) {
        player.setIndex += 1;
        player.phase = 'rest';
        player.secondsLeft = restDuration;
        renderPlayer('betweenSets');
      } else if (player.exIndex + 1 < player.exercises.length) {
        player.exIndex += 1;
        player.setIndex = 1;
        player.phase = 'prepare';
        player.secondsLeft = restDuration;
        player.svgPhase = 0;
        renderPlayer('beforeNextExercise');
      } else {
        finishSession(true);
      }
      return;
    }

    if (player.phase === 'rest') {
      playSignal();
      beginWorkSet();
    }
  }

  function renderPlayerSvg() {
    const curEx = player.exercises[player.exIndex];
    if (!curEx || !curEx.phases) return;
    const phaseObj = curEx.phases[player.svgPhase] || curEx.phases[0];
    document.getElementById('player-svg-stage').innerHTML = phaseObj.svg;
    document.getElementById('player-phase-caption').textContent = phaseObj.caption;

    document.querySelectorAll('.phase-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.phase) === player.svgPhase);
    });
  }

  function renderPlayer(phraseContext) {
    const curEx = player.exercises[player.exIndex];
    if (!curEx) return;

    const totalSteps = player.exercises.length;
    const pct = Math.round(((player.exIndex + (player.setIndex - 1) / player.totalSets) / totalSteps) * 100);
    document.getElementById('player-progress-fill').style.width = `${Math.min(100, pct)}%`;

    document.getElementById('player-step-meta').textContent =
      player.mode === 'warmup'
        ? `Разминка ${player.exIndex + 1} из ${totalSteps}`
        : `Упражнение ${player.exIndex + 1} из ${totalSteps} · Подход ${player.setIndex} из ${player.totalSets}`;

    document.getElementById('player-title').textContent = curEx.name;
    document.getElementById('player-exercise-muscles').textContent = (curEx.muscles || []).join(', ');
    document.getElementById('btn-rutube-link').href = curEx.rutubeUrl || 'https://rutube.ru';

    const coachBox = document.getElementById('player-coach-box');
    const coachText = document.getElementById('player-coach-text');
    const stateLabel = document.getElementById('player-state-label');
    const timerDisplay = document.getElementById('player-timer-display');
    const repsDisplay = document.getElementById('player-reps-display');
    const primaryBtn = document.getElementById('btn-player-primary');
    const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;

    if (player.mode === 'warmup') {
      coachBox.classList.add('hidden');
      stateLabel.textContent = 'РАЗМИНКА · ТАЙМЕР';
      timerDisplay.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      repsDisplay.classList.add('hidden');
      primaryBtn.textContent = 'Следующий блок ➔';
    } else if (player.phase === 'prepare') {
      const ctx = phraseContext || (player.exIndex === 0 ? 'beforeFirstSet' : 'beforeNextExercise');
      coachText.textContent = buildCoachPhrase(ctx);
      coachBox.classList.remove('hidden');

      stateLabel.textContent = 'ПОДГОТОВКА ПЕРЕД 1-М ПОДХОДОМ · ИЗУЧИ СХЕМУ';
      timerDisplay.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = `Цель: ${lvlCfg.reps}`;
      primaryBtn.textContent = '▶ Начать 1-й подход';
    } else if (player.phase === 'rest') {
      coachText.textContent = buildCoachPhrase('betweenSets');
      coachBox.classList.remove('hidden');

      stateLabel.textContent = 'ОТДЫХ МЕЖДУ ПОДХОДАМИ';
      timerDisplay.classList.remove('hidden');
      timerDisplay.textContent = formatTime(player.secondsLeft);
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = `Далее: подход ${player.setIndex} из ${player.totalSets} (${lvlCfg.reps})`;
      primaryBtn.textContent = '▶ Начать подход сейчас';
    } else {
      coachBox.classList.add('hidden');
      stateLabel.textContent = `РАБОТА · ПОДХОД ${player.setIndex} ИЗ ${player.totalSets}`;
      timerDisplay.classList.add('hidden');
      repsDisplay.classList.remove('hidden');
      repsDisplay.textContent = `${lvlCfg.reps} · Контролируй технику`;
      primaryBtn.textContent =
        player.setIndex < player.totalSets ? '✓ Подход выполнен → Отдых' : '✓ Упражнение закрыто';
    }

    renderPlayerSvg();
  }

  async function finishSession(saveWorkoutRecord) {
    clearInterval(player.timerId);
    clearInterval(player.svgAutoId);
    player.active = false;
    updateWakeLock(false);
    document.getElementById('player-overlay').classList.add('hidden');

    if (saveWorkoutRecord) {
      const data = getCurrentWorkoutData();
      state.history.push({
        date: todayIso(),
        title: data.dayObj.title,
        stage: state.stage,
        level: data.lvlCfg.label,
        durationMin: data.estDurationMin,
        kcal: data.estKcal
      });
      state.dayIndex = (state.dayIndex + 1) % data.stageObj.days.length;
      await saveState(true, false);
      renderAll();
      switchTab('analytics');
    }
  }

  // --- АНАЛИТИКА ---
  function renderAnalytics() {
    const totalWorkouts = state.history.length;
    const totalKcal = state.history.reduce((acc, item) => acc + (Number(item.kcal) || 0), 0);

    document.getElementById('stat-total-workouts').textContent = totalWorkouts;
    document.getElementById('stat-total-kcal').textContent = totalKcal;

    const gp = profile.guiltyPleasure || {
      unitNominative: 'кусок «Наполеона»',
      unitGenitive: 'куска «Наполеона»',
      unitPlural: 'кусков «Наполеона»',
      kcalPerUnit: 430,
      emoji: '🍰'
    };

    const kcalPerUnit = gp.kcalPerUnit || 430;
    const pieces = totalKcal / kcalPerUnit;
    const wholePieces = Math.floor(pieces);
    const exactFormatted = pieces % 1 === 0 ? String(pieces) : pieces.toFixed(1).replace('.', ',');
    const unitLabel = pluralize(wholePieces, gp.unitNominative, gp.unitGenitive, gp.unitPlural);

    document.getElementById('napoleon-emoji').textContent = gp.emoji || '🍰';
    document.getElementById('napoleon-count').textContent = `${exactFormatted} ${unitLabel} (по ${kcalPerUnit} ккал)`;

    let joke = 'Первая тренировка откроет счёт сожжённым десертам!';
    if (pieces >= 6) {
      joke = `Целый слоёный шедевр уже превратился в рабочую энергию — можно смело смотреть на витрину!`;
    } else if (pieces >= 2) {
      joke = `Уже больше двух кусков «Наполеона» отработано в зале. Темп отличный!`;
    } else if (pieces > 0) {
      joke = `Десертный счёт открыт — двигаемся к полноценному «Наполеону» без угрызений совести.`;
    }
    document.getElementById('napoleon-joke').textContent = joke;

    renderAchievements();
    renderCalendar();
    renderMeasurements();
  }

  function renderCalendar() {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    const monthNames = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    document.getElementById('cal-month-label').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const byDate = {};
    state.history.forEach((h) => {
      if (!byDate[h.date]) byDate[h.date] = [];
      byDate[h.date].push(h);
    });

    const grid = document.getElementById('calendar-grid');
    let html = '';
    for (let i = 0; i < startOffset; i++) {
      html += `<div class="cal-cell empty"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const records = byDate[iso];
      if (records && records.length > 0) {
        html += `<div class="cal-cell done" data-date="${iso}">${d}</div>`;
      } else {
        html += `<div class="cal-cell">${d}</div>`;
      }
    }
    grid.innerHTML = html;

    grid.querySelectorAll('.cal-cell.done').forEach((cell) => {
      cell.addEventListener('click', () => {
        const iso = cell.dataset.date;
        openDayDetailModal(iso, byDate[iso] || []);
      });
    });
  }

  function openDayDetailModal(isoDate, records) {
    document.getElementById('modal-day-date').textContent = `Отчёт за ${isoDate}`;
    const body = document.getElementById('modal-day-body');
    body.innerHTML = records
      .map((r) => `
        <div class="modal-info-block">
          <div class="modal-block-label">Этап ${r.stage || 1} · ${r.level || 'Опытный'}</div>
          <div class="modal-block-text" style="font-weight:700; margin-bottom:4px;">${r.title}</div>
          <div class="muted-hint">Длительность: ~${r.durationMin || 30} мин · Сожжено: <b>${r.kcal || 0} ккал</b></div>
        </div>
      `)
      .join('');
    document.getElementById('modal-day-detail').classList.remove('hidden');
  }

  function renderMeasurements() {
    const list = document.getElementById('measurements-list');
    if (!state.measurements.length) {
      list.innerHTML = `<div class="muted-hint">Пока нет замеров. Добавь первый, чтобы отслеживать динамику.</div>`;
      return;
    }
    list.innerHTML = state.measurements
      .slice()
      .reverse()
      .map((m) => `
        <div class="measure-item">
          <b>${m.date}</b> · Вес: ${m.weight || '—'} кг · Талия: ${m.waist || '—'} см · Грудь: ${m.chest || '—'} см · Бёдра: ${m.hips || '—'} см
        </div>
      `)
      .join('');
  }

  function renderSettings() {
    document.getElementById('setting-rest-time').value = String(state.settings.restSec);
    document.getElementById('setting-wakelock').checked = Boolean(state.settings.wakeLock);
    document.getElementById('setting-sound-enabled').checked = Boolean(state.settings.soundEnabled);
    document.getElementById('setting-sound-theme').value = state.settings.soundTheme || 'kinetic_chord';
  }

  function renderAll() {
    renderWorkoutTab();
    renderAnalytics();
    renderSettings();
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach((el) => {
      el.classList.toggle('hidden', el.id !== `tab-${tabName}`);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
  }

  function openOnboarding() {
    tempOnboarding.level = state.level;
    tempOnboarding.goal = state.goal;

    document.querySelectorAll('#onb-level-selector .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === tempOnboarding.level);
    });
    document.querySelectorAll('.onb-goal-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.goal === tempOnboarding.goal);
    });

    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-layout').classList.add('hidden');
    document.getElementById('onboarding-screen').classList.remove('hidden');
  }
function applyProfileTheme() {
    const resolvedTheme =
      profile.theme || (profile.gender === 'female' ? 'female' : 'male');
    document.documentElement.setAttribute('data-theme', resolvedTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        resolvedTheme === 'female' ? '#0E0B10' : '#0B0D10'
      );
    }
  }

  function init() {
    loadLocalState();
    applyProfileTheme();

    document.getElementById('welcome-slogan').textContent =
      profile.welcomeSlogan || `${profile.userName}, это Твой ритм`;
    document.getElementById('welcome-subtitle').textContent = profile.welcomeSubtitle || '';
    document.getElementById('topbar-user').textContent = `Профиль: ${profile.userName}`;

    // Кнопка на стартовом экране
    document.getElementById('btn-enter-app').addEventListener('click', () => {
      playSignal();
      if (!state.onboardingCompleted) {
        openOnboarding();
      } else {
        document.getElementById('welcome-screen').classList.add('hidden');
        document.getElementById('main-layout').classList.remove('hidden');
      }
    });

    // Выбор в онбординге
    document.querySelectorAll('#onb-level-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        tempOnboarding.level = btn.dataset.level;
        document.querySelectorAll('#onb-level-selector .seg-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    });

    document.querySelectorAll('.onb-goal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        tempOnboarding.goal = btn.dataset.goal;
        document.querySelectorAll('.onb-goal-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
      });
    });

    document.getElementById('btn-finish-onboarding').addEventListener('click', async () => {
      state.level = tempOnboarding.level;
      state.goal = tempOnboarding.goal;
      const autoPick = autoSelectProgram(state.goal, state.level);
      state.stage = autoPick.stage;
      state.dayIndex = autoPick.dayIndex;
      state.onboardingCompleted = true;

      document.getElementById('onboarding-screen').classList.add('hidden');
      document.getElementById('main-layout').classList.remove('hidden');
      await saveState(true, false);
      renderAll();
    });

    // Навигация
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Сворачивание списка упражнений
    document.getElementById('btn-toggle-exercises').addEventListener('click', () => {
      exercisesExpanded = !exercisesExpanded;
      renderWorkoutTab();
    });

    document.getElementById('btn-switch-day').addEventListener('click', () => {
      const stageObj = catalog.STAGE_PROGRAMS[state.stage] || catalog.STAGE_PROGRAMS[1];
      state.dayIndex = (state.dayIndex + 1) % stageObj.days.length;
      saveState(false, false);
      renderWorkoutTab();
    });

    // Настройки программы
    document.getElementById('btn-reopen-onboarding').addEventListener('click', () => {
      openOnboarding();
    });

    document.getElementById('btn-cycle-stage').addEventListener('click', async () => {
      state.stage = state.stage >= 3 ? 1 : state.stage + 1;
      state.dayIndex = 0;
      await saveState(true, false);
      renderWorkoutTab();
      setFeedback(`Переключено на Этап ${state.stage}.`);
    });

    // Плеер
    document.getElementById('btn-start-warmup').addEventListener('click', () => startSession('warmup'));
    document.getElementById('btn-start-workout').addEventListener('click', () => startSession('workout'));

    document.getElementById('btn-player-skip').addEventListener('click', () => {
      if (player.exIndex + 1 < player.exercises.length) {
        player.exIndex += 1;
        player.setIndex = 1;
        player.svgPhase = 0;
        if (player.mode === 'warmup') {
          player.secondsLeft = player.exercises[player.exIndex].durationSec;
          renderPlayer();
        } else {
          player.phase = 'prepare';
          player.secondsLeft = 20;
          renderPlayer('beforeNextExercise');
        }
      } else {
        finishSession(player.mode === 'workout');
      }
    });

    document.getElementById('btn-player-close').addEventListener('click', () => finishSession(false));

    document.getElementById('btn-player-pause').addEventListener('click', (e) => {
      player.paused = !player.paused;
      e.target.textContent = player.paused ? 'Продолжить' : 'Пауза';
    });

    document.getElementById('btn-player-primary').addEventListener('click', () => advanceStep());

    document.querySelectorAll('.phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        player.svgAutoplay = false;
        document.getElementById('btn-phase-autoplay').classList.remove('active');
        player.svgPhase = Number(btn.dataset.phase);
        renderPlayerSvg();
      });
    });

    document.getElementById('btn-phase-autoplay').addEventListener('click', (e) => {
      player.svgAutoplay = !player.svgAutoplay;
      e.target.classList.toggle('active', player.svgAutoplay);
    });

    document.getElementById('btn-open-tech-modal').addEventListener('click', () => {
      const curEx = player.exercises[player.exIndex];
      if (curEx) openExerciseModal(curEx);
    });

    document.querySelectorAll('.modal-phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeModalPhase = Number(btn.dataset.mphase);
        renderModalPhase();
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.closeModal).classList.add('hidden');
      });
    });

    document.getElementById('cal-prev').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      renderCalendar();
    });
    document.getElementById('cal-next').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      renderCalendar();
    });

    document.getElementById('btn-open-measure').addEventListener('click', () => {
      document.getElementById('modal-measure').classList.remove('hidden');
    });
    document.getElementById('btn-save-measure').addEventListener('click', async () => {
      state.measurements.push({
        date: todayIso(),
        weight: document.getElementById('inp-weight').value,
        waist: document.getElementById('inp-waist').value,
        chest: document.getElementById('inp-chest').value,
        hips: document.getElementById('inp-hips').value
      });
      document.getElementById('modal-measure').classList.add('hidden');
      await saveState(true, false);
      renderMeasurements();
    });

    document.getElementById('setting-rest-time').addEventListener('change', (e) => {
      state.settings.restSec = Number(e.target.value);
      saveState(true, false);
    });
    document.getElementById('setting-wakelock').addEventListener('change', (e) => {
      state.settings.wakeLock = e.target.checked;
      saveState(true, false);
    });
    document.getElementById('setting-sound-enabled').addEventListener('change', (e) => {
      state.settings.soundEnabled = e.target.checked;
      saveState(true, false);
    });
    document.getElementById('setting-sound-theme').addEventListener('change', (e) => {
      state.settings.soundTheme = e.target.value;
      saveState(true, false);
      playSignal(e.target.value);
    });
    document.getElementById('btn-test-sound').addEventListener('click', () => {
      playSignal(document.getElementById('setting-sound-theme').value);
    });

    document.getElementById('btn-sync-now').addEventListener('click', () => saveState(true, true));
    document.getElementById('btn-export-json').addEventListener('click', exportJsonBackup);

    renderAll();
    initCloudSync();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
 
