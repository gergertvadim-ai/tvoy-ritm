(function () {
  const profile = window.RITM_PROFILE || {
    id: 'default',
    userName: 'Атлет',
    gender: 'male',
    theme: 'male',
    welcomeSlogan: 'Это Твой ритм',
    welcomeSubtitle: 'Персональная система тренировок.',
    defaultLevel: 'experienced',
    defaultGoal: 'toning',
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
  const STORAGE_KEY = (cloud && cloud.STORAGE_KEY) || `ritm_state_${profile.id || 'default'}_v1`;

  const VALID_GOALS = ['comeback', 'weight_loss', 'toning', 'strength'];

  const ACHIEVEMENT_DEFS = [
    {
      id: 'week_handsome',
      title: 'Красавчик недели',
      icon: 'flame',
      shareHeadline: 'Я закрыл 3 тренировки за неделю в приложении ТВОЙ РИТМ!',
      check(history) {
        const countsByWeek = {};
        let maxInWeek = 0;
        history.forEach((h) => {
          const dt = new Date(`${h.date}T00:00:00`);
          if (Number.isNaN(dt.getTime())) return;
          const day = (dt.getDay() + 6) % 7;
          const monday = new Date(dt);
          monday.setDate(dt.getDate() - day);
          const key = monday.toISOString().slice(0, 10);
          countsByWeek[key] = (countsByWeek[key] || 0) + 1;
          if (countsByWeek[key] > maxInWeek) maxInWeek = countsByWeek[key];
        });
        return {
          unlocked: maxInWeek >= 3,
          progressLabel: `Пока закрыто: ${Math.min(maxInWeek, 3)} из 3 тренировок за неделю`
        };
      }
    },
    {
      id: 'double_rhythm',
      title: 'Двойной ритм',
      icon: 'bolt',
      shareHeadline: 'Держу темп и закрываю серии тренировок в ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 2,
          progressLabel: `Выполнено: ${Math.min(count, 2)} из 2 тренировок`
        };
      }
    },
    {
      id: 'month_rhythm',
      title: 'Месяц в ритме',
      icon: 'medal',
      shareHeadline: 'Целый месяц системной работы над собой в ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 12,
          progressLabel: `Выполнено: ${Math.min(count, 12)} из 12 тренировок`
        };
      }
    },
    {
      id: 'iron_habit',
      title: 'Железная привычка',
      icon: 'trophy',
      shareHeadline: 'Тренировки стали железной привычкой вместе с ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 25,
          progressLabel: `Выполнено: ${Math.min(count, 25)} из 25 тренировок`
        };
      }
    },
    {
      id: 'half_year_power',
      title: 'Полгода силы',
      icon: 'diamond',
      shareHeadline: '50 тренировок силы и характера в приложении ТВОЙ РИТМ!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 50,
          progressLabel: `Выполнено: ${Math.min(count, 50)} из 50 тренировок`
        };
      }
    },
    {
      id: 'year_in_rhythm',
      title: 'Год в своём ритме',
      icon: 'crown',
      shareHeadline: '100 тренировок в своём ритме — дисциплина и результат!',
      check(history) {
        const count = history.length;
        return {
          unlocked: count >= 100,
          progressLabel: `Выполнено: ${Math.min(count, 100)} из 100 тренировок`
        };
      }
    }
  ];

  let state = {
    onboardingCompleted: false,
    goal: VALID_GOALS.includes(profile.defaultGoal) ? profile.defaultGoal : 'toning',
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
  let selectedAchievement = null;
  let activeModalExercise = null;
  let activeModalPhase = 0;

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
    svgAutoplay: false,
    svgAutoId: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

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
    const el = byId('settings-action-feedback');
    if (el) el.textContent = msg;
  }

  function applyProfileTheme() {
    const resolvedTheme = profile.theme || (profile.gender === 'female' ? 'female' : 'male');
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTheme === 'female' ? '#0E0B10' : '#0B0D10');
    }
  }

  function playSignal(themeOverride) {
    if (!state.settings.soundEnabled && !themeOverride) return;
    const theme = themeOverride || state.settings.soundTheme || 'kinetic_chord';

    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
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

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          ...state,
          ...parsed,
          settings: { ...state.settings, ...(parsed.settings || {}) }
        };
      }
      if (!VALID_GOALS.includes(state.goal)) {
        state.goal = 'toning';
      }
      if (![1, 2, 3].includes(Number(state.stage))) {
        state.stage = 1;
      }
    } catch (e) {
      console.warn('Local state parse failed:', e);
    }
  }

  async function saveState(syncRemote = true, showManualStatus = false) {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    if (syncRemote && cloud && typeof cloud.pushToCloud === 'function') {
      try {
        const res = await cloud.pushToCloud(state);
        if (res && res.status === 'synced') {
          if (showManualStatus) setFeedback('Данные успешно сохранены в облачный сейф Supabase.');
        } else if (res && res.status === 'offline') {
          if (showManualStatus) setFeedback('Облако не настроено, сохранено только на устройстве.');
        } else if (showManualStatus) {
          setFeedback(`Не удалось отправить в облако (${(res && (res.message || res.code)) || 'ошибка'}).`);
        }
      } catch (e) {
        if (showManualStatus) setFeedback('Сохранено локально (облако недоступно).');
      }
    } else if (showManualStatus) {
      setFeedback('Сохранено локально.');
    }
  }

  async function initCloudSync() {
    if (!cloud || typeof cloud.getConfig !== 'function' || typeof cloud.pullFromCloud !== 'function') return;
    const cfg = cloud.getConfig();
    const tokenInfo = byId('settings-token-info');
    if (tokenInfo) {
      tokenInfo.textContent = cfg.enabled ? `Ключ сейфа: ${cfg.token}` : 'Облачный сейф не настроен';
    }
    if (!cfg.enabled) return;

    try {
      const remote = await cloud.pullFromCloud();
      if (remote && remote.status === 'ok' && remote.payload) {
        const remoteDate = remote.payload.updatedAt ? new Date(remote.payload.updatedAt).getTime() : 0;
        const localDate = state.updatedAt ? new Date(state.updatedAt).getTime() : 0;
        if (!state.updatedAt || remoteDate > localDate) {
          state = {
            ...state,
            ...remote.payload,
            settings: { ...state.settings, ...(remote.payload.settings || {}) }
          };
          if (!VALID_GOALS.includes(state.goal)) state.goal = 'toning';
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderAll();
        }
      } else if (remote && remote.status === 'empty') {
        await saveState(true, false);
      }
    } catch (e) {
      console.warn('Cloud sync skipped:', e);
    }
  }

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
          setFeedback('JSON скопирован в буфер обмена.');
        }).catch(() => {
          setFeedback('Не удалось выгрузить файл в этом WebView.');
        });
      }
    }
  }

  function getCurrentWorkoutData() {
    return catalog.buildWorkoutForGoal({
      goalId: state.goal,
      stage: state.stage,
      level: state.level,
      dayIndex: state.dayIndex,
      inventory: profile.inventory
    });
  }

  function renderWorkoutTab() {
    const data = getCurrentWorkoutData();

    byId('workout-program-meta').textContent =
      `ЭТАП ${state.stage} · ${data.goal.shortLabel.toUpperCase()} · ${data.lvlCfg.label.toUpperCase()}`;
    byId('workout-title').textContent = data.title;

    byId('workout-muscles').innerHTML = data.musclesSummary
      .map((m) => `<span class="tag-chip">${m}</span>`)
      .join('');

    byId('workout-gear').innerHTML = data.gearList
      .map((g) => `<span class="gear-chip">${g}</span>`)
      .join('');

    byId('metric-exercises').textContent = data.exercises.length;
    byId('metric-duration').textContent = `~${data.estDurationMin} мин`;
    byId('metric-kcal').textContent = `~${data.estKcal}`;

    const toggleBtn = byId('btn-toggle-exercises');
    const listEl = byId('exercise-preview-list');
    toggleBtn.textContent = exercisesExpanded ? '🙈 Скрыть упражнения' : '👁 Смотреть упражнения';
    listEl.classList.toggle('hidden', !exercisesExpanded);

    listEl.innerHTML = data.exercises
      .map((ex, idx) => {
        const weightHint = catalog && typeof catalog.getRecommendedWeightHint === 'function'
          ? catalog.getRecommendedWeightHint(ex, state.level, profile.inventory)
          : '';
        return `
          <div class="exercise-row" data-ex-id="${ex.id}">
            <div class="exercise-row-main">
              <div class="exercise-row-title">${idx + 1}. ${ex.name}</div>
              <div class="exercise-row-sub">${data.setsPerExercise} подх. · ${data.lvlCfg.reps}</div>
              ${weightHint ? `<div class="exercise-row-weight">${weightHint}</div>` : ''}
              <div class="exercise-row-muscles">Мышцы: ${ex.muscles.join(', ')}</div>
            </div>
            <span class="btn-ghost-sm">Схема</span>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.exercise-row').forEach((row) => {
      row.addEventListener('click', () => {
        const ex = catalog.EXERCISES[row.dataset.exId];
        if (ex) openExerciseModal(ex);
      });
    });
  }

  // --- ДОСТИЖЕНИЯ И КАРТОЧКА ДЛЯ СОЦСЕТЕЙ ---
  function getAchievementIconSvg(iconName) {
    const icons = {
      flame: '<path d="M12 3c1.5 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-4.3 2.5-5.7.2 1.8 1.2 2.7 2.5 2.7 0-2.5-.5-5 0-7Z" fill="currentColor"/>',
      bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="currentColor"/>',
      medal: '<circle cx="12" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9 3h6l-1.5 5h-3L9 3Z" fill="currentColor"/>',
      trophy: '<path d="M6 4h12v4a6 6 0 0 1-12 0V4Zm-2 2h2m12 0h2M12 14v5m-4 2h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      diamond: '<path d="M6 4h12l4 5-10 11L2 9l4-5Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',
      crown: '<path d="m3 18 2-11 5 5 2-7 2 7 5-5 2 11H3Z" fill="currentColor"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[iconName] || icons.flame}</svg>`;
  }

  function drawAchievementCardCanvas(ach) {
    const canvas = byId('ach-share-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const styles = getComputedStyle(document.documentElement);
    const accentPrimary = (styles.getPropertyValue('--accent-lime') || '#C8FF00').trim();
    const accentSecondary = (styles.getPropertyValue('--accent-coral') || '#FF5A36').trim();

    ctx.clearRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#10141C');
    bgGrad.addColorStop(0.55, '#0B0D10');
    bgGrad.addColorStop(1, '#14111A');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const glow1 = ctx.createRadialGradient(w * 0.5, h * 0.36, 20, w * 0.5, h * 0.36, 280);
    glow1.addColorStop(0, `${accentPrimary}33`);
    glow1.addColorStop(1, 'transparent');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, w, h);

    const glow2 = ctx.createRadialGradient(w * 0.8, h * 0.15, 10, w * 0.8, h * 0.15, 200);
    glow2.addColorStop(0, `${accentSecondary}24`);
    glow2.addColorStop(1, 'transparent');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = `${accentPrimary}66`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(36, 36, w - 72, h - 72, 36);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = accentPrimary;
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillText('ТВОЙ РИТМ', w / 2, 128);

    ctx.fillStyle = '#9AA4B2';
    ctx.font = '700 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(ach.unlocked ? 'ДОСТИЖЕНИЕ ОТКРЫТО' : 'ЦЕЛЬ В ПРОЦЕССЕ', w / 2, 166);

    const cx = w / 2;
    const cy = 335;
    ctx.beginPath();
    ctx.arc(cx, cy, 110, 0, Math.PI * 2);
    ctx.fillStyle = '#141922';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = ach.unlocked ? accentPrimary : 'rgba(255,255,255,0.22)';
    ctx.stroke();

    ctx.save();
    ctx.translate(cx - 48, cy - 48);
    ctx.scale(4, 4);
    ctx.fillStyle = ach.unlocked ? accentPrimary : '#8D96A5';
    const path2d = new Path2D(
      ach.icon === 'bolt'
        ? 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z'
        : ach.icon === 'crown'
          ? 'm3 18 2-11 5 5 2-7 2 7 5-5 2 11H3Z'
          : 'M12 3c1.5 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-4.3 2.5-5.7.2 1.8 1.2 2.7 2.5 2.7 0-2.5-.5-5 0-7Z'
    );
    ctx.fill(path2d);
    ctx.restore();

    ctx.fillStyle = '#F5F7FA';
    ctx.font = '800 40px system-ui, -apple-system, sans-serif';
    ctx.fillText(ach.title, w / 2, 520);

    ctx.fillStyle = '#C8D0DC';
    ctx.font = '500 24px system-ui, -apple-system, sans-serif';
    const words = ach.shareHeadline.split(' ');
    let line = '';
    let y = 575;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > w - 140) {
        ctx.fillText(line, w / 2, y);
        line = words[i];
        y += 34;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, w / 2, y);

    const totalKcal = state.history.reduce((sum, item) => sum + (Number(item.kcal) || 0), 0);
    ctx.fillStyle = '#181E29';
    ctx.beginPath();
    ctx.roundRect(110, 710, w - 220, 72, 36);
    ctx.fill();

    ctx.fillStyle = accentPrimary;
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `Всего тренировок: ${state.history.length} · ${totalKcal} ккал`,
      w / 2,
      754
    );
  }

  function openAchievementModal(ach) {
    selectedAchievement = ach;
    byId('ach-modal-title').textContent = ach.title;
    byId('ach-modal-progress').textContent = ach.progressLabel;
    byId('ach-share-status').textContent = ach.unlocked
      ? 'Карточка готова к отправке в Telegram, VK или Stories.'
      : 'Достижение ещё не открыто, но карточку уже можно посмотреть.';
    drawAchievementCardCanvas(ach);
    byId('modal-achievement-card').classList.remove('hidden');
  }

  async function canvasToPngFile(filename) {
    const canvas = byId('ach-share-canvas');
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return resolve(null);
        resolve(new File([blob], filename, { type: 'image/png' }));
      }, 'image/png');
    });
  }

  async function shareAchievementImage() {
    if (!selectedAchievement) return;
    const filename = `ritm-${selectedAchievement.id}.png`;
    const file = await canvasToPngFile(filename);
    const statusEl = byId('ach-share-status');

    try {
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `ТВОЙ РИТМ · ${selectedAchievement.title}`,
          text: selectedAchievement.shareHeadline,
          files: [file]
        });
        statusEl.textContent = 'Картинка отправлена!';
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }

    downloadAchievementImage();
    statusEl.textContent = 'Прямой шеринг картинки не поддержан — файл PNG сохранён на устройство.';
  }

  function downloadAchievementImage() {
    if (!selectedAchievement) return;
    const canvas = byId('ach-share-canvas');
    const link = document.createElement('a');
    link.download = `ritm-${selectedAchievement.id}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function renderAchievements() {
    const grid = byId('achievements-grid');
    const counter = byId('achievements-counter');
    if (!grid || !counter) return;

    const items = ACHIEVEMENT_DEFS.map((def) => {
      const checkRes = def.check(state.history);
      return {
        ...def,
        unlocked: checkRes.unlocked,
        progressLabel: checkRes.progressLabel
      };
    });

    const unlockedCount = items.filter((i) => i.unlocked).length;
    counter.textContent = `${unlockedCount} / ${items.length}`;

    grid.innerHTML = items.map((ach, idx) => `
      <button type="button" class="ach-tile ${ach.unlocked ? 'unlocked' : 'locked'}" data-ach-idx="${idx}">
        <div class="ach-ring">${getAchievementIconSvg(ach.icon)}</div>
        <div class="ach-tile-title">${ach.title}</div>
      </button>
    `).join('');

    grid.querySelectorAll('.ach-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ach = items[Number(btn.dataset.achIdx)];
        if (ach) openAchievementModal(ach);
      });
    });
  }

  // --- МОДАЛЬНОЕ ОКНО СХЕМЫ ---
  function openExerciseModal(ex) {
    activeModalExercise = ex;
    activeModalPhase = 0;
    byId('modal-ex-title').textContent = ex.name;
    byId('modal-ex-muscles').textContent = ex.muscles.join(', ');
    const weightHint = catalog && typeof catalog.getRecommendedWeightHint === 'function'
      ? catalog.getRecommendedWeightHint(ex, state.level, profile.inventory)
      : '';
    byId('modal-ex-tips').textContent = weightHint ? `${weightHint}. ${ex.tips}` : ex.tips;
    byId('modal-youtube-btn').href = ex.youtubeUrl || 'https://www.youtube.com';
    renderModalPhase();
    byId('modal-exercise').classList.remove('hidden');
  }

  function renderModalPhase() {
    if (!activeModalExercise) return;
    const phaseObj = activeModalExercise.phases[activeModalPhase] || activeModalExercise.phases[0];
    byId('modal-svg-stage').innerHTML = phaseObj.svg;
    byId('modal-phase-desc').textContent = phaseObj.caption;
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
    player.svgAutoplay = false;

    if (mode === 'warmup') {
      player.exercises = catalog.WARMUP_STEPS;
      player.totalSets = 1;
      player.phase = 'work';
      player.secondsLeft = player.exercises[0].durationSec;
    } else {
      player.exercises = workoutData.exercises;
      player.totalSets = workoutData.setsPerExercise;
      player.phase = 'prepare';
      player.secondsLeft = 20;
    }

    byId('player-overlay').classList.remove('hidden');
    byId('player-mode-badge').textContent =
      mode === 'warmup' ? 'РАЗМИНКА' : `ЭТАП ${state.stage} · ${workoutData.lvlCfg.label.toUpperCase()}`;

    updateWakeLock(true);
    playSignal();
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

      byId('player-timer-display').textContent = formatTime(player.secondsLeft);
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
    byId('player-svg-stage').innerHTML = phaseObj.svg;
    byId('player-phase-caption').textContent = phaseObj.caption;
    document.querySelectorAll('.phase-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.phase) === player.svgPhase);
    });
  }

  function renderPlayer(phraseContext) {
    const curEx = player.exercises[player.exIndex];
    if (!curEx) return;

    const totalSteps = player.exercises.length;
    const pct = Math.round(((player.exIndex + (player.setIndex - 1) / player.totalSets) / totalSteps) * 100);
    byId('player-progress-fill').style.width = `${Math.min(100, pct)}%`;

    byId('player-step-meta').textContent =
      player.mode === 'warmup'
        ? `Разминка ${player.exIndex + 1} из ${totalSteps}`
        : `Упражнение ${player.exIndex + 1} из ${totalSteps} · Подход ${player.setIndex} из ${player.totalSets}`;

    byId('player-title').textContent = curEx.name;
    byId('player-exercise-muscles').textContent = (curEx.muscles || []).join(', ');
    byId('btn-youtube-link').href = curEx.youtubeUrl || 'https://www.youtube.com';

    const coachBox = byId('player-coach-box');
    const coachText = byId('player-coach-text');
    const stateLabel = byId('player-state-label');
    const timerDisplay = byId('player-timer-display');
    const repsDisplay = byId('player-reps-display');
    const primaryBtn = byId('btn-player-primary');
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

  async function recordCompletedWorkout(customEntry) {
    const data = getCurrentWorkoutData();
    state.history.push(customEntry || {
      date: todayIso(),
      title: data.title,
      stage: state.stage,
      level: data.lvlCfg.label,
      durationMin: data.estDurationMin,
      kcal: data.estKcal
    });
    state.dayIndex = (state.dayIndex + 1) % 2;
    await saveState(true, false);
    renderAll();
  }

  async function finishSession(saveWorkoutRecord) {
    clearInterval(player.timerId);
    clearInterval(player.svgAutoId);
    player.active = false;
    updateWakeLock(false);
    byId('player-overlay').classList.add('hidden');

    if (saveWorkoutRecord) {
      await recordCompletedWorkout();
      switchTab('analytics');
    }
  }

  // --- АНАЛИТИКА И ГРАФИКИ ---
  function renderAnalytics() {
    const totalWorkouts = state.history.length;
    const totalKcal = state.history.reduce((acc, item) => acc + (Number(item.kcal) || 0), 0);

    byId('stat-total-workouts').textContent = totalWorkouts;
    byId('stat-total-kcal').textContent = totalKcal;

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

    byId('napoleon-emoji').textContent = gp.emoji || '🍰';
    byId('napoleon-count').textContent = `${exactFormatted} ${unitLabel} (по ${kcalPerUnit} ккал)`;

    let joke = 'Первая тренировка откроет счёт сожжённым десертам!';
    if (pieces >= 5) {
      joke = 'Целый десертный запас уже превратился в рабочую энергию!';
    } else if (pieces >= 2) {
      joke = 'Уже больше двух кусков «Наполеона» отработано в зале. Отличный темп!';
    } else if (pieces > 0) {
      joke = 'Десертный счёт открыт — двигаемся к полноценному «Наполеону» без угрызений совести.';
    }
    byId('napoleon-joke').textContent = joke;

    renderAchievements();
    renderMeasurements();
    renderCalendar();
  }

  function drawMetricSparkline(canvas, points, color) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(200, Math.floor(rect.width || 280));
    const height = Math.max(80, Math.floor(rect.height || 104));
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    if (!points.length) return;

    const padX = 24;
    const padY = 20;

    if (points.length === 1) {
      const cx = width / 2;
      const cy = height / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fillStyle = `${color}2E`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      return;
    }

    const values = points.map((p) => p.value);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const span = maxVal - minVal || 1;

    const coords = points.map((pt, idx) => {
      const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
      const norm = (pt.value - minVal) / span;
      const y = height - padY - norm * (height - padY * 2);
      return { x, y, pt };
    });

    ctx.beginPath();
    ctx.moveTo(coords[0].x, height - 8);
    coords.forEach((c) => ctx.lineTo(c.x, c.y));
    ctx.lineTo(coords[coords.length - 1].x, height - 8);
    ctx.closePath();
    ctx.fillStyle = `${color}22`;
    ctx.fill();

    ctx.beginPath();
    coords.forEach((c, idx) => {
      if (idx === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    coords.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0B0D10';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = color;
      ctx.stroke();
    });
  }

  function renderMetricCharts() {
    const container = byId('metrics-charts-list');
    if (!container) return;

    const metricDefs = [
      { key: 'weight', label: 'Вес', unit: 'кг' },
      { key: 'waist', label: 'Талия (см)', unit: 'см' },
      { key: 'chest', label: 'Грудь (см)', unit: 'см' },
      { key: 'hips', label: 'Бёдра (см)', unit: 'см' }
    ];

    const accentColor = (getComputedStyle(document.documentElement).getPropertyValue('--accent-lime') || '#C8FF00').trim();

    container.innerHTML = metricDefs.map((m) => {
      const pts = state.measurements
        .filter((item) => item[m.key] !== '' && item[m.key] !== null && item[m.key] !== undefined && !Number.isNaN(Number(item[m.key])))
        .map((item) => ({ date: item.date, value: Number(item[m.key]) }));

      let statusText = 'Нет данных';
      let emptyClass = 'empty';
      if (pts.length === 1) {
        statusText = `${pts[0].value} ${m.unit} (Первый замер)`;
        emptyClass = '';
      } else if (pts.length > 1) {
        const first = pts[0].value;
        const last = pts[pts.length - 1].value;
        const diff = Number((last - first).toFixed(1));
        const sign = diff > 0 ? '+' : '';
        statusText = `${last} ${m.unit} (${sign}${diff} ${m.unit})`;
        emptyClass = '';
      }

      return `
        <div class="metric-chart-card" data-metric-key="${m.key}">
          <div class="metric-chart-header">
            <span class="metric-chart-name">${m.label}</span>
            <span class="metric-chart-status ${emptyClass}">${statusText}</span>
          </div>
          ${pts.length ? `<div class="metric-chart-canvas-wrap"><canvas data-metric-canvas="${m.key}"></canvas></div>` : ''}
        </div>
      `;
    }).join('');

    requestAnimationFrame(() => {
      metricDefs.forEach((m) => {
        const pts = state.measurements
          .filter((item) => item[m.key] !== '' && item[m.key] !== null && item[m.key] !== undefined && !Number.isNaN(Number(item[m.key])))
          .map((item) => ({ date: item.date, value: Number(item[m.key]) }));
        const canvas = container.querySelector(`canvas[data-metric-canvas="${m.key}"]`);
        if (canvas && pts.length) {
          drawMetricSparkline(canvas, pts, accentColor);
        }
      });
    });
  }

  function renderMeasurements() {
    renderMetricCharts();
    const list = byId('measurements-list');
    if (!list) return;
    if (!state.measurements.length) {
      list.innerHTML = '';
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

  function renderCalendar() {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    const monthNames = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    byId('cal-month-label').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const byDate = {};
    state.history.forEach((h) => {
      if (!byDate[h.date]) byDate[h.date] = [];
      byDate[h.date].push(h);
    });

    const grid = byId('calendar-grid');
    let html = '';
    for (let i = 0; i < startOffset; i++) html += `<div class="cal-cell empty"></div>`;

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
        openDayDetailModal(cell.dataset.date, byDate[cell.dataset.date] || []);
      });
    });
  }

  function openDayDetailModal(isoDate, records) {
    byId('modal-day-date').textContent = `Отчёт за ${isoDate}`;
    byId('modal-day-body').innerHTML = records
      .map((r) => `
        <div class="modal-info-block">
          <div class="modal-block-label">Этап ${r.stage || 1} · ${r.level || 'Опытный'}</div>
          <div class="modal-block-text" style="font-weight:700; margin-bottom:4px;">${r.title}</div>
          <div class="muted-hint">Длительность: ~${r.durationMin || 30} мин · Сожжено: <b>${r.kcal || 0} ккал</b></div>
        </div>
      `)
      .join('');
    byId('modal-day-detail').classList.remove('hidden');
  }

  function renderSettings() {
    const goalCfg = catalog.GOALS[state.goal] || catalog.GOALS.toning;
    const lvlCfg = catalog.LEVEL_CONFIGS[state.level] || catalog.LEVEL_CONFIGS.experienced;
    const statusEl = byId('settings-current-program-status');
    if (statusEl) {
      statusEl.textContent = `Сейчас активно: Этап ${state.stage} · ${goalCfg.shortLabel} · ${lvlCfg.label}`;
    }

    byId('setting-goal-select').value = state.goal;
    byId('setting-level-select').value = state.level;
    byId('setting-rest-time').value = String(state.settings.restSec);
    byId('setting-wakelock').checked = Boolean(state.settings.wakeLock);
    byId('setting-sound-enabled').checked = Boolean(state.settings.soundEnabled);
    byId('setting-sound-theme').value = state.settings.soundTheme || 'kinetic_chord';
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
    if (tabName === 'analytics') {
      renderAnalytics();
    } else if (tabName === 'settings') {
      renderSettings();
    } else if (tabName === 'workout') {
      renderWorkoutTab();
    }
  }

  function openOnboarding() {
    tempOnboarding.level = state.level;
    tempOnboarding.goal = state.goal;

    document.querySelectorAll('#onb-level-selector .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === tempOnboarding.level);
    });
    document.querySelectorAll('#onb-goal-selector .onb-goal-btn, #onb-goal-selector .goal-card, .onb-goal-btn, .goal-card').forEach((btn) => {
      const isSelected = btn.dataset.goal === tempOnboarding.goal;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    byId('welcome-screen').classList.add('hidden');
    byId('main-layout').classList.add('hidden');
    byId('onboarding-screen').classList.remove('hidden');
  }

  function applyGoalAndLevel(newGoal, newLevel, resetStageByGoal = true) {
    state.goal = VALID_GOALS.includes(newGoal) ? newGoal : 'toning';
    state.level = catalog.LEVEL_CONFIGS[newLevel] ? newLevel : 'experienced';
    if (resetStageByGoal) {
      const goalCfg = catalog.GOALS[state.goal] || catalog.GOALS.toning;
      state.stage = goalCfg.defaultStage || 1;
      state.dayIndex = 0;
    }
    exercisesExpanded = false;
  }

  function init() {
    loadLocalState();
    applyProfileTheme();

    byId('welcome-slogan').textContent =
      profile.welcomeSlogan || `${profile.userName}, это Твой ритм`;
    byId('welcome-subtitle').textContent = profile.welcomeSubtitle || '';
    byId('topbar-user').textContent = `Профиль: ${profile.userName}`;

    byId('btn-enter-app').addEventListener('click', () => {
      playSignal();
      if (!state.onboardingCompleted) {
        openOnboarding();
      } else {
        byId('welcome-screen').classList.add('hidden');
        byId('onboarding-screen').classList.add('hidden');
        byId('main-layout').classList.remove('hidden');
        renderAll();
      }
    });

    // Делегирование кликов в онбординге (уровень и 4 цели)
    const onboardingEl = byId('onboarding-screen');
    if (onboardingEl) {
      onboardingEl.addEventListener('click', (e) => {
        const levelBtn = e.target.closest('#onb-level-selector .seg-btn');
        if (levelBtn) {
          tempOnboarding.level = levelBtn.dataset.level;
          onboardingEl.querySelectorAll('#onb-level-selector .seg-btn').forEach((b) => {
            b.classList.toggle('active', b === levelBtn);
          });
          return;
        }

        const goalBtn = e.target.closest('#onb-goal-selector .onb-goal-btn, #onb-goal-selector .goal-card, .onb-goal-btn, .goal-card');
        if (goalBtn && goalBtn.dataset.goal) {
          tempOnboarding.goal = goalBtn.dataset.goal;
          onboardingEl.querySelectorAll('#onb-goal-selector .onb-goal-btn, #onb-goal-selector .goal-card, .onb-goal-btn, .goal-card').forEach((b) => {
            const selected = b === goalBtn;
            b.classList.toggle('active', selected);
            b.setAttribute('aria-pressed', selected ? 'true' : 'false');
          });
        }
      });
    }

    const finishOnbBtn = byId('btn-finish-onboarding');
    if (finishOnbBtn) {
      finishOnbBtn.addEventListener('click', async () => {
        try {
          applyGoalAndLevel(tempOnboarding.goal, tempOnboarding.level, true);
          state.onboardingCompleted = true;

          byId('onboarding-screen').classList.add('hidden');
          byId('welcome-screen').classList.add('hidden');
          byId('main-layout').classList.remove('hidden');
          switchTab('workout');

          renderAll();
          await saveState(true, false);
        } catch (err) {
          console.error('Onboarding finish error:', err);
          byId('onboarding-screen').classList.add('hidden');
          byId('main-layout').classList.remove('hidden');
          switchTab('workout');
          renderAll();
        }
      });
    }

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    byId('btn-toggle-exercises').addEventListener('click', () => {
      exercisesExpanded = !exercisesExpanded;
      renderWorkoutTab();
    });

    byId('btn-switch-day').addEventListener('click', async () => {
      state.dayIndex = (state.dayIndex + 1) % 2;
      await saveState(false, false);
      renderWorkoutTab();
    });

    const addTestWorkoutBtn = byId('btn-add-test-workout');
    if (addTestWorkoutBtn) {
      addTestWorkoutBtn.addEventListener('click', async () => {
        const data = getCurrentWorkoutData();
        await recordCompletedWorkout({
          date: todayIso(),
          title: `${data.title} (тест)`,
          stage: state.stage,
          level: data.lvlCfg.label,
          durationMin: data.estDurationMin,
          kcal: data.estKcal
        });
      });
    }

    byId('setting-goal-select').addEventListener('change', async (e) => {
      applyGoalAndLevel(e.target.value, state.level, true);
      await saveState(true, false);
      renderAll();
      setFeedback(`Цель обновлена: ${catalog.GOALS[state.goal]?.label}. Тренировка пересобрана.`);
    });

    byId('setting-level-select').addEventListener('change', async (e) => {
      applyGoalAndLevel(state.goal, e.target.value, false);
      await saveState(true, false);
      renderAll();
      setFeedback(`Уровень обновлён: ${catalog.LEVEL_CONFIGS[state.level]?.label}.`);
    });

    byId('btn-reopen-onboarding').addEventListener('click', () => openOnboarding());

    byId('btn-cycle-stage').addEventListener('click', async () => {
      state.stage = state.stage >= 3 ? 1 : state.stage + 1;
      state.dayIndex = 0;
      await saveState(true, false);
      renderAll();
      setFeedback(`Переключено на Этап ${state.stage}.`);
    });

    byId('btn-start-warmup').addEventListener('click', () => startSession('warmup'));
    byId('btn-start-workout').addEventListener('click', () => startSession('workout'));

    byId('btn-player-skip').addEventListener('click', () => {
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

    byId('btn-player-close').addEventListener('click', () => finishSession(false));

    byId('btn-player-pause').addEventListener('click', (e) => {
      player.paused = !player.paused;
      e.target.textContent = player.paused ? 'Продолжить' : 'Пауза';
    });

    byId('btn-player-primary').addEventListener('click', () => advanceStep());

    document.querySelectorAll('.phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        player.svgAutoplay = false;
        byId('btn-phase-autoplay').classList.remove('active');
        player.svgPhase = Number(btn.dataset.phase);
        renderPlayerSvg();
      });
    });

    byId('btn-phase-autoplay').addEventListener('click', (e) => {
      player.svgAutoplay = !player.svgAutoplay;
      e.target.classList.toggle('active', player.svgAutoplay);
    });

    byId('btn-open-tech-modal').addEventListener('click', () => {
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
        byId(btn.dataset.closeModal).classList.add('hidden');
      });
    });

    byId('cal-prev').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      renderCalendar();
    });
    byId('cal-next').addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      renderCalendar();
    });

    byId('btn-open-measure').addEventListener('click', () => {
      byId('modal-measure').classList.remove('hidden');
    });
    byId('btn-save-measure').addEventListener('click', async () => {
      state.measurements.push({
        date: todayIso(),
        weight: byId('inp-weight').value,
        waist: byId('inp-waist').value,
        chest: byId('inp-chest').value,
        hips: byId('inp-hips').value
      });
      byId('modal-measure').classList.add('hidden');
      await saveState(true, false);
      renderMeasurements();
    });

    byId('btn-share-ach-image').addEventListener('click', shareAchievementImage);
    byId('btn-download-ach-image').addEventListener('click', downloadAchievementImage);

    byId('setting-rest-time').addEventListener('change', (e) => {
      state.settings.restSec = Number(e.target.value);
      saveState(true, false);
    });
    byId('setting-wakelock').addEventListener('change', (e) => {
      state.settings.wakeLock = e.target.checked;
      saveState(true, false);
    });
    byId('setting-sound-enabled').addEventListener('change', (e) => {
      state.settings.soundEnabled = e.target.checked;
      saveState(true, false);
    });
    byId('setting-sound-theme').addEventListener('change', (e) => {
      state.settings.soundTheme = e.target.value;
      saveState(true, false);
      playSignal(e.target.value);
    });
    byId('btn-test-sound').addEventListener('click', () => {
      playSignal(byId('setting-sound-theme').value);
    });

    byId('btn-sync-now').addEventListener('click', () => saveState(true, true));
    byId('btn-export-json').addEventListener('click', exportJsonBackup);

    renderAll();
    initCloudSync();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
