// Система достижений и генерация красивой картинки для шаринга в соцсети
window.ACHIEVEMENTS_DEF = [
  {
    id: "week_3",
    title: "Красавчик недели",
    subtitle: "3 тренировки за одну неделю",
    sharePhrase: "Я закрыл 3 тренировки за неделю в приложении ТВОЙ РИТМ!",
    badgeColor: "#a3e635",
    icon: "🔥",
    check: (stats) => stats.maxWorkoutsInAnyWeek >= 3
  },
  {
    id: "two_weeks_streak",
    title: "Двойной ритм",
    subtitle: "2 недели подряд по 3+ тренировки",
    sharePhrase: "Я закрыл 2 недели подряд по 3 тренировки в приложении ТВОЙ РИТМ!",
    badgeColor: "#38bdf8",
    icon: "⚡",
    check: (stats) => stats.maxConsecutiveActiveWeeks >= 2
  },
  {
    id: "month_1",
    title: "Месяц в ритме",
    subtitle: "4 недели регулярных тренировок (12+)",
    sharePhrase: "Я закрыл целый месяц тренировок в приложении ТВОЙ РИТМ!",
    badgeColor: "#fb7185",
    icon: "🏅",
    check: (stats) => stats.maxConsecutiveActiveWeeks >= 4 || stats.totalWorkouts >= 12
  },
  {
    id: "months_3",
    title: "Железная привычка",
    subtitle: "3 месяца в ритме (36+ тренировок)",
    sharePhrase: "Я закрыл 3 месяца регулярных тренировок в приложении ТВОЙ РИТМ!",
    badgeColor: "#f59e0b",
    icon: "🏆",
    check: (stats) => stats.maxConsecutiveActiveWeeks >= 12 || stats.totalWorkouts >= 36
  },
  {
    id: "months_6",
    title: "Полгода силы",
    subtitle: "6 месяцев в ритме (72+ тренировки)",
    sharePhrase: "Я закрыл полгода тренировок в приложении ТВОЙ РИТМ!",
    badgeColor: "#a855f7",
    icon: "💎",
    check: (stats) => stats.maxConsecutiveActiveWeeks >= 26 || stats.totalWorkouts >= 72
  },
  {
    id: "year_1",
    title: "Год в своём ритме",
    subtitle: "12 месяцев дисциплины (150+ тренировок)",
    sharePhrase: "Я закрыл целый год тренировок в приложении ТВОЙ РИТМ!",
    badgeColor: "#eab308",
    icon: "👑",
    check: (stats) => stats.maxConsecutiveActiveWeeks >= 52 || stats.totalWorkouts >= 150
  }
];

window.generateAchievementPosterDataUrl = function (ach, totalWorkouts) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, "#16161a");
  bg.addColorStop(1, "#050507");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle decorative glow
  const glow = ctx.createRadialGradient(540, 500, 40, 540, 500, 440);
  glow.addColorStop(0, ach.badgeColor + "44");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1350);

  // Outer card frame
  ctx.strokeStyle = "#2c2c32";
  ctx.lineWidth = 4;
  roundRect(ctx, 64, 64, 952, 1222, 48);
  ctx.stroke();

  // Brand header
  ctx.fillStyle = ach.badgeColor;
  ctx.font = "800 34px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ТВОЙ РИТМ", 540, 165);

  ctx.fillStyle = "#8e8e93";
  ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("ДОСТИЖЕНИЕ ОТКРЫТО", 540, 212);

  // Medal circle
  ctx.beginPath();
  ctx.arc(540, 490, 195, 0, Math.PI * 2);
  ctx.fillStyle = "#1c1c21";
  ctx.fill();
  ctx.lineWidth = 18;
  ctx.strokeStyle = ach.badgeColor;
  ctx.stroke();

  // Inner ring
  ctx.beginPath();
  ctx.arc(540, 490, 162, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#3a3a42";
  ctx.stroke();

  // Emoji / Icon
  ctx.font = "150px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(ach.icon, 540, 498);
  ctx.textBaseline = "alphabetic";

  // Title
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 54px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(ach.title, 540, 775);

  // Share Phrase wrapped
  ctx.fillStyle = "#e5e5ea";
  ctx.font = "600 36px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  wrapCanvasText(ctx, ach.sharePhrase, 540, 865, 820, 50);

  // Footer stat pill
  ctx.fillStyle = "#1f1f24";
  roundRect(ctx, 260, 1080, 560, 84, 42);
  ctx.fill();
  ctx.fillStyle = ach.badgeColor;
  ctx.font = "700 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`Всего тренировок: ${totalWorkouts}`, 540, 1132);

  return canvas.toDataURL("image/png");
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let curY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, curY);
      line = words[n] + " ";
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, curY);
}
